// backend/src/helpers/reportHelper.js
// LAFI Swimming Academy — Unified Branded PDF & Excel Report Generator

const mongoose = require('mongoose');
const Schedule = require('../models/Schedule');
const Coach = require('../models/Coach');
const Student = require('../models/Student');
const TrainingEvaluation = require('../models/TrainingEvaluation');
const Payment = require('../models/Payment');
const PDFDocument = require('pdfkit');
const ExcelJS = require('exceljs');
const fs = require('fs');

const {
  BRAND,
  EXCEL_COLORS,
  LAYOUT,
  getLogoBuffer,
  loadPhotoBuffer,
  sanitizePdfText,
  parseDateRangeBounds,
  formatDateShort,
  formatDateWithDay,
  formatPeriodLabel,
  formatPrintTimestamp,
  formatRupiah,
  resolveShortName,
  normalizeScheduleTypeLabel,
  drawPageBackgroundAccents,
  drawBrandedHeader,
  drawBrandedFooters,
  drawCenteredSectionBanner,
  drawStatusPill,
  getAttendanceStyle,
  getScheduleStatusStyle,
  getPaymentStatusStyle,
  drawAvatar,
  drawKpiCard,
} = require('./reportBranding');

// ═══════════════════════════════════════════════════════════════════════════════
// DATA FETCHERS (COACH, STUDENT, FINANCIAL)
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Fetch enriched coach report data across Private, Semi-Private, and Group schedules
 * with attendance-based completion & Uang Bensin (rescheduled) classification.
 */
async function getCoachExportData(startDate, endDate, coachId = null, userRole = 'admin', userCoachId = null) {
  try {
    const scheduleFilter = {};
    const dateBounds = parseDateRangeBounds(startDate, endDate);
    if (dateBounds) {
      scheduleFilter.date = dateBounds;
    }

    // Role permission enforcement
    let filterCoachId = coachId;
    if (userRole === 'coach') {
      if (coachId && String(coachId) !== String(userCoachId)) {
        throw new Error('Anda hanya bisa export laporan Anda sendiri');
      }
      filterCoachId = userCoachId;
    }

    let coachObjectId = null;
    if (filterCoachId) {
      if (String(filterCoachId).match(/^[0-9a-fA-F]{24}$/)) {
        coachObjectId = new mongoose.Types.ObjectId(filterCoachId);
      } else {
        const foundCoach = await Coach.findOne({ coachId: filterCoachId }).select('_id').lean();
        if (foundCoach) coachObjectId = foundCoach._id;
      }
      if (!coachObjectId) {
        throw new Error('Coach tidak ditemukan');
      }
    }

    if (coachObjectId) {
      scheduleFilter.$or = [
        { coachId: coachObjectId, scheduleType: 'private' },
        { 'coaches._id': coachObjectId, scheduleType: 'semiPrivate' },
        { 'coaches._id': coachObjectId, scheduleType: 'group' },
      ];
    }

    const schedules = await Schedule.find(scheduleFilter)
      .populate('coachId', '_id coachId fullName phone photo specialization status email')
      .populate('studentId', '_id studentId fullName shortName classLevel programCategory')
      .lean()
      .sort({ date: 1, startTime: 1 })
      .limit(2500)
      .exec();

    if (schedules.length === 0) {
      return {
        coaches: [],
        summary: {
          totalCoaches: 0,
          totalPrivate: 0,
          totalSemiPrivate: 0,
          totalGroup: 0,
          totalCompleted: 0,
          totalBensin: 0,
          totalCancelled: 0,
          totalUpcoming: 0,
          totalActive: 0,
          totalAllSessions: 0,
        },
      };
    }

    // Collect all student & coach IDs for fast single-query enrichment
    const allStudentIds = new Set();
    const allCoachIds = new Set();

    schedules.forEach((sch) => {
      if (sch.studentId?._id) allStudentIds.add(sch.studentId._id.toString());
      (sch.students || []).forEach((s) => {
        const sid = s?._id?.toString?.() || (typeof s === 'string' ? s : null);
        if (sid && mongoose.Types.ObjectId.isValid(sid)) allStudentIds.add(sid);
      });

      if (sch.coachId?._id) allCoachIds.add(sch.coachId._id.toString());
      (sch.coaches || []).forEach((c) => {
        const cid = c?._id?.toString?.() || (typeof c === 'string' ? c : null);
        if (cid && mongoose.Types.ObjectId.isValid(cid)) allCoachIds.add(cid);
      });
    });

    const [studentsFromDB, coachesFromDB, evaluations] = await Promise.all([
      Student.find({ _id: { $in: Array.from(allStudentIds) } })
        .select('_id studentId fullName shortName classLevel programCategory')
        .lean(),
      Coach.find({ _id: { $in: Array.from(allCoachIds) } })
        .select('_id coachId fullName phone photo specialization status email')
        .lean(),
      TrainingEvaluation.find({ scheduleId: { $in: schedules.map((s) => s._id) } })
        .populate('studentId', '_id studentId fullName shortName classLevel')
        .populate('coachIds', '_id coachId fullName')
        .lean(),
    ]);

    const studentMap = new Map();
    studentsFromDB.forEach((st) => {
      studentMap.set(st._id.toString(), {
        _id: st._id.toString(),
        studentId: st.studentId || '-',
        fullName: st.fullName || 'Unknown',
        shortName: resolveShortName(st.shortName, st.fullName),
        classLevel: st.classLevel || st.programCategory || '',
      });
    });

    const coachDataMap = new Map();
    coachesFromDB.forEach((c) => {
      coachDataMap.set(c._id.toString(), {
        _id: c._id.toString(),
        coachId: c.coachId || '-',
        fullName: c.fullName || 'Unknown',
        phone: c.phone || '-',
        photo: c.photo || null,
        specialization: Array.isArray(c.specialization) ? c.specialization.join(', ') : (c.specialization || ''),
        status: c.status || 'Aktif',
        email: c.email || '',
      });
    });

    // Build evaluation map by scheduleId
    const evaluationMap = new Map();
    evaluations.forEach((ev) => {
      if (!ev.scheduleId) return;
      const scheduleKey = ev.scheduleId.toString();
      if (!evaluationMap.has(scheduleKey)) evaluationMap.set(scheduleKey, []);

      const stId = ev.studentId?._id?.toString();
      const stInfo = stId ? studentMap.get(stId) : null;
      const fullName = ev.studentId?.fullName || stInfo?.fullName || 'Unknown';
      const shortName = resolveShortName(ev.studentId?.shortName || stInfo?.shortName, fullName);

      // Clean combined notes prefix "[Coach Name]: " when single coach or preserve nicely
      const rawNotes = (ev.notes || '').trim();

      evaluationMap.get(scheduleKey).push({
        studentObjectId: stId || '',
        studentId: ev.studentId?.studentId || stInfo?.studentId || '-',
        studentName: fullName,
        studentShortName: shortName,
        attendance: ev.attendance || 'Tidak Hadir',
        notes: rawNotes || '-',
        coachNames: (ev.coachIds || []).map((c) => c.fullName).filter(Boolean).join(', '),
      });
    });

    // Normalize students & assigned coaches per schedule, then aggregate by coach
    const coachMap = new Map();
    const now = new Date();

    schedules.forEach((schedule) => {
      // Resolve students list
      let students = [];
      if (schedule.scheduleType === 'private') {
        if (Array.isArray(schedule.students) && schedule.students.length > 0) {
          students = schedule.students.map((s) => {
            const id = s?._id?.toString?.();
            if (id && studentMap.has(id)) return studentMap.get(id);
            const fn = s?.fullName || schedule.studentName || 'Unknown';
            return { _id: id || fn, studentId: '-', fullName: fn, shortName: resolveShortName(s?.shortName, fn) };
          });
        } else if (schedule.studentId) {
          const id = schedule.studentId._id?.toString?.() || schedule.studentId.toString();
          if (studentMap.has(id)) {
            students = [studentMap.get(id)];
          } else {
            const fn = schedule.studentId.fullName || schedule.studentName || 'Unknown';
            students = [{ _id: id, studentId: schedule.studentId.studentId || '-', fullName: fn, shortName: resolveShortName(schedule.studentId.shortName, fn) }];
          }
        }
      } else {
        students = (schedule.students || []).map((s) => {
          const id = s?._id?.toString?.();
          if (id && studentMap.has(id)) return studentMap.get(id);
          const fn = s?.fullName || 'Unknown';
          return { _id: id || fn, studentId: '-', fullName: fn, shortName: resolveShortName(s?.shortName, fn) };
        });
      }

      // Resolve assigned coaches for this schedule
      let assignedCoachIds = [];
      if (schedule.scheduleType === 'private') {
        const cid = schedule.coachId?._id?.toString?.() || schedule.coachId?.toString?.();
        if (cid) assignedCoachIds.push(cid);
      } else {
        const list = (schedule.coaches || [])
          .map((c) => c?._id?.toString?.() || (typeof c === 'string' ? c : null))
          .filter(Boolean);
        if (coachObjectId) {
          const targetStr = coachObjectId.toString();
          if (list.includes(targetStr)) assignedCoachIds = [targetStr];
        } else {
          assignedCoachIds = Array.from(new Set(list));
        }
      }

      if (assignedCoachIds.length === 0) return;

      // Determine outcome (attendance-based logic)
      const scheduleIdStr = schedule._id.toString();
      const sessionEvaluations = evaluationMap.get(scheduleIdStr) || [];

      let hasHadir = false;
      let hasAbsent = false;
      sessionEvaluations.forEach((ev) => {
        const att = String(ev.attendance || '').toLowerCase().trim();
        if (att === 'hadir') hasHadir = true;
        else if (att === 'sakit' || att === 'izin' || att === 'tidak hadir') hasAbsent = true;
      });

      const schedStatusLower = String(schedule.status || '').toLowerCase().trim();
      let outcome = 'cancelled';
      if (schedStatusLower === 'rescheduled') {
        outcome = 'rescheduled'; // Uang Bensin
      } else if (schedStatusLower === 'cancelled' || schedStatusLower === 'batal') {
        outcome = 'cancelled';
      } else if (new Date(schedule.date) > now && schedStatusLower === 'scheduled') {
        outcome = 'upcoming';
      } else if (sessionEvaluations.length > 0 && hasHadir) {
        outcome = 'completed';
      } else if (sessionEvaluations.length > 0 && hasAbsent) {
        outcome = 'cancelled';
      } else if (schedStatusLower === 'completed' || schedStatusLower === 'selesai') {
        outcome = 'completed';
      } else {
        outcome = 'cancelled';
      }

      const scheduleType = schedule.scheduleType || 'private';
      const typeKey =
        scheduleType === 'semiPrivate' ? 'Semi-Private' :
        scheduleType === 'group' ? 'Group' : 'Private';

      const studentShortList = students.map((s) => s.shortName).filter(Boolean).join(', ') || schedule.groupName || '-';
      const studentFullList = students.map((s) => s.fullName).filter(Boolean).join(', ') || schedule.groupName || '-';
      const timeRange = `${(schedule.startTime || '??:??').replace(':', '.')} - ${(schedule.endTime || '??:??').replace(':', '.')}`;
      const timeCompact = `${schedule.startTime || '??:??'} - ${schedule.endTime || '??:??'}`;

      const sessionObj = {
        scheduleId: scheduleIdStr,
        date: schedule.date,
        time: timeCompact,
        timeDisplay: timeRange,
        location: schedule.location || '-',
        program: schedule.program || '-',
        scheduleType,
        typeLabel: normalizeScheduleTypeLabel(scheduleType),
        programCategory: schedule.programCategory || 'General',
        groupName: schedule.groupName || '',
        status: schedule.status ? schedule.status.charAt(0).toUpperCase() + schedule.status.slice(1) : 'Unknown',
        rawStatus: schedStatusLower,
        outcome, // 'completed' | 'rescheduled' | 'cancelled' | 'upcoming'
        scheduleNotes: schedule.notes || '',
        studentCount: students.length,
        studentNames: students.map((s) => s.fullName),
        studentShortNames: studentShortList,
        students: studentFullList,
        evaluations: sessionEvaluations,
      };

      assignedCoachIds.forEach((cid) => {
        if (coachObjectId && cid !== coachObjectId.toString()) return;
        const cInfo = coachDataMap.get(cid);
        if (!cInfo) return;

        if (!coachMap.has(cid)) {
          coachMap.set(cid, {
            _id: cInfo._id,
            coachId: cInfo.coachId,
            name: cInfo.fullName,
            phone: cInfo.phone,
            photo: cInfo.photo,
            specialization: cInfo.specialization,
            status: cInfo.status,
            email: cInfo.email,
            totalSessions: 0,
            uniqueStudents: new Set(),
            aggregatedByType: {
              Private: { total: 0, completed: 0, cancelled: 0, rescheduled: 0, upcoming: 0 },
              'Semi-Private': { total: 0, completed: 0, cancelled: 0, rescheduled: 0, upcoming: 0 },
              Group: { total: 0, completed: 0, cancelled: 0, rescheduled: 0, upcoming: 0 },
            },
            groupedSessions: {
              private: [],
              semiPrivate: [],
              group: [],
              bensin: [],
              cancelled: [],
              upcoming: [],
            },
            sessions: [],
          });
        }

        const cEntry = coachMap.get(cid);
        cEntry.totalSessions++;
        students.forEach((s) => {
          if (s._id) cEntry.uniqueStudents.add(s._id);
        });

        const bucket = cEntry.aggregatedByType[typeKey];
        bucket.total++;
        if (outcome === 'completed') bucket.completed++;
        else if (outcome === 'rescheduled') bucket.rescheduled++;
        else if (outcome === 'upcoming') bucket.upcoming++;
        else bucket.cancelled++;

        // Group sessions for clean categorized rendering (matching Contoh Laporan Semua Pelatih)
        if (outcome === 'rescheduled') {
          cEntry.groupedSessions.bensin.push(sessionObj);
        } else if (outcome === 'cancelled') {
          cEntry.groupedSessions.cancelled.push(sessionObj);
        } else if (outcome === 'upcoming') {
          cEntry.groupedSessions.upcoming.push(sessionObj);
        } else {
          if (scheduleType === 'semiPrivate') cEntry.groupedSessions.semiPrivate.push(sessionObj);
          else if (scheduleType === 'group') cEntry.groupedSessions.group.push(sessionObj);
          else cEntry.groupedSessions.private.push(sessionObj);
        }

        cEntry.sessions.push(sessionObj);
      });
    });

    // Finalize coaches array with loaded photo buffers & sorted chronologically
    const coachesRaw = Array.from(coachMap.values()).sort((a, b) => a.name.localeCompare(b.name, 'id'));

    const coaches = await Promise.all(
      coachesRaw.map(async (coach) => {
        const photoBuffer = await loadPhotoBuffer(coach.photo, 'coaches', 140);
        const priv = coach.aggregatedByType.Private;
        const semi = coach.aggregatedByType['Semi-Private'];
        const grp = coach.aggregatedByType.Group;

        const totalCompleted = priv.completed + semi.completed + grp.completed;
        const totalBensin = priv.rescheduled + semi.rescheduled + grp.rescheduled;
        const totalCancelled = priv.cancelled + semi.cancelled + grp.cancelled;
        const totalUpcoming = priv.upcoming + semi.upcoming + grp.upcoming;
        const totalActive = totalCompleted + totalBensin;

        const scheduleTypeStats = [
          { type: 'Private', ...priv },
          { type: 'Semi-Private', ...semi },
          { type: 'Group', ...grp },
        ];

        const completionBase = totalCompleted + totalCancelled + totalBensin;
        const completionRate = completionBase > 0 ? Math.round((totalCompleted / completionBase) * 100) : 0;

        return {
          _id: coach._id,
          id: coach.coachId,
          coachId: coach.coachId,
          name: coach.name,
          phone: coach.phone,
          photo: coach.photo,
          photoBuffer,
          specialization: coach.specialization,
          status: coach.status,
          email: coach.email,
          totalSessions: coach.totalSessions,
          uniqueStudentsCount: coach.uniqueStudents.size,
          completionRate,
          counts: {
            private: priv.completed,
            semiPrivate: semi.completed,
            group: grp.completed,
            bensin: totalBensin,
            cancelled: totalCancelled,
            upcoming: totalUpcoming,
            completed: totalCompleted,
            active: totalActive,
            total: coach.totalSessions,
          },
          scheduleTypeStats,
          groupedSessions: coach.groupedSessions,
          sessions: coach.sessions,
        };
      })
    );

    const summary = coaches.reduce(
      (acc, c) => {
        acc.totalCoaches += 1;
        acc.totalPrivate += c.counts.private;
        acc.totalSemiPrivate += c.counts.semiPrivate;
        acc.totalGroup += c.counts.group;
        acc.totalCompleted += c.counts.completed;
        acc.totalBensin += c.counts.bensin;
        acc.totalCancelled += c.counts.cancelled;
        acc.totalUpcoming += c.counts.upcoming;
        acc.totalActive += c.counts.active;
        acc.totalAllSessions += c.counts.total;
        return acc;
      },
      {
        totalCoaches: 0,
        totalPrivate: 0,
        totalSemiPrivate: 0,
        totalGroup: 0,
        totalCompleted: 0,
        totalBensin: 0,
        totalCancelled: 0,
        totalUpcoming: 0,
        totalActive: 0,
        totalAllSessions: 0,
      }
    );

    return { coaches, summary };
  } catch (error) {
    console.error('❌ Error getCoachExportData:', error);
    throw error;
  }
}

/**
 * Fetch enriched student export data (used by both PDF/Excel export and WhatsApp PDF).
 */
async function getStudentExportData(studentId, startDate, endDate) {
  try {
    const student = await Student.findOne({
      $or: [
        { _id: mongoose.Types.ObjectId.isValid(studentId) ? studentId : null },
        { studentId: studentId },
      ],
    }).lean();

    if (!student) {
      throw new Error('Siswa tidak ditemukan');
    }

    const evalFilter = { studentId: student._id };
    const dateBounds = parseDateRangeBounds(startDate, endDate);
    if (dateBounds) {
      evalFilter.trainingDate = dateBounds;
    }

    const [evaluations, photoBuffer] = await Promise.all([
      TrainingEvaluation.find(evalFilter)
        .populate('coachIds', '_id coachId fullName specialization')
        .populate('scheduleId', 'startTime endTime location program scheduleType programCategory groupName')
        .sort({ trainingDate: -1 })
        .lean(),
      loadPhotoBuffer(student.photo, 'students', 140),
    ]);

    const stats = {
      total: evaluations.length,
      hadir: 0,
      tidakHadir: 0,
      izin: 0,
      sakit: 0,
      attendanceRate: 0,
    };

    const typeMap = new Map();

    const history = evaluations.map((ev) => {
      const schedule = ev.scheduleId || {};
      const coachNames = (ev.coachIds || []).map((c) => c.fullName).filter(Boolean).join(', ') || '-';
      const attendance = ev.attendance || 'Tidak Hadir';
      const attLower = attendance.toLowerCase().trim();

      if (attLower === 'hadir') stats.hadir++;
      else if (attLower === 'izin') stats.izin++;
      else if (attLower === 'sakit') stats.sakit++;
      else stats.tidakHadir++;

      const schedTypeLabel = normalizeScheduleTypeLabel(schedule.scheduleType || student.programType);
      const programName = schedule.program || student.programCategory || 'Umum';
      const key = `${schedTypeLabel}__${programName}`;

      if (!typeMap.has(key)) {
        typeMap.set(key, {
          scheduleType: schedTypeLabel,
          program: programName,
          total: 0,
          hadir: 0,
          izin: 0,
          sakit: 0,
          tidakHadir: 0,
          attendanceRate: 0,
        });
      }
      const tStat = typeMap.get(key);
      tStat.total++;
      if (attLower === 'hadir') tStat.hadir++;
      else if (attLower === 'izin') tStat.izin++;
      else if (attLower === 'sakit') tStat.sakit++;
      else tStat.tidakHadir++;

      return {
        date: ev.trainingDate,
        time: schedule.startTime && schedule.endTime ? `${schedule.startTime} - ${schedule.endTime}` : '-',
        location: schedule.location || student.poolLocation || '-',
        program: programName,
        scheduleType: schedTypeLabel,
        programCategory: schedule.programCategory || student.programCategory || '-',
        coachNames,
        attendance,
        notes: (ev.notes || '').trim() || '-',
        createdAt: ev.createdAt,
      };
    });

    stats.attendanceRate = stats.total > 0 ? Math.round((stats.hadir / stats.total) * 100) : 0;

    const typeStats = Array.from(typeMap.values()).map((t) => ({
      ...t,
      attendanceRate: t.total > 0 ? Math.round((t.hadir / t.total) * 100) : 0,
    }));

    return {
      student: {
        _id: student._id,
        studentId: student.studentId || '-',
        fullName: student.fullName || 'Unknown',
        shortName: resolveShortName(student.shortName, student.fullName),
        parentName: student.parentName || '-',
        phone: student.phone || '-',
        email: student.email || '',
        status: student.status || 'Aktif',
        programType: normalizeScheduleTypeLabel(student.programType),
        programCategory: student.programCategory || student.classLevel || '-',
        poolLocation: student.poolLocation || '-',
        trainingDay: student.trainingDay || '-',
        age: student.age || null,
        gender: student.gender || '-',
        registrationDate: student.registrationDate || null,
        photoBuffer,
      },
      stats,
      typeStats,
      history,
    };
  } catch (error) {
    console.error('❌ Error getStudentExportData:', error);
    throw error;
  }
}

/**
 * Fetch enriched financial report data (monthly breakdown, method breakdown, full payments).
 */
async function getFinancialExportData(startDate, endDate) {
  try {
    const paymentFilter = {};
    const dateBounds = parseDateRangeBounds(startDate, endDate);
    if (dateBounds) {
      paymentFilter.paymentDate = dateBounds;
    }

    const payments = await Payment.find(paymentFilter)
      .populate('studentId', 'studentId fullName shortName programType programCategory')
      .lean()
      .sort({ paymentDate: -1 })
      .limit(5000)
      .exec();

    let totalRevenue = 0;
    let paidCount = 0;
    let pendingCount = 0;
    let paidRevenue = 0;
    let pendingRevenue = 0;
    const uniqueStudents = new Set();
    const monthMap = new Map();
    const methodMap = new Map();

    const formattedPayments = payments.map((p) => {
      const amount = Number(p.amount) || 0;
      totalRevenue += amount;

      const statusLower = String(p.status || 'paid').toLowerCase().trim();
      const isPaid = statusLower === 'paid' || statusLower === 'lunas' || statusLower === 'completed';
      if (isPaid) {
        paidCount++;
        paidRevenue += amount;
      } else {
        pendingCount++;
        pendingRevenue += amount;
      }

      if (p.studentId?._id) uniqueStudents.add(p.studentId._id.toString());

      const pDate = new Date(p.paymentDate);
      const monthKey = !isNaN(pDate.getTime())
        ? `${pDate.getFullYear()}-${String(pDate.getMonth() + 1).padStart(2, '0')}`
        : (p.month || 'Lainnya');

      if (!monthMap.has(monthKey)) {
        monthMap.set(monthKey, { month: monthKey, count: 0, totalAmount: 0 });
      }
      const mEntry = monthMap.get(monthKey);
      mEntry.count++;
      mEntry.totalAmount += amount;

      const method = (p.method || 'Transfer').trim();
      if (!methodMap.has(method)) {
        methodMap.set(method, { method, count: 0, totalAmount: 0 });
      }
      const methEntry = methodMap.get(method);
      methEntry.count++;
      methEntry.totalAmount += amount;

      return {
        date: p.paymentDate,
        student: p.studentName || p.studentId?.fullName || 'Unknown',
        studentId: p.studentId?.studentId || '-',
        program: p.studentId?.programCategory || '-',
        month: p.month || monthKey,
        amount,
        method,
        status: p.status || 'Lunas',
        notes: (p.notes || '').trim() || '-',
      };
    });

    const monthlyStats = Array.from(monthMap.values()).sort((a, b) => a.month.localeCompare(b.month));
    const methodStats = Array.from(methodMap.values())
      .map((m) => ({
        ...m,
        share: totalRevenue > 0 ? Math.round((m.totalAmount / totalRevenue) * 100) : 0,
      }))
      .sort((a, b) => b.totalAmount - a.totalAmount);

    const stats = {
      totalPayments: formattedPayments.length,
      paidCount,
      pendingCount,
      paidRevenue,
      pendingRevenue,
      uniqueStudents: uniqueStudents.size,
      averagePayment: formattedPayments.length > 0 ? Math.round(totalRevenue / formattedPayments.length) : 0,
    };

    return {
      payments: formattedPayments,
      totalRevenue,
      stats,
      monthlyStats,
      methodStats,
    };
  } catch (error) {
    console.error('❌ Error getFinancialExportData:', error);
    throw error;
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// PDF PAGE CONTROLLER (BRANDED HEADER + FOOTER + CLEAN PAGINATION)
// ═══════════════════════════════════════════════════════════════════════════════

function createPdfPageController(doc, { logoBuffer, reportTitle, periodText, printedText }) {
  const pageTags = [];
  let hasStartedFirstPage = false;

  function startPage(sectionTag) {
    if (hasStartedFirstPage) {
      doc.addPage();
    } else {
      hasStartedFirstPage = true;
    }
    pageTags.push(sectionTag || 'LAFI REPORT');
    drawPageBackgroundAccents(doc);
    drawBrandedHeader(doc, { logoBuffer, reportTitle, periodText, printedText });
    doc.fillColor(BRAND.ink).font('Helvetica').fontSize(9);
    return LAYOUT.contentTop;
  }

  function ensureSpace(currentY, neededHeight, sectionTag, onNewPage) {
    if (currentY + neededHeight > LAYOUT.contentBottom) {
      let nextY = startPage(sectionTag);
      if (typeof onNewPage === 'function') {
        nextY = onNewPage(nextY);
      }
      return nextY;
    }
    return currentY;
  }

  function finalizeFooters() {
    drawBrandedFooters(doc, pageTags);
  }

  return { startPage, ensureSpace, finalizeFooters, pageTags };
}

/**
 * Draw a sleek rounded section heading label with a vertical Ocean Blue accent pill.
 */
function drawSectionHeading(doc, title, x, y, rightMeta = '') {
  doc.save();
  doc.roundedRect(x, y + 1, 4, 14, 2).fill(BRAND.ocean);
  doc.fillColor(BRAND.navy).font('Helvetica-Bold').fontSize(11)
    .text(sanitizePdfText(title), x + 10, y + 1.5, { width: 340, lineBreak: false });

  if (rightMeta) {
    doc.fillColor(BRAND.muted).font('Helvetica').fontSize(8)
      .text(sanitizePdfText(rightMeta), x + 340, y + 3.5, {
        width: LAYOUT.contentWidth - 340,
        align: 'right',
        lineBreak: false,
      });
  }
  doc.restore();
  return y + 22;
}

/**
 * Draw a category sub-heading (Private, Semi Private, Grup, Uang Bensin, Dibatalkan).
 */
function drawCategorySubHeading(doc, title, count, x, y, color = BRAND.oceanDark) {
  doc.save();
  doc.fillColor(color).font('Helvetica-Bold').fontSize(10)
    .text(sanitizePdfText(title), x, y, { continued: false, lineBreak: false });

  if (typeof count === 'number') {
    const titleW = doc.widthOfString(sanitizePdfText(title));
    const badgeX = x + titleW + 8;
    const badgeLabel = `${count} sesi`;
    doc.roundedRect(badgeX, y - 1, 46, 13, 6.5).fill(BRAND.cyanSoft);
    doc.fillColor(BRAND.oceanDark).font('Helvetica-Bold').fontSize(7)
      .text(badgeLabel, badgeX, y + 2, { width: 46, align: 'center', lineBreak: false });
  }
  doc.restore();
  return y + 17;
}

// ═══════════════════════════════════════════════════════════════════════════════
// PDF RENDER 1: COACH REPORT (ABSENSI RINGKASAN + DETAIL & EVALUASI PER PELATIH)
// ═══════════════════════════════════════════════════════════════════════════════

function renderCoachSummaryTableHeader(doc, x, y) {
  const w = LAYOUT.contentWidth;
  doc.save();
  doc.roundedRect(x, y, w, 24, 5).fill(BRAND.navy);
  doc.fillColor(BRAND.white).font('Helvetica-Bold').fontSize(8);

  const cols = [
    { text: 'No', x: x + 6, w: 24, align: 'center' },
    { text: 'Nama Pelatih', x: x + 32, w: 175, align: 'left' },
    { text: 'Private', x: x + 210, w: 48, align: 'center' },
    { text: 'Semi Private', x: x + 260, w: 62, align: 'center' },
    { text: 'Grup', x: x + 324, w: 46, align: 'center' },
    { text: 'Batal', x: x + 372, w: 44, align: 'center' },
    { text: 'Uang Bensin', x: x + 418, w: 58, align: 'center' },
    { text: 'Total', x: x + 478, w: 42, align: 'center' },
  ];

  cols.forEach((c) => {
    doc.text(c.text, c.x, y + 8, { width: c.w, align: c.align, lineBreak: false });
  });
  doc.restore();
  return y + 26;
}

function renderCoachCoverPage(doc, pager, coaches, summary) {
  const tag = 'ABSENSI PELATIH';
  let y = pager.startPage(tag);
  const x = LAYOUT.marginX;
  const w = LAYOUT.contentWidth;

  // Big centered title with Navy side bars (matching LAFI branding)
  y = drawCenteredSectionBanner(doc, 'ABSENSI PELATIH', y + 2);
  y += 6;

  // 4 Executive KPI Cards
  const gap = 9;
  const cardW = (w - gap * 3) / 4;
  const cardH = 54;

  drawKpiCard(doc, {
    x,
    y,
    width: cardW,
    height: cardH,
    label: 'Total Pelatih',
    value: summary.totalCoaches,
    sublabel: 'Pelatih aktif periode ini',
    accentColor: BRAND.navy,
  });

  drawKpiCard(doc, {
    x: x + (cardW + gap),
    y,
    width: cardW,
    height: cardH,
    label: 'Sesi Terlaksana',
    value: summary.totalCompleted,
    sublabel: `P:${summary.totalPrivate} | SP:${summary.totalSemiPrivate} | G:${summary.totalGroup}`,
    accentColor: BRAND.ocean,
  });

  drawKpiCard(doc, {
    x: x + (cardW + gap) * 2,
    y,
    width: cardW,
    height: cardH,
    label: 'Uang Bensin',
    value: summary.totalBensin,
    sublabel: 'Sesi reschedule / bensin',
    accentColor: BRAND.warning,
  });

  drawKpiCard(doc, {
    x: x + (cardW + gap) * 3,
    y,
    width: cardW,
    height: cardH,
    label: 'Total Terhitung',
    value: summary.totalActive,
    sublabel: `Batal: ${summary.totalCancelled} | Terjadwal: ${summary.totalUpcoming}`,
    accentColor: BRAND.success,
  });

  y += cardH + 16;

  // Main Coach Attendance Table
  y = renderCoachSummaryTableHeader(doc, x, y);

  coaches.forEach((coach, idx) => {
    const coachName = sanitizePdfText(coach.name, 'Unknown');
    doc.font('Helvetica-Bold').fontSize(8.5);
    const nameH = doc.heightOfString(coachName, { width: 175 });
    const rowH = Math.max(22, nameH + 10);

    y = pager.ensureSpace(y, rowH + 6, tag, (nextY) => renderCoachSummaryTableHeader(doc, x, nextY));

    const bg = idx % 2 === 0 ? BRAND.white : BRAND.mist;
    doc.save();
    doc.rect(x, y, w, rowH).fill(bg);
    doc.moveTo(x, y + rowH).lineTo(x + w, y + rowH).lineWidth(0.5).strokeColor(BRAND.border).stroke();

    const textY = y + (rowH - 8.5) / 2;
    doc.fillColor(BRAND.muted).font('Helvetica').fontSize(8)
      .text(String(idx + 1), x + 6, textY, { width: 24, align: 'center', lineBreak: false });

    doc.fillColor(BRAND.ink).font('Helvetica-Bold').fontSize(8.5)
      .text(coachName, x + 32, y + (rowH - nameH) / 2, { width: 175 });

    doc.fillColor(BRAND.ink).font('Helvetica-Bold').fontSize(8.5)
      .text(String(coach.counts.private), x + 210, textY, { width: 48, align: 'center', lineBreak: false })
      .text(String(coach.counts.semiPrivate), x + 260, textY, { width: 62, align: 'center', lineBreak: false })
      .text(String(coach.counts.group), x + 324, textY, { width: 46, align: 'center', lineBreak: false });

    doc.fillColor(coach.counts.cancelled > 0 ? BRAND.danger : BRAND.subtle).font('Helvetica').fontSize(8.5)
      .text(String(coach.counts.cancelled), x + 372, textY, { width: 44, align: 'center', lineBreak: false });

    doc.fillColor(coach.counts.bensin > 0 ? BRAND.warning : BRAND.subtle).font('Helvetica-Bold').fontSize(8.5)
      .text(String(coach.counts.bensin), x + 418, textY, { width: 58, align: 'center', lineBreak: false });

    // Highlighted Total pill per coach
    doc.roundedRect(x + 483, y + (rowH - 15) / 2, 32, 15, 4).fill(BRAND.cyanSoft);
    doc.fillColor(BRAND.navy).font('Helvetica-Bold').fontSize(8.5)
      .text(String(coach.counts.active), x + 483, y + (rowH - 8.5) / 2, { width: 32, align: 'center', lineBreak: false });

    doc.restore();
    y += rowH;
  });

  // Grand Total Row
  y = pager.ensureSpace(y, 44, tag);
  doc.save();
  doc.roundedRect(x, y + 2, w, 25, 5).fill(BRAND.navy);
  const ty = y + 10;
  doc.fillColor(BRAND.white).font('Helvetica-Bold').fontSize(8.5)
    .text('TOTAL KESELURUHAN', x + 32, ty, { width: 175, align: 'left', lineBreak: false })
    .text(String(summary.totalPrivate), x + 210, ty, { width: 48, align: 'center', lineBreak: false })
    .text(String(summary.totalSemiPrivate), x + 260, ty, { width: 62, align: 'center', lineBreak: false })
    .text(String(summary.totalGroup), x + 324, ty, { width: 46, align: 'center', lineBreak: false })
    .text(String(summary.totalCancelled), x + 372, ty, { width: 44, align: 'center', lineBreak: false })
    .text(String(summary.totalBensin), x + 418, ty, { width: 58, align: 'center', lineBreak: false });
  doc.fillColor(BRAND.cyan).font('Helvetica-Bold').fontSize(9.5)
    .text(String(summary.totalActive), x + 478, ty - 0.5, { width: 42, align: 'center', lineBreak: false });
  doc.restore();
  y += 34;

  // Explanatory legend box
  y = pager.ensureSpace(y, 36, tag);
  doc.save();
  doc.roundedRect(x, y, w, 30, 6).fillAndStroke(BRAND.ice, BRAND.border);
  doc.fillColor(BRAND.oceanDark).font('Helvetica-Bold').fontSize(7.2)
    .text('KETERANGAN:', x + 10, y + 6, { lineBreak: false });
  doc.fillColor(BRAND.inkSecondary).font('Helvetica').fontSize(7.2)
    .text(
      'Private, Semi Private, dan Grup menunjukkan jumlah sesi yang terlaksana (selesai). Uang Bensin = sesi dijadwalkan ulang (Reschedule). Kolom Total = Sesi Terlaksana + Uang Bensin.',
      x + 70,
      y + 6,
      { width: w - 80 }
    );
  doc.restore();
}

function renderSessionListTableHeader(doc, x, y) {
  const w = LAYOUT.contentWidth;
  doc.save();
  doc.roundedRect(x, y, w, 20, 4).fill(BRAND.navy);
  doc.fillColor(BRAND.white).font('Helvetica-Bold').fontSize(7.5)
    .text('No', x + 5, y + 6.5, { width: 22, align: 'center', lineBreak: false })
    .text('Hari & Tanggal', x + 30, y + 6.5, { width: 105, align: 'left', lineBreak: false })
    .text('Siswa', x + 138, y + 6.5, { width: 148, align: 'left', lineBreak: false })
    .text('Waktu', x + 290, y + 6.5, { width: 68, align: 'center', lineBreak: false })
    .text('Lokasi', x + 362, y + 6.5, { width: 96, align: 'left', lineBreak: false })
    .text('Program', x + 460, y + 6.5, { width: 60, align: 'left', lineBreak: false });
  doc.restore();
  return y + 22;
}

function renderCoachDetailPages(doc, pager, coach) {
  const tag = sanitizePdfText(coach.name, 'PELATIH').toUpperCase();
  let y = pager.startPage(tag);
  const x = LAYOUT.marginX;
  const w = LAYOUT.contentWidth;

  // ===== 1. COACH IDENTITY PROFILE CARD =====
  const profileH = 82;
  doc.save();
  doc.roundedRect(x, y, w, profileH, 9).fillAndStroke(BRAND.white, BRAND.borderStrong);
  // Subtle left ocean bar
  doc.roundedRect(x, y, 5, profileH, 2.5).fill(BRAND.ocean);
  doc.restore();

  drawAvatar(doc, {
    x: x + 14,
    y: y + 11,
    size: 60,
    photoBuffer: coach.photoBuffer,
    name: coach.name,
  });

  const infoX = x + 88;
  const infoValX = x + 188;
  const infoW = w - 265;

  doc.fillColor(BRAND.navy).font('Helvetica-Bold').fontSize(13)
    .text(sanitizePdfText(coach.name), infoX, y + 11, { width: infoW + 70, ellipsis: true, lineBreak: false });

  // Status badge on top-right of profile card
  const coachStatusStyle = coach.status === 'Aktif'
    ? { fg: BRAND.success, bg: BRAND.successBg, border: BRAND.successBorder }
    : { fg: BRAND.warning, bg: BRAND.warningBg, border: BRAND.warningBorder };
  drawStatusPill(doc, coach.status || 'Aktif', x + w - 72, y + 11, 60, 16, coachStatusStyle);

  const metaRows = [
    ['ID Pelatih', coach.id || '-'],
    ['No. WhatsApp', coach.phone || '-'],
    ['Spesialisasi', coach.specialization || 'Pelatih Renang LAFI'],
  ];

  let my = y + 31;
  metaRows.forEach(([lbl, val]) => {
    doc.fillColor(BRAND.muted).font('Helvetica-Bold').fontSize(8)
      .text(lbl, infoX, my, { width: 90, lineBreak: false });
    doc.fillColor(BRAND.muted).font('Helvetica').fontSize(8)
      .text(':', infoX + 90, my, { width: 8, lineBreak: false });
    doc.fillColor(BRAND.ink).font('Helvetica').fontSize(8.5)
      .text(sanitizePdfText(val), infoValX, my, { width: w - 202, ellipsis: true, lineBreak: false });
    my += 14;
  });

  y += profileH + 14;

  // ===== 2. RINGKASAN KATEGORI YANG DILATIH =====
  y = drawSectionHeading(
    doc,
    'Ringkasan Kategori Yang Dilatih',
    x,
    y,
    `Siswa Unik: ${coach.uniqueStudentsCount}  |  Tingkat Selesai: ${coach.completionRate}%`
  );

  const statGap = 8;
  const statCols = 6;
  const tileW = (w - statGap * (statCols - 1)) / statCols;
  const tileH = 46;

  const tiles = [
    { label: 'Private', value: coach.counts.private, color: BRAND.ocean, bg: BRAND.ice },
    { label: 'Semi Private', value: coach.counts.semiPrivate, color: '#0284C7', bg: '#F0F9FF' },
    { label: 'Grup', value: coach.counts.group, color: BRAND.success, bg: BRAND.successBg },
    { label: 'Uang Bensin', value: coach.counts.bensin, color: BRAND.warning, bg: BRAND.warningBg },
    { label: 'Batal', value: coach.counts.cancelled, color: BRAND.danger, bg: BRAND.dangerBg },
    { label: 'TOTAL', value: coach.counts.active, color: BRAND.navy, bg: BRAND.navy, dark: true },
  ];

  tiles.forEach((tile, i) => {
    const tx = x + i * (tileW + statGap);
    doc.save();
    doc.roundedRect(tx, y, tileW, tileH, 6)
      .fillAndStroke(tile.bg, tile.dark ? BRAND.navy : BRAND.border);
    if (!tile.dark) {
      doc.roundedRect(tx + 1, y + 1, tileW - 2, 3.5, 1.5).fill(tile.color);
    }
    doc.fillColor(tile.dark ? BRAND.cyan : BRAND.muted).font('Helvetica-Bold').fontSize(6.8)
      .text(tile.label.toUpperCase(), tx + 4, y + 9, { width: tileW - 8, align: 'center', lineBreak: false });
    doc.fillColor(tile.dark ? BRAND.white : BRAND.navy).font('Helvetica-Bold').fontSize(15)
      .text(String(tile.value), tx + 4, y + 22, { width: tileW - 8, align: 'center', lineBreak: false });
    doc.restore();
  });

  y += tileH + 16;

  // ===== 3. DAFTAR SESI YANG DILATIH (GROUPED BY CATEGORY) =====
  y = pager.ensureSpace(y, 70, tag);
  y = drawSectionHeading(doc, 'Daftar Sesi Yang Dilatih', x, y, `Total tercatat: ${coach.totalSessions} sesi`);

  const listGroups = [
    { key: 'private', label: 'Private', color: BRAND.oceanDark, items: coach.groupedSessions.private },
    { key: 'semiPrivate', label: 'Semi Private', color: '#0284C7', items: coach.groupedSessions.semiPrivate },
    { key: 'group', label: 'Grup', color: BRAND.success, items: coach.groupedSessions.group },
    { key: 'bensin', label: 'Uang Bensin (Reschedule)', color: BRAND.warning, items: coach.groupedSessions.bensin },
    { key: 'cancelled', label: 'Sesi Dibatalkan', color: BRAND.danger, items: coach.groupedSessions.cancelled },
    { key: 'upcoming', label: 'Sesi Terjadwal (Mendatang)', color: BRAND.muted, items: coach.groupedSessions.upcoming },
  ].filter((g) => g.items && g.items.length > 0);

  if (listGroups.length === 0) {
    doc.fillColor(BRAND.muted).font('Helvetica-Oblique').fontSize(8.5)
      .text('Belum ada sesi latihan pada periode ini.', x + 10, y);
    y += 18;
  } else {
    listGroups.forEach((group) => {
      y = pager.ensureSpace(y, 58, tag);
      y = drawCategorySubHeading(doc, group.label, group.items.length, x, y, group.color);
      y = renderSessionListTableHeader(doc, x, y);

      group.items.forEach((session, idx) => {
        const dateText = formatDateWithDay(session.date);
        const studentsText = sanitizePdfText(session.studentShortNames || session.students, '-');
        const locText = sanitizePdfText(session.location, '-');
        const progText = sanitizePdfText(session.programCategory !== 'General' ? session.programCategory : session.program, '-');

        doc.font('Helvetica').fontSize(7.8);
        const hStudent = doc.heightOfString(studentsText, { width: 148 });
        const hLoc = doc.heightOfString(locText, { width: 96 });
        const hProg = doc.heightOfString(progText, { width: 60 });
        const rowH = Math.max(19, Math.max(hStudent, hLoc, hProg) + 8);

        y = pager.ensureSpace(y, rowH + 4, tag, (nextY) => {
          let ny = drawCategorySubHeading(doc, `${group.label} (Lanjutan)`, null, x, nextY, group.color);
          return renderSessionListTableHeader(doc, x, ny);
        });

        const bg = idx % 2 === 0 ? BRAND.white : BRAND.mist;
        doc.save();
        doc.rect(x, y, w, rowH).fill(bg);
        doc.moveTo(x, y + rowH).lineTo(x + w, y + rowH).lineWidth(0.4).strokeColor(BRAND.border).stroke();

        const ty = y + 5;
        doc.fillColor(BRAND.muted).font('Helvetica').fontSize(7.8)
          .text(String(idx + 1), x + 5, ty, { width: 22, align: 'center', lineBreak: false });
        doc.fillColor(BRAND.ink).font('Helvetica-Bold').fontSize(7.8)
          .text(dateText, x + 30, ty, { width: 105, lineBreak: false });
        doc.fillColor(BRAND.ink).font('Helvetica').fontSize(7.8)
          .text(studentsText, x + 138, ty, { width: 148 });
        doc.fillColor(BRAND.inkSecondary).font('Helvetica').fontSize(7.8)
          .text(sanitizePdfText(session.timeDisplay || session.time), x + 290, ty, { width: 68, align: 'center', lineBreak: false });
        doc.fillColor(BRAND.inkSecondary).font('Helvetica').fontSize(7.8)
          .text(locText, x + 362, ty, { width: 96 });
        doc.fillColor(BRAND.oceanDark).font('Helvetica').fontSize(7.5)
          .text(progText, x + 460, ty, { width: 60 });

        doc.restore();
        y += rowH;
      });

      y += 12;
    });
  }

  // ===== 4. LAPORAN MELATIH (CATATAN EVALUASI SISWA — 2-COLUMN EDITORIAL LAYOUT) =====
  const evalGroups = [
    { key: 'private', label: 'Private', color: BRAND.oceanDark, items: coach.groupedSessions.private },
    { key: 'semiPrivate', label: 'Semi Private', color: '#0284C7', items: coach.groupedSessions.semiPrivate },
    { key: 'group', label: 'Grup', color: BRAND.success, items: coach.groupedSessions.group },
    { key: 'bensin', label: 'Uang Bensin (Reschedule)', color: BRAND.warning, items: coach.groupedSessions.bensin },
  ].filter((g) => g.items && g.items.length > 0);

  if (evalGroups.length > 0) {
    // Start Laporan Melatih cleanly if near bottom
    if (y > LAYOUT.contentBottom - 120) {
      y = pager.startPage(tag);
    } else {
      y += 6;
    }

    y = drawSectionHeading(doc, 'Laporan Melatih & Evaluasi Siswa', x, y, 'Catatan perkembangan per sesi');

    const leftColW = 138;
    const dividerGap = 18;
    const rightColX = x + leftColW + dividerGap;
    const rightColW = w - leftColW - dividerGap - 10;

    evalGroups.forEach((group) => {
      // Pre-measure all cards in this group so the category heading is NEVER orphaned at page bottom
      const measuredSessions = group.items.map((session) => {
        const evalList = (session.evaluations && session.evaluations.length > 0)
          ? session.evaluations
          : [{
              studentName: session.studentShortNames || session.students || '-',
              studentShortName: session.studentShortNames || '-',
              attendance: session.outcome === 'rescheduled' ? 'Reschedule' : '-',
              notes: session.scheduleNotes || (session.outcome === 'rescheduled'
                ? 'Sesi dijadwalkan ulang (Uang Bensin).'
                : 'Belum ada catatan evaluasi tertulis untuk sesi ini.'),
            }];

        const dateStr = formatDateWithDay(session.date);
        const studentsLeft = sanitizePdfText(session.studentShortNames || session.students, '-');
        const locLeft = sanitizePdfText(session.location, '-');
        const timeLeft = sanitizePdfText(session.timeDisplay || session.time, '-');

        doc.font('Helvetica-Bold').fontSize(8.5);
        const hDate = doc.heightOfString(dateStr, { width: leftColW - 8 });
        doc.font('Helvetica').fontSize(8);
        const hStuLeft = doc.heightOfString(studentsLeft, { width: leftColW - 8 });
        const hLocLeft = doc.heightOfString(locLeft, { width: leftColW - 8 });
        const leftTotalH = hDate + hStuLeft + hLocLeft + 26;

        const measuredEvals = evalList.map((ev) => {
          const studentHeading = sanitizePdfText(
            group.key === 'private' ? (ev.studentName || ev.studentShortName) : (ev.studentShortName || ev.studentName),
            '-'
          );
          const noteText = sanitizePdfText(ev.notes, 'Tidak ada catatan.');
          doc.font('Helvetica').fontSize(8);
          const noteH = doc.heightOfString(noteText, { width: rightColW - 4, lineGap: 1.5 });
          return {
            ev,
            studentHeading,
            noteText,
            blockH: 16 + noteH + 6,
          };
        });

        const rightTotalH = measuredEvals.reduce((sum, m) => sum + m.blockH, 0);
        const cardContentH = Math.max(leftTotalH, rightTotalH, 48);
        const cardH = cardContentH + 16;

        return { session, dateStr, studentsLeft, locLeft, timeLeft, hDate, hStuLeft, hLocLeft, measuredEvals, cardH };
      });

      const firstCardNeeded = measuredSessions.length > 0
        ? Math.min(20 + measuredSessions[0].cardH + 8, LAYOUT.contentBottom - LAYOUT.contentTop - 10)
        : 70;
      y = pager.ensureSpace(y, firstCardNeeded, tag);
      y = drawCategorySubHeading(doc, group.label, group.items.length, x, y, group.color);

      measuredSessions.forEach((ms, sIdx) => {
        const { dateStr, studentsLeft, locLeft, timeLeft, hDate, hStuLeft, hLocLeft, measuredEvals, cardH } = ms;

        y = pager.ensureSpace(y, Math.min(cardH + 8, LAYOUT.contentBottom - LAYOUT.contentTop - 10), tag, (nextY) => {
          return drawCategorySubHeading(doc, `${group.label} - Laporan Melatih (Lanjutan)`, null, x, nextY, group.color);
        });

        // Draw subtle card container
        doc.save();
        doc.roundedRect(x, y, w, cardH, 7)
          .fillAndStroke(sIdx % 2 === 0 ? BRAND.white : BRAND.mist, BRAND.border);

        // Left metadata column
        let ly = y + 9;
        doc.fillColor(BRAND.navy).font('Helvetica-Bold').fontSize(8.5)
          .text(dateStr, x + 10, ly, { width: leftColW - 10 });
        ly += hDate + 4;

        doc.fillColor(BRAND.oceanDark).font('Helvetica-Bold').fontSize(8)
          .text(studentsLeft, x + 10, ly, { width: leftColW - 10 });
        ly += hStuLeft + 3;

        doc.fillColor(BRAND.muted).font('Helvetica').fontSize(7.8)
          .text(locLeft, x + 10, ly, { width: leftColW - 10 });
        ly += hLocLeft + 2;

        doc.fillColor(BRAND.muted).font('Helvetica').fontSize(7.8)
          .text(timeLeft, x + 10, ly, { width: leftColW - 10, lineBreak: false });

        // Vertical Ocean Blue accent pill divider (signature element from Contoh Laporan!)
        const barX = x + leftColW + 5;
        doc.roundedRect(barX, y + 10, 4.5, cardH - 20, 2.25)
          .fillAndStroke(BRAND.cyanSoft, BRAND.ocean);
        doc.restore();

        // Right column: per-student evaluation notes + attendance badge
        let ry = y + 9;
        measuredEvals.forEach((m) => {
          const attStyle = m.ev.attendance === 'Reschedule'
            ? { fg: BRAND.warning, bg: BRAND.warningBg, border: BRAND.warningBorder, label: 'Bensin' }
            : getAttendanceStyle(m.ev.attendance);

          doc.fillColor(BRAND.navy).font('Helvetica-Bold').fontSize(8.3)
            .text(m.studentHeading, rightColX, ry + 1, { width: rightColW - 68, ellipsis: true, lineBreak: false });

          if (m.ev.attendance && m.ev.attendance !== '-') {
            drawStatusPill(doc, attStyle.label, rightColX + rightColW - 62, ry - 0.5, 62, 13, attStyle);
          }

          ry += 15;
          doc.fillColor(BRAND.inkSecondary).font('Helvetica').fontSize(8)
            .text(m.noteText, rightColX, ry, { width: rightColW - 4, lineGap: 1.5 });
          ry += (m.blockH - 15);
        });

        y += cardH + 7;
      });

      y += 6;
    });
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// PDF RENDER 2: STUDENT INDIVIDUAL REPORT (UNIFIED FOR EXPORT + WHATSAPP PDF)
// ═══════════════════════════════════════════════════════════════════════════════

function renderStudentHistoryTableHeader(doc, x, y) {
  const w = LAYOUT.contentWidth;
  doc.save();
  doc.roundedRect(x, y, w, 22, 4).fill(BRAND.navy);
  doc.fillColor(BRAND.white).font('Helvetica-Bold').fontSize(7.5)
    .text('No', x + 4, y + 7, { width: 20, align: 'center', lineBreak: false })
    .text('Tanggal & Jam', x + 26, y + 7, { width: 86, align: 'left', lineBreak: false })
    .text('Program & Lokasi', x + 116, y + 7, { width: 96, align: 'left', lineBreak: false })
    .text('Pelatih', x + 216, y + 7, { width: 78, align: 'left', lineBreak: false })
    .text('Status', x + 298, y + 7, { width: 56, align: 'center', lineBreak: false })
    .text('Catatan Evaluasi', x + 358, y + 7, { width: 160, align: 'left', lineBreak: false });
  doc.restore();
  return y + 24;
}

function renderStudentReportPages(doc, pager, data) {
  const student = data.student || {};
  const stats = data.stats || {
    total: (data.history || []).length,
    hadir: (data.history || []).filter((h) => String(h.attendance).toLowerCase() === 'hadir').length,
    izin: (data.history || []).filter((h) => String(h.attendance).toLowerCase() === 'izin').length,
    sakit: (data.history || []).filter((h) => String(h.attendance).toLowerCase() === 'sakit').length,
    tidakHadir: (data.history || []).filter((h) => String(h.attendance).toLowerCase() === 'tidak hadir').length,
    attendanceRate: 0,
  };
  if (stats.total > 0 && !stats.attendanceRate) {
    stats.attendanceRate = Math.round((stats.hadir / stats.total) * 100);
  }

  const tag = sanitizePdfText(student.fullName || 'LAPORAN SISWA').toUpperCase();
  let y = pager.startPage(tag);
  const x = LAYOUT.marginX;
  const w = LAYOUT.contentWidth;

  // ===== 1. STUDENT IDENTITY CARD =====
  const profileH = 92;
  doc.save();
  doc.roundedRect(x, y, w, profileH, 9).fillAndStroke(BRAND.white, BRAND.borderStrong);
  doc.roundedRect(x, y, 5, profileH, 2.5).fill(BRAND.ocean);
  doc.restore();

  drawAvatar(doc, {
    x: x + 14,
    y: y + 16,
    size: 60,
    photoBuffer: student.photoBuffer,
    name: student.fullName,
  });

  const nameDisplay = student.shortName && student.shortName !== student.fullName
    ? `${sanitizePdfText(student.fullName)} (${sanitizePdfText(student.shortName)})`
    : sanitizePdfText(student.fullName);

  doc.fillColor(BRAND.navy).font('Helvetica-Bold').fontSize(12.5)
    .text(nameDisplay, x + 86, y + 11, { width: w - 170, ellipsis: true, lineBreak: false });

  const statusStyle = student.status === 'Aktif'
    ? { fg: BRAND.success, bg: BRAND.successBg, border: BRAND.successBorder }
    : { fg: BRAND.warning, bg: BRAND.warningBg, border: BRAND.warningBorder };
  drawStatusPill(doc, student.status || 'Aktif', x + w - 72, y + 11, 60, 16, statusStyle);

  // Two-column compact profile grid
  const leftMeta = [
    ['ID Siswa', student.studentId || '-'],
    ['Program', `${student.programType || '-'} - ${student.programCategory || '-'}`],
    ['Orang Tua', student.parentName || '-'],
  ];
  const rightMeta = [
    ['Kolam', student.poolLocation || '-'],
    ['No. WA', student.phone || '-'],
    ['Jadwal', student.trainingDay || '-'],
  ];

  let my = y + 32;
  leftMeta.forEach(([lbl, val], idx) => {
    doc.fillColor(BRAND.muted).font('Helvetica-Bold').fontSize(7.8)
      .text(lbl, x + 86, my, { width: 58, lineBreak: false });
    doc.fillColor(BRAND.ink).font('Helvetica').fontSize(8)
      .text(`: ${sanitizePdfText(val)}`, x + 144, my, { width: 168, ellipsis: true, lineBreak: false });

    const [rlbl, rval] = rightMeta[idx];
    doc.fillColor(BRAND.muted).font('Helvetica-Bold').fontSize(7.8)
      .text(rlbl, x + 320, my, { width: 48, lineBreak: false });
    doc.fillColor(BRAND.ink).font('Helvetica').fontSize(8)
      .text(`: ${sanitizePdfText(rval)}`, x + 368, my, { width: 148, ellipsis: true, lineBreak: false });
    my += 16;
  });

  y += profileH + 14;

  // ===== 2. ATTENDANCE KPI CARDS + PROGRESS BAR =====
  y = drawSectionHeading(doc, 'Ringkasan Kehadiran Latihan', x, y, `Tingkat Kehadiran: ${stats.attendanceRate}%`);

  const gap = 8;
  const cardW = (w - gap * 4) / 5;
  const cardH = 46;

  const kpis = [
    { label: 'Total Sesi', val: stats.total, color: BRAND.navy, bg: BRAND.ice },
    { label: 'Hadir', val: stats.hadir, color: BRAND.success, bg: BRAND.successBg },
    { label: 'Izin', val: stats.izin, color: BRAND.warning, bg: BRAND.warningBg },
    { label: 'Sakit', val: stats.sakit, color: BRAND.info, bg: BRAND.infoBg },
    { label: 'Tidak Hadir', val: stats.tidakHadir, color: BRAND.danger, bg: BRAND.dangerBg },
  ];

  kpis.forEach((k, idx) => {
    const cx = x + idx * (cardW + gap);
    doc.save();
    doc.roundedRect(cx, y, cardW, cardH, 6).fillAndStroke(k.bg, BRAND.border);
    doc.roundedRect(cx + 1, y + 1, cardW - 2, 3.5, 1.5).fill(k.color);
    doc.fillColor(BRAND.muted).font('Helvetica-Bold').fontSize(6.8)
      .text(k.label.toUpperCase(), cx + 4, y + 9, { width: cardW - 8, align: 'center', lineBreak: false });
    doc.fillColor(BRAND.navy).font('Helvetica-Bold').fontSize(15)
      .text(String(k.val), cx + 4, y + 22, { width: cardW - 8, align: 'center', lineBreak: false });
    doc.restore();
  });

  y += cardH + 10;

  // Attendance Progress Bar
  doc.save();
  const barH = 14;
  doc.roundedRect(x, y, w, barH, 7).fillAndStroke(BRAND.mist, BRAND.border);
  const fillW = Math.max(0, Math.min(w, (w * stats.attendanceRate) / 100));
  if (fillW > 8) {
    const barColor = stats.attendanceRate >= 75 ? BRAND.ocean : stats.attendanceRate >= 50 ? BRAND.warning : BRAND.danger;
    doc.roundedRect(x, y, fillW, barH, 7).fill(barColor);
  }
  doc.fillColor(fillW > w * 0.55 ? BRAND.white : BRAND.navy).font('Helvetica-Bold').fontSize(7.5)
    .text(`Tingkat Kehadiran: ${stats.attendanceRate}% (${stats.hadir} dari ${stats.total} sesi)`, x, y + 3.5, {
      width: w,
      align: 'center',
      lineBreak: false,
    });
  doc.restore();

  y += barH + 16;

  // ===== 3. PROGRAM BREAKDOWN (IF AVAILABLE) =====
  if (data.typeStats && data.typeStats.length > 0) {
    y = pager.ensureSpace(y, 60 + data.typeStats.length * 18, tag);
    y = drawSectionHeading(doc, 'Ringkasan Per Program Latihan', x, y);

    doc.save();
    doc.roundedRect(x, y, w, 20, 4).fill(BRAND.oceanDark);
    doc.fillColor(BRAND.white).font('Helvetica-Bold').fontSize(7.5)
      .text('Tipe Kelas', x + 10, y + 6.5, { width: 95, lineBreak: false })
      .text('Program', x + 108, y + 6.5, { width: 120, lineBreak: false })
      .text('Total', x + 232, y + 6.5, { width: 45, align: 'center', lineBreak: false })
      .text('Hadir', x + 280, y + 6.5, { width: 45, align: 'center', lineBreak: false })
      .text('Izin', x + 328, y + 6.5, { width: 45, align: 'center', lineBreak: false })
      .text('Sakit', x + 376, y + 6.5, { width: 45, align: 'center', lineBreak: false })
      .text('Absen', x + 424, y + 6.5, { width: 45, align: 'center', lineBreak: false })
      .text('Kehadiran', x + 472, y + 6.5, { width: 48, align: 'center', lineBreak: false });
    doc.restore();
    y += 21;

    data.typeStats.forEach((ts, idx) => {
      const rowH = 19;
      doc.save();
      doc.rect(x, y, w, rowH).fill(idx % 2 === 0 ? BRAND.white : BRAND.mist);
      doc.moveTo(x, y + rowH).lineTo(x + w, y + rowH).lineWidth(0.4).strokeColor(BRAND.border).stroke();
      const ty = y + 5.5;
      doc.fillColor(BRAND.navy).font('Helvetica-Bold').fontSize(7.8)
        .text(sanitizePdfText(ts.scheduleType), x + 10, ty, { width: 95, ellipsis: true, lineBreak: false });
      doc.fillColor(BRAND.ink).font('Helvetica').fontSize(7.8)
        .text(sanitizePdfText(ts.program), x + 108, ty, { width: 120, ellipsis: true, lineBreak: false });
      doc.fillColor(BRAND.ink).font('Helvetica-Bold').fontSize(7.8)
        .text(String(ts.total), x + 232, ty, { width: 45, align: 'center', lineBreak: false });
      doc.fillColor(BRAND.success).font('Helvetica-Bold').fontSize(7.8)
        .text(String(ts.hadir), x + 280, ty, { width: 45, align: 'center', lineBreak: false });
      doc.fillColor(BRAND.warning).font('Helvetica').fontSize(7.8)
        .text(String(ts.izin), x + 328, ty, { width: 45, align: 'center', lineBreak: false });
      doc.fillColor(BRAND.info).font('Helvetica').fontSize(7.8)
        .text(String(ts.sakit), x + 376, ty, { width: 45, align: 'center', lineBreak: false });
      doc.fillColor(BRAND.danger).font('Helvetica').fontSize(7.8)
        .text(String(ts.tidakHadir), x + 424, ty, { width: 45, align: 'center', lineBreak: false });
      doc.fillColor(BRAND.oceanDark).font('Helvetica-Bold').fontSize(7.8)
        .text(`${ts.attendanceRate}%`, x + 472, ty, { width: 48, align: 'center', lineBreak: false });
      doc.restore();
      y += rowH;
    });

    y += 14;
  }

  // ===== 4. RIWAYAT LATIHAN & EVALUASI PELATIH =====
  y = pager.ensureSpace(y, 70, tag);
  y = drawSectionHeading(doc, 'Riwayat Latihan & Catatan Evaluasi', x, y, `${(data.history || []).length} sesi tercatat`);

  if (!data.history || data.history.length === 0) {
    doc.save();
    doc.roundedRect(x, y, w, 40, 6).fillAndStroke(BRAND.mist, BRAND.border);
    doc.fillColor(BRAND.muted).font('Helvetica-Oblique').fontSize(9)
      .text('Belum ada riwayat latihan dalam periode yang dipilih.', x, y + 15, { width: w, align: 'center' });
    doc.restore();
    return;
  }

  y = renderStudentHistoryTableHeader(doc, x, y);

  data.history.forEach((item, idx) => {
    const dateLine = formatDateWithDay(item.date);
    const timeLine = sanitizePdfText(item.time, '-');
    const cleanType = sanitizePdfText(item.scheduleType, '');
    const cleanProg = sanitizePdfText(item.program, '-');
    const progLine = cleanType && !cleanProg.toLowerCase().includes(cleanType.toLowerCase())
      ? `${cleanType} - ${cleanProg}`
      : cleanProg;
    const locLine = sanitizePdfText(item.location, '-');
    const coachLine = sanitizePdfText(item.coachNames, '-');
    const notesLine = sanitizePdfText(item.notes, '-');

    doc.font('Helvetica').fontSize(7.5);
    const hDate = doc.heightOfString(`${dateLine}\n${timeLine}`, { width: 86 });
    const hProg = doc.heightOfString(`${progLine}\n${locLine}`, { width: 96 });
    const hCoach = doc.heightOfString(coachLine, { width: 78 });
    const hNotes = doc.heightOfString(notesLine, { width: 160, lineGap: 1.2 });
    const rowH = Math.max(24, Math.max(hDate, hProg, hCoach, hNotes) + 10);

    y = pager.ensureSpace(y, rowH + 4, tag, (nextY) => renderStudentHistoryTableHeader(doc, x, nextY));

    const bg = idx % 2 === 0 ? BRAND.white : BRAND.mist;
    doc.save();
    doc.rect(x, y, w, rowH).fill(bg);
    doc.moveTo(x, y + rowH).lineTo(x + w, y + rowH).lineWidth(0.4).strokeColor(BRAND.border).stroke();

    const ty = y + 5;
    doc.fillColor(BRAND.muted).font('Helvetica').fontSize(7.5)
      .text(String(idx + 1), x + 4, ty, { width: 20, align: 'center', lineBreak: false });

    doc.fillColor(BRAND.navy).font('Helvetica-Bold').fontSize(7.5)
      .text(dateLine, x + 26, ty, { width: 86 });
    doc.fillColor(BRAND.muted).font('Helvetica').fontSize(7)
      .text(timeLine, x + 26, ty + 11, { width: 86 });

    doc.fillColor(BRAND.ink).font('Helvetica-Bold').fontSize(7.4)
      .text(progLine, x + 116, ty, { width: 96 });
    doc.fillColor(BRAND.muted).font('Helvetica').fontSize(7)
      .text(locLine, x + 116, ty + Math.max(10, doc.heightOfString(progLine, { width: 96 }) + 1), { width: 96 });

    doc.fillColor(BRAND.inkSecondary).font('Helvetica').fontSize(7.5)
      .text(coachLine, x + 216, ty, { width: 78 });

    const attStyle = getAttendanceStyle(item.attendance);
    drawStatusPill(doc, attStyle.label, x + 298, ty, 56, 14, attStyle);

    doc.fillColor(BRAND.inkSecondary).font('Helvetica').fontSize(7.5)
      .text(notesLine, x + 358, ty, { width: 160, lineGap: 1.2 });

    doc.restore();
    y += rowH;
  });
}

// ═══════════════════════════════════════════════════════════════════════════════
// PDF RENDER 3: FINANCIAL REPORT
// ═══════════════════════════════════════════════════════════════════════════════

function renderFinancialTableHeader(doc, x, y) {
  const w = LAYOUT.contentWidth;
  doc.save();
  doc.roundedRect(x, y, w, 22, 4).fill(BRAND.navy);
  doc.fillColor(BRAND.white).font('Helvetica-Bold').fontSize(7.5)
    .text('No', x + 4, y + 7, { width: 22, align: 'center', lineBreak: false })
    .text('Tanggal', x + 28, y + 7, { width: 64, align: 'left', lineBreak: false })
    .text('Siswa', x + 94, y + 7, { width: 132, align: 'left', lineBreak: false })
    .text('Periode', x + 228, y + 7, { width: 58, align: 'center', lineBreak: false })
    .text('Metode', x + 288, y + 7, { width: 64, align: 'center', lineBreak: false })
    .text('Status', x + 354, y + 7, { width: 60, align: 'center', lineBreak: false })
    .text('Nominal', x + 416, y + 7, { width: 100, align: 'right', lineBreak: false });
  doc.restore();
  return y + 24;
}

function renderFinancialReportPages(doc, pager, data) {
  const tag = 'LAPORAN KEUANGAN';
  let y = pager.startPage(tag);
  const x = LAYOUT.marginX;
  const w = LAYOUT.contentWidth;

  y = drawCenteredSectionBanner(doc, 'LAPORAN KEUANGAN', y + 2);
  y += 6;

  // 4 Financial KPI Cards
  const gap = 9;
  const cardW = (w - gap * 3) / 4;
  const cardH = 54;

  drawKpiCard(doc, {
    x,
    y,
    width: cardW,
    height: cardH,
    label: 'Total Pendapatan',
    value: formatRupiah(data.totalRevenue),
    sublabel: `${data.stats.uniqueStudents || 0} siswa bertransaksi`,
    accentColor: BRAND.navy,
  });

  drawKpiCard(doc, {
    x: x + (cardW + gap),
    y,
    width: cardW,
    height: cardH,
    label: 'Total Transaksi',
    value: data.stats.totalPayments,
    sublabel: `Lunas: ${data.stats.paidCount} | Lainnya: ${data.stats.pendingCount}`,
    accentColor: BRAND.ocean,
  });

  drawKpiCard(doc, {
    x: x + (cardW + gap) * 2,
    y,
    width: cardW,
    height: cardH,
    label: 'Rata-Rata Transaksi',
    value: formatRupiah(data.stats.averagePayment),
    sublabel: 'Per transaksi tercatat',
    accentColor: BRAND.success,
  });

  drawKpiCard(doc, {
    x: x + (cardW + gap) * 3,
    y,
    width: cardW,
    height: cardH,
    label: 'Nominal Lunas',
    value: formatRupiah(data.stats.paidRevenue ?? data.totalRevenue),
    sublabel: `Pending: ${formatRupiah(data.stats.pendingRevenue || 0)}`,
    accentColor: BRAND.info,
  });

  y += cardH + 16;

  // Side-by-side summary tables: Monthly Breakdown & Payment Method Breakdown
  const hasMonthly = data.monthlyStats && data.monthlyStats.length > 0;
  const hasMethod = data.methodStats && data.methodStats.length > 0;

  if (hasMonthly || hasMethod) {
    const colGap = 14;
    const halfW = (w - colGap) / 2;
    const maxRows = Math.max(
      hasMonthly ? Math.min(data.monthlyStats.length, 6) : 0,
      hasMethod ? Math.min(data.methodStats.length, 6) : 0
    );
    y = pager.ensureSpace(y, 46 + maxRows * 19, tag);

    const startY = y;

    // Left: Ringkasan Per Bulan
    if (hasMonthly) {
      doc.fillColor(BRAND.navy).font('Helvetica-Bold').fontSize(9.5)
        .text('Ringkasan Per Bulan', x, startY, { lineBreak: false });
      let ly = startY + 15;
      doc.save();
      doc.roundedRect(x, ly, halfW, 18, 4).fill(BRAND.oceanDark);
      doc.fillColor(BRAND.white).font('Helvetica-Bold').fontSize(7.3)
        .text('Bulan', x + 8, ly + 5.5, { width: 70, lineBreak: false })
        .text('Trx', x + 82, ly + 5.5, { width: 36, align: 'center', lineBreak: false })
        .text('Pendapatan', x + 122, ly + 5.5, { width: halfW - 130, align: 'right', lineBreak: false });
      doc.restore();
      ly += 19;

      data.monthlyStats.slice(-6).forEach((m, idx) => {
        doc.save();
        doc.rect(x, ly, halfW, 18).fill(idx % 2 === 0 ? BRAND.white : BRAND.mist);
        doc.moveTo(x, ly + 18).lineTo(x + halfW, ly + 18).lineWidth(0.4).strokeColor(BRAND.border).stroke();
        doc.fillColor(BRAND.ink).font('Helvetica-Bold').fontSize(7.5)
          .text(sanitizePdfText(m.month), x + 8, ly + 5, { width: 70, lineBreak: false });
        doc.fillColor(BRAND.muted).font('Helvetica').fontSize(7.5)
          .text(String(m.count), x + 82, ly + 5, { width: 36, align: 'center', lineBreak: false });
        doc.fillColor(BRAND.navy).font('Helvetica-Bold').fontSize(7.5)
          .text(formatRupiah(m.totalAmount), x + 122, ly + 5, { width: halfW - 130, align: 'right', lineBreak: false });
        doc.restore();
        ly += 18;
      });
    }

    // Right: Ringkasan Per Metode Pembayaran
    if (hasMethod) {
      const rx = x + halfW + colGap;
      doc.fillColor(BRAND.navy).font('Helvetica-Bold').fontSize(9.5)
        .text('Ringkasan Metode Pembayaran', rx, startY, { lineBreak: false });
      let ry = startY + 15;
      doc.save();
      doc.roundedRect(rx, ry, halfW, 18, 4).fill(BRAND.oceanDark);
      doc.fillColor(BRAND.white).font('Helvetica-Bold').fontSize(7.3)
        .text('Metode', rx + 8, ry + 5.5, { width: 78, lineBreak: false })
        .text('Trx', rx + 88, ry + 5.5, { width: 30, align: 'center', lineBreak: false })
        .text('Porsi', rx + 120, ry + 5.5, { width: 34, align: 'center', lineBreak: false })
        .text('Total', rx + 156, ry + 5.5, { width: halfW - 164, align: 'right', lineBreak: false });
      doc.restore();
      ry += 19;

      data.methodStats.slice(0, 6).forEach((m, idx) => {
        doc.save();
        doc.rect(rx, ry, halfW, 18).fill(idx % 2 === 0 ? BRAND.white : BRAND.mist);
        doc.moveTo(rx, ry + 18).lineTo(rx + halfW, ry + 18).lineWidth(0.4).strokeColor(BRAND.border).stroke();
        doc.fillColor(BRAND.ink).font('Helvetica-Bold').fontSize(7.5)
          .text(sanitizePdfText(m.method), rx + 8, ry + 5, { width: 78, ellipsis: true, lineBreak: false });
        doc.fillColor(BRAND.muted).font('Helvetica').fontSize(7.5)
          .text(String(m.count), rx + 88, ry + 5, { width: 30, align: 'center', lineBreak: false });
        doc.fillColor(BRAND.oceanDark).font('Helvetica-Bold').fontSize(7.5)
          .text(`${m.share}%`, rx + 120, ry + 5, { width: 34, align: 'center', lineBreak: false });
        doc.fillColor(BRAND.navy).font('Helvetica-Bold').fontSize(7.5)
          .text(formatRupiah(m.totalAmount), rx + 156, ry + 5, { width: halfW - 164, align: 'right', lineBreak: false });
        doc.restore();
        ry += 18;
      });
    }

    y = startY + 38 + maxRows * 18 + 12;
  }

  // ===== Rincian Semua Transaksi Pembayaran =====
  y = pager.ensureSpace(y, 70, tag);
  y = drawSectionHeading(doc, 'Rincian Transaksi Pembayaran', x, y, `${data.payments.length} transaksi`);
  y = renderFinancialTableHeader(doc, x, y);

  data.payments.forEach((p, idx) => {
    const stuName = sanitizePdfText(p.student, 'Unknown');
    doc.font('Helvetica').fontSize(7.8);
    const hStu = doc.heightOfString(stuName, { width: 132 });
    const rowH = Math.max(20, hStu + 8);

    y = pager.ensureSpace(y, rowH + 4, tag, (nextY) => renderFinancialTableHeader(doc, x, nextY));

    const bg = idx % 2 === 0 ? BRAND.white : BRAND.mist;
    doc.save();
    doc.rect(x, y, w, rowH).fill(bg);
    doc.moveTo(x, y + rowH).lineTo(x + w, y + rowH).lineWidth(0.4).strokeColor(BRAND.border).stroke();

    const ty = y + (rowH - 8) / 2;
    doc.fillColor(BRAND.muted).font('Helvetica').fontSize(7.5)
      .text(String(idx + 1), x + 4, ty, { width: 22, align: 'center', lineBreak: false });
    doc.fillColor(BRAND.ink).font('Helvetica').fontSize(7.5)
      .text(formatDateShort(p.date), x + 28, ty, { width: 64, lineBreak: false });
    doc.fillColor(BRAND.ink).font('Helvetica-Bold').fontSize(7.8)
      .text(stuName, x + 94, y + (rowH - hStu) / 2, { width: 132 });
    doc.fillColor(BRAND.muted).font('Helvetica').fontSize(7.5)
      .text(sanitizePdfText(p.month), x + 228, ty, { width: 58, align: 'center', lineBreak: false });
    doc.fillColor(BRAND.inkSecondary).font('Helvetica').fontSize(7.5)
      .text(sanitizePdfText(p.method), x + 288, ty, { width: 64, align: 'center', ellipsis: true, lineBreak: false });

    const pStyle = getPaymentStatusStyle(p.status);
    drawStatusPill(doc, pStyle.label, x + 357, y + (rowH - 13) / 2, 54, 13, pStyle);

    doc.fillColor(BRAND.navy).font('Helvetica-Bold').fontSize(7.8)
      .text(formatRupiah(p.amount), x + 416, ty, { width: 100, align: 'right', lineBreak: false });

    doc.restore();
    y += rowH;
  });

  // Grand Total Row
  y = pager.ensureSpace(y, 32, tag);
  doc.save();
  doc.roundedRect(x, y + 3, w, 24, 5).fill(BRAND.navy);
  doc.fillColor(BRAND.white).font('Helvetica-Bold').fontSize(8.5)
    .text(`TOTAL PENDAPATAN (${data.payments.length} Transaksi)`, x + 12, y + 10.5, { width: 320, lineBreak: false });
  doc.fillColor(BRAND.cyan).font('Helvetica-Bold').fontSize(9.5)
    .text(formatRupiah(data.totalRevenue), x + 380, y + 10, { width: 136, align: 'right', lineBreak: false });
  doc.restore();
}

// ═══════════════════════════════════════════════════════════════════════════════
// UNIFIED PDF ENTRYPOINTS (STREAM TO HTTP RESPONSE OR SAVE TO FILE)
// ═══════════════════════════════════════════════════════════════════════════════

async function buildBrandedPdfDocument(outputStream, { title, data, reportType, startDate, endDate }) {
  const logoBuffer = await getLogoBuffer(240);
  const periodText = formatPeriodLabel(startDate, endDate);
  const printedText = formatPrintTimestamp(new Date());

  const doc = new PDFDocument({
    size: 'A4',
    margin: 0,
    bufferPages: true,
    info: {
      Title: sanitizePdfText(title, 'LAFI Swimming Academy Report'),
      Author: 'LAFI Swimming Academy',
      Creator: 'LAFI Swimming Academy Report System',
    },
  });

  doc.pipe(outputStream);

  const pager = createPdfPageController(doc, {
    logoBuffer,
    reportTitle: title,
    periodText,
    printedText,
  });

  if (reportType === 'coach') {
    const coaches = data.coaches || [];
    const summary = data.summary || {
      totalCoaches: coaches.length,
      totalPrivate: coaches.reduce((s, c) => s + (c.counts?.private || 0), 0),
      totalSemiPrivate: coaches.reduce((s, c) => s + (c.counts?.semiPrivate || 0), 0),
      totalGroup: coaches.reduce((s, c) => s + (c.counts?.group || 0), 0),
      totalCompleted: coaches.reduce((s, c) => s + (c.counts?.completed || 0), 0),
      totalBensin: coaches.reduce((s, c) => s + (c.counts?.bensin || 0), 0),
      totalCancelled: coaches.reduce((s, c) => s + (c.counts?.cancelled || 0), 0),
      totalUpcoming: coaches.reduce((s, c) => s + (c.counts?.upcoming || 0), 0),
      totalActive: coaches.reduce((s, c) => s + (c.counts?.active || 0), 0),
      totalAllSessions: coaches.reduce((s, c) => s + (c.counts?.total || c.totalSessions || 0), 0),
    };

    // Cover page: Absensi Semua Pelatih (always rendered so both multi-coach & single-coach have executive summary!)
    renderCoachCoverPage(doc, pager, coaches, summary);

    // Individual detailed pages per coach
    coaches.forEach((coach) => {
      renderCoachDetailPages(doc, pager, coach);
    });
  } else if (reportType === 'student-individual') {
    renderStudentReportPages(doc, pager, data);
  } else if (reportType === 'financial') {
    renderFinancialReportPages(doc, pager, data);
  }

  pager.finalizeFooters();
  doc.end();
  return doc;
}

/**
 * Stream LAFI-branded PDF directly to Express HTTP response.
 */
async function exportToPDFBeautiful(res, title, data, reportType, startDate, endDate) {
  try {
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=laporan-${reportType}-${Date.now()}.pdf`);
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');

    await buildBrandedPdfDocument(res, { title, data, reportType, startDate, endDate });
  } catch (error) {
    console.error('❌ Error PDF:', error);
    if (!res.headersSent) {
      res.status(500).json({
        success: false,
        message: 'Error generating PDF',
        error: error.message,
      });
    }
  }
}

/**
 * Generate LAFI-branded Student PDF to a file (used for WhatsApp report links).
 */
async function generateStudentPDFToFile(studentId, startDate, endDate, outputPath) {
  try {
    const data = await getStudentExportData(studentId, startDate, endDate);
    if (!data || !data.student) {
      throw new Error('No data found for student');
    }

    const writeStream = fs.createWriteStream(outputPath);
    const title = `Laporan Perkembangan Siswa - ${data.student.fullName}`;

    await buildBrandedPdfDocument(writeStream, {
      title,
      data,
      reportType: 'student-individual',
      startDate,
      endDate,
    });

    await new Promise((resolve, reject) => {
      writeStream.on('finish', resolve);
      writeStream.on('error', reject);
    });

    return {
      filePath: outputPath,
      data,
      stats: data.stats,
    };
  } catch (error) {
    console.error('❌ Error generating student PDF to file:', error);
    throw error;
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// BRANDED EXCEL EXPORT (WITH EMBEDDED LAFI LOGO & PROFESSIONAL STYLING)
// ═══════════════════════════════════════════════════════════════════════════════

function applyExcelBanner(workbook, worksheet, { logoId, colCount, reportTitle, periodText, printedText }) {
  const lastCol = Math.max(colCount, 5);

  // Reserve rows 1-4 for LAFI branded banner
  worksheet.getRow(1).height = 24;
  worksheet.getRow(2).height = 20;
  worksheet.getRow(3).height = 17;
  worksheet.getRow(4).height = 10;

  worksheet.mergeCells(1, 2, 1, lastCol);
  worksheet.mergeCells(2, 2, 2, lastCol);
  worksheet.mergeCells(3, 2, 3, lastCol);

  // Fill entire banner rows 1-3 with Deep Navy
  for (let r = 1; r <= 3; r++) {
    for (let c = 1; c <= lastCol; c++) {
      worksheet.getCell(r, c).fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: EXCEL_COLORS.navy },
      };
    }
  }

  // Row 4 thin Ocean Blue divider bar
  for (let c = 1; c <= lastCol; c++) {
    worksheet.getCell(4, c).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: EXCEL_COLORS.ocean },
    };
  }

  // Embed LAFI Orca Logo on column A
  if (logoId !== null && logoId !== undefined) {
    worksheet.addImage(logoId, {
      tl: { col: 0.12, row: 0.12 },
      ext: { width: 58, height: 58 },
    });
  }

  const c1 = worksheet.getCell(1, 2);
  c1.value = 'LAFI SWIMMING ACADEMY';
  c1.font = { name: 'Calibri', size: 15, bold: true, color: { argb: EXCEL_COLORS.white } };
  c1.alignment = { vertical: 'middle', horizontal: 'left' };

  const c2 = worksheet.getCell(2, 2);
  c2.value = sanitizePdfText(reportTitle, 'Laporan');
  c2.font = { name: 'Calibri', size: 11, bold: true, color: { argb: 'FF7DD3FC' } };
  c2.alignment = { vertical: 'middle', horizontal: 'left' };

  const c3 = worksheet.getCell(3, 2);
  c3.value = `Periode: ${periodText}  |  Dicetak: ${printedText}`;
  c3.font = { name: 'Calibri', size: 9, italic: true, color: { argb: 'FFE0F2FE' } };
  c3.alignment = { vertical: 'middle', horizontal: 'left' };

  return 6; // Next available content row
}

function styleExcelTableHeader(row) {
  row.height = 24;
  row.eachCell((cell) => {
    cell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: EXCEL_COLORS.white } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: EXCEL_COLORS.oceanDark } };
    cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
    cell.border = {
      top: { style: 'thin', color: { argb: EXCEL_COLORS.navy } },
      bottom: { style: 'medium', color: { argb: EXCEL_COLORS.navy } },
      left: { style: 'thin', color: { argb: EXCEL_COLORS.border } },
      right: { style: 'thin', color: { argb: EXCEL_COLORS.border } },
    };
  });
}

function styleExcelDataRow(row, isZebra = false) {
  row.eachCell((cell) => {
    cell.font = cell.font?.bold
      ? { name: 'Calibri', size: 10, bold: true, color: cell.font.color || { argb: EXCEL_COLORS.ink } }
      : { name: 'Calibri', size: 10, color: cell.font?.color || { argb: EXCEL_COLORS.ink } };
    if (!cell.fill || cell.fill.type !== 'pattern') {
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: isZebra ? EXCEL_COLORS.mist : EXCEL_COLORS.white },
      };
    }
    cell.border = {
      top: { style: 'thin', color: { argb: EXCEL_COLORS.border } },
      bottom: { style: 'thin', color: { argb: EXCEL_COLORS.border } },
      left: { style: 'thin', color: { argb: EXCEL_COLORS.border } },
      right: { style: 'thin', color: { argb: EXCEL_COLORS.border } },
    };
    if (!cell.alignment) {
      cell.alignment = { vertical: 'middle', wrapText: true };
    }
  });
}

function styleExcelTotalRow(row) {
  row.height = 24;
  row.eachCell((cell) => {
    cell.font = { name: 'Calibri', size: 10.5, bold: true, color: { argb: EXCEL_COLORS.white } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: EXCEL_COLORS.navy } };
    cell.border = {
      top: { style: 'medium', color: { argb: EXCEL_COLORS.ocean } },
      bottom: { style: 'medium', color: { argb: EXCEL_COLORS.navy } },
      left: { style: 'thin', color: { argb: EXCEL_COLORS.oceanDark } },
      right: { style: 'thin', color: { argb: EXCEL_COLORS.oceanDark } },
    };
    if (!cell.alignment) {
      cell.alignment = { vertical: 'middle', horizontal: 'center' };
    }
  });
}

function applyAttendanceCellColor(cell, attendance) {
  const val = String(attendance || '').toLowerCase().trim();
  if (val === 'hadir' || val === 'completed' || val === 'selesai' || val === 'paid' || val === 'lunas') {
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: EXCEL_COLORS.successBg } };
    cell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: EXCEL_COLORS.success } };
  } else if (val === 'izin' || val === 'rescheduled' || val === 'bensin' || val === 'pending' || val === 'cicilan') {
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: EXCEL_COLORS.warningBg } };
    cell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: EXCEL_COLORS.warning } };
  } else if (val === 'sakit' || val === 'scheduled' || val === 'terjadwal') {
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: EXCEL_COLORS.infoBg } };
    cell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: EXCEL_COLORS.info } };
  } else if (val === 'tidak hadir' || val === 'cancelled' || val === 'batal' || val === 'belum bayar') {
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: EXCEL_COLORS.dangerBg } };
    cell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: EXCEL_COLORS.danger } };
  }
}

async function buildBrandedExcelWorkbook({ title, data, reportType, startDate, endDate }) {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'LAFI Swimming Academy';
  workbook.created = new Date();

  const logoBuffer = await getLogoBuffer(200);
  const logoId = logoBuffer ? workbook.addImage({ buffer: logoBuffer, extension: 'png' }) : null;
  const periodText = formatPeriodLabel(startDate, endDate);
  const printedText = formatPrintTimestamp(new Date());

  // ==================== COACH EXCEL (3 SHEETS) ====================
  if (reportType === 'coach') {
    const coaches = data.coaches || [];

    // Sheet 1: Absensi Pelatih (Executive Summary)
    const s1 = workbook.addWorksheet('Absensi Pelatih', { views: [{ state: 'frozen', ySplit: 6 }] });
    s1.columns = [
      { width: 11 }, // No / Logo
      { width: 28 }, // Nama Pelatih
      { width: 15 }, // ID Pelatih
      { width: 16 }, // No WhatsApp
      { width: 12 }, // Private
      { width: 14 }, // Semi Private
      { width: 12 }, // Grup
      { width: 12 }, // Batal
      { width: 14 }, // Uang Bensin
      { width: 14 }, // Total Terhitung
    ];

    let r = applyExcelBanner(workbook, s1, { logoId, colCount: 10, reportTitle: title, periodText, printedText });
    const h1 = s1.getRow(r);
    h1.values = ['No', 'Nama Pelatih', 'ID Pelatih', 'No. WhatsApp', 'Private', 'Semi Private', 'Grup', 'Batal', 'Uang Bensin', 'Total'];
    styleExcelTableHeader(h1);
    r++;

    let totP = 0, totSP = 0, totG = 0, totBtl = 0, totBsn = 0, totAct = 0;
    coaches.forEach((c, idx) => {
      const counts = c.counts || { private: 0, semiPrivate: 0, group: 0, cancelled: 0, bensin: 0, active: 0 };
      totP += counts.private;
      totSP += counts.semiPrivate;
      totG += counts.group;
      totBtl += counts.cancelled;
      totBsn += counts.bensin;
      totAct += counts.active;

      const row = s1.getRow(r);
      row.height = 20;
      row.values = [
        idx + 1,
        c.name,
        c.id || '-',
        c.phone || '-',
        counts.private,
        counts.semiPrivate,
        counts.group,
        counts.cancelled,
        counts.bensin,
        counts.active,
      ];
      styleExcelDataRow(row, idx % 2 === 1);
      [1, 3, 5, 6, 7, 8, 9, 10].forEach((ci) => {
        row.getCell(ci).alignment = { vertical: 'middle', horizontal: 'center' };
      });
      row.getCell(2).font = { name: 'Calibri', size: 10, bold: true, color: { argb: EXCEL_COLORS.navy } };
      row.getCell(10).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: EXCEL_COLORS.cyanSoft } };
      row.getCell(10).font = { name: 'Calibri', size: 10, bold: true, color: { argb: EXCEL_COLORS.navy } };
      r++;
    });

    const totalRow1 = s1.getRow(r);
    totalRow1.values = ['', 'TOTAL KESELURUHAN', '', '', totP, totSP, totG, totBtl, totBsn, totAct];
    styleExcelTotalRow(totalRow1);
    totalRow1.getCell(2).alignment = { vertical: 'middle', horizontal: 'left' };

    // Sheet 2: Ringkasan Per Kategori
    const s2 = workbook.addWorksheet('Ringkasan Kategori', { views: [{ state: 'frozen', ySplit: 6 }] });
    s2.columns = [
      { width: 11 },
      { width: 26 },
      { width: 18 },
      { width: 12 },
      { width: 12 },
      { width: 12 },
      { width: 14 },
    ];
    let r2 = applyExcelBanner(workbook, s2, { logoId, colCount: 7, reportTitle: `${title} - Kategori`, periodText, printedText });
    const h2 = s2.getRow(r2);
    h2.values = ['No', 'Pelatih', 'Tipe Kelas', 'Total', 'Selesai', 'Batal', 'Uang Bensin'];
    styleExcelTableHeader(h2);
    r2++;

    let rowIdx2 = 0;
    coaches.forEach((coach, cIdx) => {
      (coach.scheduleTypeStats || []).forEach((stat, sIdx) => {
        const row = s2.getRow(r2);
        row.height = 19;
        row.values = [
          sIdx === 0 ? cIdx + 1 : '',
          sIdx === 0 ? coach.name : '',
          stat.type,
          stat.total,
          stat.completed,
          stat.cancelled,
          stat.rescheduled || 0,
        ];
        styleExcelDataRow(row, rowIdx2 % 2 === 1);
        [1, 4, 5, 6, 7].forEach((ci) => {
          row.getCell(ci).alignment = { vertical: 'middle', horizontal: 'center' };
        });
        r2++;
        rowIdx2++;
      });
    });

    // Sheet 3: Detail Sesi & Evaluasi
    const s3 = workbook.addWorksheet('Detail Sesi & Evaluasi', { views: [{ state: 'frozen', ySplit: 6 }] });
    s3.columns = [
      { width: 11 },
      { width: 22 },
      { width: 18 },
      { width: 14 },
      { width: 14 },
      { width: 16 },
      { width: 18 },
      { width: 13 },
      { width: 22 },
      { width: 14 },
      { width: 46 },
    ];
    let r3 = applyExcelBanner(workbook, s3, { logoId, colCount: 11, reportTitle: `${title} - Detail Evaluasi`, periodText, printedText });
    const h3 = s3.getRow(r3);
    h3.values = ['No', 'Pelatih', 'Hari & Tanggal', 'Waktu', 'Tipe Kelas', 'Kategori', 'Lokasi', 'Status Sesi', 'Siswa', 'Kehadiran', 'Catatan Evaluasi'];
    styleExcelTableHeader(h3);
    r3++;

    let seq = 1;
    coaches.forEach((coach) => {
      (coach.sessions || []).forEach((session) => {
        const evals = session.evaluations && session.evaluations.length > 0
          ? session.evaluations
          : [{ studentName: session.studentShortNames || session.students || '-', attendance: '-', notes: session.scheduleNotes || 'Belum ada evaluasi' }];

        evals.forEach((ev) => {
          const row = s3.getRow(r3);
          const statusLabel = getScheduleStatusStyle(session.outcome).label;
          row.values = [
            seq,
            coach.name,
            formatDateWithDay(session.date),
            session.timeDisplay || session.time,
            session.typeLabel || session.scheduleType,
            session.programCategory || session.program,
            session.location,
            statusLabel,
            ev.studentName,
            ev.attendance,
            sanitizePdfText(ev.notes, '-'),
          ];
          styleExcelDataRow(row, seq % 2 === 0);
          [1, 4, 5, 8, 10].forEach((ci) => {
            row.getCell(ci).alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
          });
          applyAttendanceCellColor(row.getCell(8), session.outcome);
          applyAttendanceCellColor(row.getCell(10), ev.attendance);
          const noteLines = Math.max(1, Math.ceil((String(ev.notes || '').length) / 44));
          row.height = Math.max(20, noteLines * 14 + 6);
          r3++;
          seq++;
        });
      });
    });
  }

  // ==================== STUDENT INDIVIDUAL EXCEL ====================
  else if (reportType === 'student-individual') {
    const ws = workbook.addWorksheet('Laporan Siswa', { views: [{ state: 'frozen', ySplit: 11 }] });
    ws.columns = [
      { width: 11 }, // No / Logo
      { width: 19 }, // Hari & Tanggal
      { width: 14 }, // Waktu
      { width: 18 }, // Lokasi
      { width: 14 }, // Tipe Kelas
      { width: 18 }, // Program
      { width: 24 }, // Pelatih
      { width: 14 }, // Kehadiran
      { width: 46 }, // Catatan
    ];

    let r = applyExcelBanner(workbook, ws, { logoId, colCount: 9, reportTitle: title, periodText, printedText });

    const st = data.student || {};
    const stats = data.stats || { total: (data.history || []).length, hadir: 0, izin: 0, sakit: 0, tidakHadir: 0, attendanceRate: 0 };

    // Student Profile & Stats Summary Block (rows 6-9)
    const infoPairs = [
      ['Nama Siswa', `${st.fullName || '-'} (${st.shortName || '-'})`, 'Total Sesi', stats.total],
      ['ID Siswa', st.studentId || '-', 'Hadir / Tingkat', `${stats.hadir} sesi (${stats.attendanceRate}%)`],
      ['Program', `${st.programType || '-'} - ${st.programCategory || '-'}`, 'Izin / Sakit / Absen', `${stats.izin} / ${stats.sakit} / ${stats.tidakHadir}`],
      ['Kolam & WA', `${st.poolLocation || '-'} | ${st.phone || '-'}`, 'Status Siswa', st.status || 'Aktif'],
    ];

    infoPairs.forEach(([l1, v1, l2, v2]) => {
      const row = ws.getRow(r);
      row.height = 19;
      ws.mergeCells(r, 2, r, 5);
      ws.mergeCells(r, 7, r, 9);
      row.getCell(1).value = l1;
      row.getCell(2).value = v1;
      row.getCell(6).value = l2;
      row.getCell(7).value = v2;
      [1, 6].forEach((ci) => {
        const cell = row.getCell(ci);
        cell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: EXCEL_COLORS.navy } };
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: EXCEL_COLORS.ice } };
        cell.border = { top: { style: 'thin', color: { argb: EXCEL_COLORS.border } }, bottom: { style: 'thin', color: { argb: EXCEL_COLORS.border } }, left: { style: 'thin', color: { argb: EXCEL_COLORS.border } }, right: { style: 'thin', color: { argb: EXCEL_COLORS.border } } };
      });
      [2, 7].forEach((ci) => {
        const cell = row.getCell(ci);
        cell.font = { name: 'Calibri', size: 10, bold: ci === 7, color: { argb: EXCEL_COLORS.ink } };
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: EXCEL_COLORS.white } };
        cell.border = { top: { style: 'thin', color: { argb: EXCEL_COLORS.border } }, bottom: { style: 'thin', color: { argb: EXCEL_COLORS.border } }, left: { style: 'thin', color: { argb: EXCEL_COLORS.border } }, right: { style: 'thin', color: { argb: EXCEL_COLORS.border } } };
      });
      r++;
    });

    r++; // Blank spacer row

    const headerRow = ws.getRow(r);
    headerRow.values = ['No', 'Hari & Tanggal', 'Waktu', 'Lokasi', 'Tipe Kelas', 'Program', 'Pelatih', 'Kehadiran', 'Catatan Evaluasi'];
    styleExcelTableHeader(headerRow);
    r++;

    (data.history || []).forEach((item, idx) => {
      const row = ws.getRow(r);
      row.values = [
        idx + 1,
        formatDateWithDay(item.date),
        item.time,
        item.location,
        item.scheduleType,
        item.program,
        item.coachNames,
        item.attendance,
        sanitizePdfText(item.notes, '-'),
      ];
      styleExcelDataRow(row, idx % 2 === 1);
      [1, 3, 5, 8].forEach((ci) => {
        row.getCell(ci).alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
      });
      applyAttendanceCellColor(row.getCell(8), item.attendance);
      const noteLines = Math.max(1, Math.ceil((String(item.notes || '').length) / 44));
      row.height = Math.max(20, noteLines * 14 + 6);
      r++;
    });
  }

  // ==================== FINANCIAL EXCEL (2 SHEETS) ====================
  else if (reportType === 'financial') {
    // Sheet 1: Ringkasan Keuangan
    const s1 = workbook.addWorksheet('Ringkasan Keuangan');
    s1.columns = [
      { width: 14 },
      { width: 24 },
      { width: 18 },
      { width: 22 },
      { width: 16 },
    ];
    let r1 = applyExcelBanner(workbook, s1, { logoId, colCount: 5, reportTitle: title, periodText, printedText });

    const kpiHeader = s1.getRow(r1);
    kpiHeader.values = ['Metrik', 'Nilai', '', 'Ringkasan Status', 'Jumlah'];
    styleExcelTableHeader(kpiHeader);
    r1++;

    const kpiRows = [
      ['Total Pendapatan', data.totalRevenue, '', 'Transaksi Lunas', data.stats.paidCount],
      ['Total Transaksi', data.stats.totalPayments, '', 'Transaksi Pending/Cicilan', data.stats.pendingCount],
      ['Rata-rata Transaksi', data.stats.averagePayment, '', 'Siswa Bertransaksi', data.stats.uniqueStudents || 0],
    ];
    kpiRows.forEach((vals, idx) => {
      const row = s1.getRow(r1);
      row.height = 20;
      row.values = vals;
      styleExcelDataRow(row, idx % 2 === 1);
      if (idx === 0 || idx === 2) row.getCell(2).numFmt = '"Rp "#,##0';
      row.getCell(2).font = { name: 'Calibri', size: 10.5, bold: true, color: { argb: EXCEL_COLORS.navy } };
      row.getCell(5).alignment = { vertical: 'middle', horizontal: 'center' };
      r1++;
    });

    r1 += 2;
    const mHeader = s1.getRow(r1);
    mHeader.values = ['No', 'Bulan', 'Jumlah Transaksi', 'Total Pendapatan', ''];
    styleExcelTableHeader(mHeader);
    r1++;

    (data.monthlyStats || []).forEach((m, idx) => {
      const row = s1.getRow(r1);
      row.height = 19;
      row.values = [idx + 1, m.month, m.count, m.totalAmount, ''];
      styleExcelDataRow(row, idx % 2 === 1);
      row.getCell(1).alignment = { vertical: 'middle', horizontal: 'center' };
      row.getCell(3).alignment = { vertical: 'middle', horizontal: 'center' };
      row.getCell(4).numFmt = '"Rp "#,##0';
      r1++;
    });

    // Sheet 2: Detail Transaksi
    const s2 = workbook.addWorksheet('Detail Transaksi', { views: [{ state: 'frozen', ySplit: 6 }] });
    s2.columns = [
      { width: 11 },
      { width: 16 },
      { width: 26 },
      { width: 14 },
      { width: 16 },
      { width: 14 },
      { width: 20 },
      { width: 32 },
    ];
    let r2 = applyExcelBanner(workbook, s2, { logoId, colCount: 8, reportTitle: `${title} - Detail`, periodText, printedText });
    const h2 = s2.getRow(r2);
    h2.values = ['No', 'Tanggal', 'Nama Siswa', 'Bulan', 'Metode', 'Status', 'Nominal', 'Catatan'];
    styleExcelTableHeader(h2);
    r2++;

    (data.payments || []).forEach((p, idx) => {
      const row = s2.getRow(r2);
      row.height = 20;
      row.values = [
        idx + 1,
        formatDateShort(p.date),
        p.student,
        p.month,
        p.method,
        getPaymentStatusStyle(p.status).label,
        p.amount,
        sanitizePdfText(p.notes, '-'),
      ];
      styleExcelDataRow(row, idx % 2 === 1);
      [1, 2, 4, 5, 6].forEach((ci) => {
        row.getCell(ci).alignment = { vertical: 'middle', horizontal: 'center' };
      });
      applyAttendanceCellColor(row.getCell(6), p.status);
      row.getCell(7).numFmt = '"Rp "#,##0';
      row.getCell(7).alignment = { vertical: 'middle', horizontal: 'right' };
      row.getCell(7).font = { name: 'Calibri', size: 10, bold: true, color: { argb: EXCEL_COLORS.navy } };
      r2++;
    });

    const tRow = s2.getRow(r2);
    tRow.values = ['', '', 'TOTAL PENDAPATAN', '', '', '', data.totalRevenue, ''];
    styleExcelTotalRow(tRow);
    tRow.getCell(3).alignment = { vertical: 'middle', horizontal: 'left' };
    tRow.getCell(7).numFmt = '"Rp "#,##0';
    tRow.getCell(7).alignment = { vertical: 'middle', horizontal: 'right' };
  }

  return workbook;
}

async function exportToExcelBeautiful(res, title, data, reportType, startDate, endDate) {
  try {
    const workbook = await buildBrandedExcelWorkbook({ title, data, reportType, startDate, endDate });

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', `attachment; filename=laporan-${reportType}-${Date.now()}.xlsx`);

    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.error('❌ Error Excel:', error);
    if (!res.headersSent) {
      res.status(500).json({ success: false, message: 'Error generating Excel' });
    }
  }
}

module.exports = {
  getStudentExportData,
  getCoachExportData,
  getFinancialExportData,
  exportToPDFBeautiful,
  exportToExcelBeautiful,
  generateStudentPDFToFile,
  buildBrandedPdfDocument,
  buildBrandedExcelWorkbook,
};
