// Seed database mock Lafi Swimming Academy.
// Pakai:  npm run seed   (database mock harus jalan: npm run db)
// Semua koleksi di-reset lalu diisi ulang -> aman diulang kapan saja.
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require(require('path').join(__dirname, '../node_modules/mongoose'));
const M = (n) => require(`../src/models/${n}`);
const [User, Coach, Student, ClassProgram, Schedule, Payment, TrainingEvaluation, News, Message, SessionCounter, TrainingLogger] =
  ['User', 'Coach', 'Student', 'ClassProgram', 'Schedule', 'Payment', 'TrainingEvaluation', 'News', 'Message', 'SessionCounter', 'TrainingLogger'].map(M);

const PASSWORD = 'password123';
const URI = process.env.MONGODB_URI_MOCK || 'mongodb://127.0.0.1:27017/lafi_swimming';

// ---------- helpers ----------
let seed = 42;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);
const pick = (a) => a[Math.floor(rnd() * a.length)];
const dayStart = (offset) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + offset); return d; };
const hm = (h, m = 0) => `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
const DAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

(async () => {
  await mongoose.connect(URI);
  console.log('✅ Terhubung ke', URI);
  await Promise.all([User, Coach, Student, ClassProgram, Schedule, Payment, TrainingEvaluation, News, Message, SessionCounter, TrainingLogger].map((m) => m.deleteMany({})));

  // ---------- Program kelas (default bawaan aplikasi) ----------
  await ClassProgram.ensureDefaults();
  const programs = await ClassProgram.find().sort({ displayOrder: 1 });
  console.log(`📚 ClassProgram: ${programs.length}`);

  // ---------- Coaches ----------
  const coachData = [
    ['Rizky Pratama', 'Laki-laki', ['Private', 'Teen & Adult'], ['Brevet Pelatih Renang Nasional', 'CPR & First Aid'], 8, 4.9],
    ['Sinta Maharani', 'Perempuan', ['Baby Swimming', 'Aquatike'], ['Baby Swim Instructor', 'CPR & First Aid'], 6, 4.8],
    ['Dimas Anggara', 'Laki-laki', ['Group', 'Beginner'], ['Lisensi Pelatih Renang PRSI'], 5, 4.7],
    ['Maya Kusuma', 'Perempuan', ['Preschool', 'Therapy'], ['Aquatic Therapy Certified', 'Lifeguard'], 7, 4.9],
    ['Fajar Nugroho', 'Laki-laki', ['Teen & Adult', 'Competitive'], ['Lisensi Pelatih Renang PRSI', 'Lifeguard'], 10, 4.6],
    ['Putri Ayu Lestari', 'Perempuan', ['Beginner', 'Preschool'], ['Swim Instructor Level 2'], 3, 4.5],
  ];
  const coaches = [];
  for (let i = 0; i < coachData.length; i++) {
    const [fullName, gender, specialization, certification, experience, rating] = coachData[i];
    coaches.push(await Coach.create({
      coachId: `CCH${String(i + 1).padStart(3, '0')}`,
      fullName, gender, specialization, certification, experience, rating,
      email: `${slug(fullName).split('-')[0]}@lafi-mock.com`,
      phone: `08123456${String(1000 + i)}`,
      dateOfBirth: new Date(1988 + i, i, 10 + i),
      address: `Jl. Mawar No. ${10 + i}, Jakarta`,
      status: i === 5 ? 'Cuti' : 'Aktif',
      joinDate: new Date(2021 + (i % 3), i, 1),
      salary: 4500000 + i * 500000,
      emergencyContact: `Keluarga ${fullName.split(' ')[0]}`, emergencyPhone: `08111222${String(300 + i)}`,
      bio: `${fullName} adalah pelatih berpengalaman ${experience} tahun di Lafi Swimming Academy.`,
      achievements: i % 2 ? ['Juara 2 Kejurkot Renang 2023'] : ['Pelatih Terbaik 2024', 'Finalis Kejurda 2022'],
    }));
  }
  console.log(`🏊 Coach: ${coaches.length}`);

  // ---------- Users ----------
  const users = [];
  const mkUser = async (o) => users.push(await User.create({ password: PASSWORD, isActive: true, ...o }));
  await mkUser({ username: 'superadmin', fullName: 'Super Admin Lafi', email: 'superadmin@lafi-mock.com', role: 'superadmin', phone: '081200000001' });
  await mkUser({ username: 'admin', fullName: 'Admin Lafi', email: 'admin@lafi-mock.com', role: 'admin', phone: '081200000002' });
  await mkUser({ username: 'staff', fullName: 'Staff Administrasi', email: 'staff@lafi-mock.com', role: 'staff', phone: '081200000003' });
  for (let i = 0; i < 3; i++) {
    await mkUser({ username: `coach${i + 1}`, fullName: coaches[i].fullName, email: coaches[i].email.replace('@', '.user@'), role: 'coach', coachId: coaches[i]._id, phone: coaches[i].phone });
  }
  const admin = users[1];
  console.log(`👤 User: ${users.length}`);

  // ---------- Students ----------
  const names = [
    ['Aisyah Putri', 'Perempuan'], ['Bima Saputra', 'Laki-laki'], ['Citra Dewi', 'Perempuan'], ['Dafa Alfarizi', 'Laki-laki'],
    ['Elsa Maharani', 'Perempuan'], ['Farel Ramadhan', 'Laki-laki'], ['Gista Anindya', 'Perempuan'], ['Hafiz Kurniawan', 'Laki-laki'],
    ['Intan Permata', 'Perempuan'], ['Jovan Wijaya', 'Laki-laki'], ['Kirana Lestari', 'Perempuan'], ['Laksmana Adi', 'Laki-laki'],
    ['Mutiara Sari', 'Perempuan'], ['Nathan Gunawan', 'Laki-laki'], ['Olivia Tan', 'Perempuan'], ['Pandu Wicaksono', 'Laki-laki'],
    ['Queena Salsabila', 'Perempuan'], ['Raffi Hidayat', 'Laki-laki'], ['Syifa Nurhaliza', 'Perempuan'], ['Tegar Prakoso', 'Laki-laki'],
    ['Ulfa Rahmawati', 'Perempuan'], ['Vino Mahendra', 'Laki-laki'], ['Wulan Safitri', 'Perempuan'], ['Xavier Limanto', 'Laki-laki'],
    ['Yasmin Azzahra', 'Perempuan'], ['Zidane Firmansyah', 'Laki-laki'], ['Arka Pradipta', 'Laki-laki'], ['Bunga Cahyani', 'Perempuan'],
    ['Cakra Buana', 'Laki-laki'], ['Dinda Kemala', 'Perempuan'],
  ];
  // [programType, category, ageRange(min,max)]
  const progMix = [
    ['baby', 'Aquatike', 1, 3], ['private', 'Preschool', 4, 6], ['private', 'Beginner', 6, 12], ['private', 'Teen & Adult', 16, 40],
    ['private', 'Therapy', 7, 14], ['semiPrivate', 'Aquatike', 2, 4], ['semiPrivate', 'Preschool', 4, 6], ['semiPrivate', 'Beginner', 7, 14],
    ['group', 'Beginner', 7, 14], ['group', 'Teen & Adult', 15, 35],
  ];
  const statuses = ['Aktif', 'Aktif', 'Aktif', 'Aktif', 'Aktif', 'Aktif', 'Aktif', 'Cuti', 'Non-Aktif'];
  const payStatuses = ['Lunas', 'Lunas', 'Lunas', 'Belum Bayar', 'Cicilan'];
  const knownFrom = ['Instagram', 'TikTok', 'Facebook', 'WhatsApp', 'Teman/Keluarga', 'Google', 'Iklan', 'Lainnya'];
  const trainingDays = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
  const students = [];
  for (let i = 0; i < names.length; i++) {
    const [fullName, gender] = names[i];
    const [programType, programCategory, a0, a1] = progMix[i % progMix.length];
    const age = a0 + Math.floor(rnd() * (a1 - a0 + 1));
    const dob = new Date(); dob.setFullYear(dob.getFullYear() - age); dob.setMonth(Math.floor(rnd() * 12), 1 + Math.floor(rnd() * 27));
    students.push(await Student.create({
      studentId: `STD${String(i + 1).padStart(4, '0')}`,
      fullName, shortName: fullName.split(' ')[0], gender, dateOfBirth: dob,
      parentName: `${pick(['Bpk.', 'Ibu'])} ${fullName.split(' ')[1]} Sr.`,
      phone: `0812${String(30000000 + i * 1371).slice(0, 8)}`,
      email: i % 3 === 0 ? `ortu.${slug(fullName)}@mail-mock.com` : null,
      address: `Jl. Melati Blok ${String.fromCharCode(65 + (i % 8))} No. ${i + 1}, Jakarta Selatan`,
      sessions: pick([4, 8, 12]),
      programType, programCategory,
      poolLocation: pick(['Kolam Utama', 'Kolam Anak', 'Kolam Terapi']),
      trainingDay: i % 11 === 10 ? 'Fleksibel' : trainingDays[i % 7],
      healthCondition: i % 6 === 0 ? 'Asma ringan' : '', allergies: i % 9 === 0 ? 'Alergi klorin' : '',
      knownFrom: pick(knownFrom),
      registrationDate: dayStart(-(20 + Math.floor(rnd() * 300))),
      status: statuses[i % statuses.length],
      paymentStatus: payStatuses[i % payStatuses.length],
    }));
  }
  console.log(`🎓 Student: ${students.length}`);

  // ---------- Schedules + Evaluations ----------
  const active = students.filter((s) => s.status === 'Aktif');
  const activeCoaches = coaches.filter((c) => c.status === 'Aktif');
  const slots = [[8, 0], [9, 0], [10, 0], [15, 0], [16, 0], [17, 0], [18, 0]];
  const programName = (code) => programs.find((p) => p.code === code)?.name || code;
  const attendanceOpts = ['Hadir', 'Hadir', 'Hadir', 'Hadir', 'Hadir', 'Izin', 'Sakit', 'Tidak Hadir'];
  const coachNote = ['Teknik kaki sudah stabil.', 'Latihan pernapasan, mulai berani wajah masuk air.', 'Gaya bebas meningkat, koreksi posisi tangan.', 'Perlu penguatan core.', 'Sangat antusias hari ini!', 'Mulai latihan gaya punggung.'];
  let schedCount = 0, evalCount = 0;
  const hadirCount = {};

  const makeSchedule = async (offset, doc) => {
    const [h, m] = pick(slots);
    const past = offset < 0;
    const roll = rnd();
    const status = past ? (roll < 0.82 ? 'completed' : roll < 0.92 ? 'cancelled' : 'rescheduled') : 'scheduled';
    const s = await Schedule.create({
      date: dayStart(offset), startTime: hm(h, m), endTime: hm(h + 1, m), duration: 60,
      location: pick(['Kolam Utama', 'Kolam Anak']), status,
      notes: status === 'cancelled' ? 'Dibatalkan karena cuaca buruk' : null,
      reminderEnabled: true, reminderSent: past, createdBy: admin._id,
      ...doc,
    });
    schedCount++;
    if (status !== 'completed') return;
    const sts = doc.scheduleType === 'private' ? [{ _id: doc.studentId }] : doc.students;
    const cIds = doc.scheduleType === 'private' ? [doc.coachId] : doc.coaches.map((c) => c._id);
    for (const st of sts) {
      const attendance = pick(attendanceOpts);
      const note = pick(coachNote);
      await TrainingEvaluation.create({
        scheduleId: s._id, studentId: st._id, coachIds: cIds, trainingDate: s.date, attendance, notes: note,
        coachNotes: [{ coachId: cIds[0], coachName: coaches.find((c) => String(c._id) === String(cIds[0]))?.fullName, notes: note }],
        createdBy: admin._id,
      });
      evalCount++;
      if (attendance === 'Hadir') hadirCount[st._id] = (hadirCount[st._id] || 0) + 1;
    }
  };

  const privStudents = active.filter((s) => ['private', 'baby'].includes(s.programType));
  const semiStudents = active.filter((s) => s.programType === 'semiPrivate');
  const groupStudents = active.filter((s) => s.programType === 'group');

  for (let offset = -45; offset <= 14; offset++) {
    const dow = (new Date().getDay() + offset + 700) % 7;
    if (dow === 0 && rnd() < 0.5) continue;
    // private: 2-3 per hari
    for (let k = 0; k < 2 + Math.floor(rnd() * 2); k++) {
      const st = pick(privStudents), c = pick(activeCoaches);
      await makeSchedule(offset, {
        scheduleType: 'private', studentId: st._id, studentName: st.fullName, studentPhone: st.phone,
        coachId: c._id, coachName: c.fullName, coachPhone: c.phone,
        program: programName(st.programType), programCategory: st.programCategory,
      });
    }
    // semi private: 1 per 2 hari
    if (offset % 2 === 0 && semiStudents.length >= 2) {
      const grp = [pick(semiStudents), pick(semiStudents)].filter((v, i, a) => a.indexOf(v) === i);
      const c = pick(activeCoaches);
      await makeSchedule(offset, {
        scheduleType: 'semiPrivate', groupName: `Semi Private ${grp[0].programCategory}`,
        coaches: [{ _id: c._id, fullName: c.fullName, phone: c.phone }],
        students: grp.map((g) => ({ _id: g._id, fullName: g.fullName, phone: g.phone })),
        program: programName('semiPrivate'), programCategory: grp[0].programCategory,
      });
    }
    // group: 1 per 3 hari
    if (offset % 3 === 0 && groupStudents.length >= 2) {
      const cs = [pick(activeCoaches), pick(activeCoaches)].filter((v, i, a) => a.indexOf(v) === i);
      await makeSchedule(offset, {
        scheduleType: 'group', groupName: pick(['Group Beginner Sabtu', 'Group Teen & Adult', 'Group Ceria']),
        coaches: cs.map((c) => ({ _id: c._id, fullName: c.fullName, phone: c.phone })),
        students: groupStudents.map((g) => ({ _id: g._id, fullName: g.fullName, phone: g.phone })),
        program: programName('group'), programCategory: 'Beginner',
      });
    }
  }
  // satu jadwal terarsip
  const arch = await Schedule.findOne({ status: 'completed' });
  if (arch) { arch.status = 'archived'; arch.archivedAt = new Date(); arch.archivedReason = 'manual'; await arch.save(); }
  console.log(`📅 Schedule: ${schedCount} | 📝 TrainingEvaluation: ${evalCount}`);

  // total sesi kumulatif siswa + session counter
  for (const s of students) {
    await Student.updateOne({ _id: s._id }, { $set: { totalTrainingSessions: hadirCount[s._id] || 0 } });
    await SessionCounter.create({ studentId: s._id, lastResetDate: dayStart(-30), lastResetMonth: new Date().getMonth(), lastResetYear: new Date().getFullYear(), resetCount: 1, createdBy: admin._id });
  }
  await TrainingLogger.create({
    studentId: students[0]._id, logType: 'reset', year: new Date().getFullYear(), month: new Date().getMonth() + 1, deletedCount: 8,
    archivedEvaluations: [], loggedAt: dayStart(-30),
  }).catch((e) => console.log('   (TrainingLogger dilewati:', e.message.slice(0, 80) + ')'));

  // ---------- Payments ----------
  const price = { baby: 600000, private: 800000, semiPrivate: 1000000, group: 1200000 };
  let payCount = 0;
  for (const s of students) {
    if (s.paymentStatus === 'Belum Bayar') continue;
    const n = s.paymentStatus === 'Cicilan' ? 2 : 1 + Math.floor(rnd() * 5);
    for (let k = 0; k < n; k++) {
      const full = price[s.programType] || 800000;
      await Payment.create({
        studentId: s._id,
        amount: s.paymentStatus === 'Cicilan' ? full / 2 : full,
        paymentDate: dayStart(-(k * 30 + Math.floor(rnd() * 20))),
        method: pick(['Transfer', 'Tunai', 'Cash', 'E-Wallet']),
        notes: s.paymentStatus === 'Cicilan' ? `Cicilan ke-${k + 1}` : `Paket ${s.sessions} sesi`,
        createdBy: admin._id,
      });
      payCount++;
    }
  }
  console.log(`💰 Payment: ${payCount}`);

  // ---------- News ----------
  const newsData = [
    ['Pendaftaran Kelas Baby Swimming Dibuka', 'Pengumuman', 'Kelas Baby Swimming kini dibuka untuk usia 6 bulan - 3 tahun dengan pelatih bersertifikat.', 'Published', true],
    ['Tips Memilih Kacamata Renang untuk Anak', 'Tips', 'Panduan memilih kacamata renang yang nyaman dan anti-bocor untuk si kecil.', 'Published', false],
    ['Lafi Swimming Fun Day 2026', 'Event', 'Ikuti keseruan Fun Day bersama seluruh siswa dan orang tua di kolam utama.', 'Published', true],
    ['Manfaat Renang untuk Tumbuh Kembang Anak', 'Artikel', 'Renang melatih motorik kasar, kepercayaan diri, serta kesehatan paru-paru anak.', 'Published', false],
    ['Libur Akhir Tahun & Jadwal Latihan', 'Pengumuman', 'Informasi jadwal libur dan penyesuaian latihan selama akhir tahun.', 'Published', false],
    ['Prestasi Siswa Lafi di Kejurkot', 'Berita', 'Siswa Lafi Swimming Academy meraih 5 medali pada kejuaraan tingkat kota.', 'Published', true],
    ['Draft: Program Aquatic Therapy', 'Artikel', 'Rencana peluncuran program terapi air untuk anak berkebutuhan khusus.', 'Draft', false],
    ['Arsip: Promo Pendaftaran 2025', 'Pengumuman', 'Promo pendaftaran tahun lalu (diarsipkan).', 'Archived', false],
  ];
  for (let i = 0; i < newsData.length; i++) {
    const [title, category, excerpt, status, featured] = newsData[i];
    await News.create({
      newsId: `NWS${String(i + 1).padStart(4, '0')}`, title, slug: slug(title), excerpt,
      content: `${excerpt}\n\nIni adalah konten mock untuk artikel "${title}". Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.`,
      author: 'Admin Lafi', category, tags: ['lafi', slug(category)], status, featured,
      publishDate: dayStart(-i * 6), views: Math.floor(rnd() * 800),
      metaDescription: excerpt, metaKeywords: ['renang', 'lafi', 'anak'],
    });
  }
  console.log(`📰 News: ${newsData.length}`);

  // ---------- Messages (riwayat WhatsApp mock) ----------
  const far = new Date(Date.now() + 365 * 24 * 3600 * 1000);
  const types = ['notification', 'reminder', 'broadcast', 'manual', 'report'];
  const msgStatus = ['sent', 'delivered', 'read', 'failed', 'pending'];
  for (let i = 0; i < 25; i++) {
    const s = students[i % students.length];
    const status = msgStatus[i % msgStatus.length];
    await Message.create({
      recipient: s.phone, recipientName: s.parentName, type: types[i % types.length], status,
      message: `Halo ${s.parentName}, pengingat latihan renang ${s.shortName} besok pukul 16:00. Sampai jumpa di kolam! 🏊`,
      sentBy: admin._id, sentByName: admin.fullName, error: status === 'failed' ? 'Nomor tidak terdaftar di WhatsApp (mock)' : undefined,
      sentAt: dayStart(-i), expireAt: far,
    });
  }
  console.log('💬 Message: 25');

  console.log('\n🎉 Seed selesai. Login (password semua akun: ' + PASSWORD + '):');
  console.log('   superadmin | admin | staff | coach1 | coach2 | coach3');
  await mongoose.disconnect();
})().catch((e) => { console.error('❌ Seed gagal:', e); process.exit(1); });
