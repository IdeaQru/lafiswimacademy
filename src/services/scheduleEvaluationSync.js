// backend/src/services/scheduleEvaluationSync.js
// Menyinkronkan status jadwal -> evaluasi (sumber data Laporan Siswa).
//
// Aturan:
//  - Status jadwal jadi 'completed'  -> tiap siswa di jadwal dapat evaluasi 'Hadir' (source: 'auto').
//    Evaluasi yang sudah ada (mis. diisi pelatih: Izin/Sakit/catatan) TIDAK pernah ditimpa.
//  - Status berubah dari 'completed' ke status lain -> hapus evaluasi 'auto' milik jadwal itu.
//    Evaluasi yang sudah disimpan pelatih (source 'coach') tetap ada.
//  - Status lain tidak membuat evaluasi apa pun.

const mongoose = require('mongoose');
const TrainingEvaluation = require('../models/TrainingEvaluation');

const COMPLETED = 'completed';

const toId = (v) => (v && v._id ? v._id : v);

/** Siswa & pelatih dari dokumen schedule (private / semiPrivate / group). */
const getParticipants = (schedule) => {
  let studentIds = [];
  let coachIds = [];

  if (schedule.scheduleType === 'private') {
    studentIds = [toId(schedule.studentId)];
    coachIds = [toId(schedule.coachId)];
  } else {
    studentIds = (schedule.students || []).map(toId);
    coachIds = (schedule.coaches || []).map(toId);
  }

  const uniq = (arr) => [...new Set(arr.filter(Boolean).map(String))]
    .map((id) => new mongoose.Types.ObjectId(id));

  return { studentIds: uniq(studentIds), coachIds: uniq(coachIds) };
};

/** Buat evaluasi 'Hadir' otomatis untuk siswa yang belum punya evaluasi di jadwal ini. */
const createAutoEvaluations = async (schedule, userId, onlyStudentIds = null) => {
  const participants = getParticipants(schedule);
  const { coachIds } = participants;
  const studentIds = onlyStudentIds || participants.studentIds;
  if (studentIds.length === 0) return { created: 0 };

  const result = await TrainingEvaluation.bulkWrite(
    studentIds.map((studentId) => ({
      updateOne: {
        filter: { scheduleId: schedule._id, studentId },
        // $setOnInsert: hanya mengisi bila belum ada -> tidak menimpa evaluasi pelatih
        update: {
          $setOnInsert: {
            coachIds,
            trainingDate: schedule.date,
            attendance: 'Hadir',
            source: 'auto',
            notes: '',
            coachNotes: [],
            ...(userId ? { createdBy: userId, updatedBy: userId } : {})
          }
        },
        upsert: true
      }
    })),
    { ordered: false }
  );

  return { created: result.upsertedCount || 0 };
};

/** Hapus evaluasi otomatis (yang belum disentuh pelatih) milik jadwal ini. */
const removeAutoEvaluations = async (scheduleId) => {
  const result = await TrainingEvaluation.deleteMany({ scheduleId, source: 'auto' });
  return { removed: result.deletedCount || 0 };
};

/**
 * Panggil setelah status jadwal berubah.
 * @param {Object} schedule  dokumen/objek Schedule TERBARU (sudah berstatus newStatus)
 * @param {string} oldStatus status sebelum perubahan
 * @param {string} newStatus status sesudah perubahan
 */
const syncOnStatusChange = async (schedule, oldStatus, newStatus, userId = null) => {
  try {
    if (newStatus === COMPLETED && oldStatus !== COMPLETED) {
      const r = await createAutoEvaluations(schedule, userId);
      console.log(`📋 Sync evaluasi: jadwal ${schedule._id} Selesai -> ${r.created} siswa dicatat Hadir`);
      return r;
    }
    if (oldStatus === COMPLETED && newStatus !== COMPLETED) {
      const r = await removeAutoEvaluations(schedule._id);
      console.log(`📋 Sync evaluasi: jadwal ${schedule._id} bukan Selesai lagi -> ${r.removed} evaluasi otomatis dihapus`);
      return r;
    }
  } catch (error) {
    // Jangan menggagalkan perubahan status jadwal; sinkronisasi bisa diulang dengan mengubah status lagi
    console.error('❌ Sync evaluasi gagal:', error.message);
  }
  return null;
};

module.exports = { syncOnStatusChange, createAutoEvaluations, removeAutoEvaluations, getParticipants };
