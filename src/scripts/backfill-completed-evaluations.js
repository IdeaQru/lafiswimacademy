// backend/src/scripts/backfill-completed-evaluations.js
// Sekali jalan: jadwal berstatus Selesai yang belum punya evaluasi -> siswa dicatat Hadir (source: 'auto').
//
//   node src/scripts/backfill-completed-evaluations.js           # dry-run (hanya laporan jumlah)
//   node src/scripts/backfill-completed-evaluations.js --apply   # benar-benar menulis
//
// Aman diulang: evaluasi yang sudah ada tidak pernah ditimpa. Pasangan siswa-jadwal yang tanggalnya
// <= SessionCounter.lastResetDate siswa dilewati supaya data yang sengaja di-reset tidak muncul lagi.

require('dotenv').config();
const mongoose = require('mongoose');
const Schedule = require('../models/Schedule');
const TrainingEvaluation = require('../models/TrainingEvaluation');
const SessionCounter = require('../models/SessionCounter');
const { getParticipants, createAutoEvaluations } = require('../services/scheduleEvaluationSync');

const APPLY = process.argv.includes('--apply');

(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log(`✅ Terhubung. Mode: ${APPLY ? 'APPLY (menulis data)' : 'DRY-RUN (tidak menulis)'}`);

  const counters = await SessionCounter.find().select('studentId lastResetDate').lean();
  const lastReset = new Map(counters.filter(c => c.lastResetDate).map(c => [c.studentId.toString(), new Date(c.lastResetDate)]));

  const schedules = await Schedule.find({ status: 'completed' }).lean();
  console.log(`📅 Jadwal Selesai ditemukan: ${schedules.length}`);

  let schedulesTouched = 0, pairsToCreate = 0, skippedReset = 0, alreadyHave = 0;

  for (const schedule of schedules) {
    const { studentIds } = getParticipants(schedule);
    if (studentIds.length === 0) continue;

    const existing = await TrainingEvaluation.find({ scheduleId: schedule._id, studentId: { $in: studentIds } })
      .select('studentId').lean();
    const have = new Set(existing.map(e => e.studentId.toString()));

    const missing = studentIds.filter(id => {
      if (have.has(id.toString())) { alreadyHave++; return false; }
      const reset = lastReset.get(id.toString());
      if (reset && new Date(schedule.date) <= reset) { skippedReset++; return false; }
      return true;
    });
    if (missing.length === 0) continue;

    schedulesTouched++;
    pairsToCreate += missing.length;

    if (APPLY) {
      // createAutoEvaluations memakai $setOnInsert -> aman walau ada race
      await createAutoEvaluations(schedule, null, missing);
    }
  }

  console.log('─'.repeat(50));
  console.log(`Jadwal yang akan/telah diisi : ${schedulesTouched}`);
  console.log(`Evaluasi Hadir ${APPLY ? 'dibuat' : 'yang akan dibuat'}     : ${pairsToCreate}`);
  console.log(`Sudah punya evaluasi (lewati): ${alreadyHave}`);
  console.log(`Dilewati karena sudah reset  : ${skippedReset}`);
  if (!APPLY) console.log('\nJalankan dengan --apply untuk menulis data.');

  await mongoose.disconnect();
})().catch(e => { console.error('❌', e); process.exit(1); });
