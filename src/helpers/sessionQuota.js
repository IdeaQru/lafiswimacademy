// backend/src/helpers/sessionQuota.js
// Sisa sesi siswa = kuota paket (Student.sessions) - sesi terpakai.
// Sesi terpakai memakai rumus yang sama dengan TrainingEvaluation.getTotalCount
// (Hadir + jadwal cancelled; kembali ke 0 setelah reset counter).

const Student = require('../models/Student');
const TrainingEvaluation = require('../models/TrainingEvaluation');
require('../models/Schedule'); // getTotalCountsBulk memakai model Schedule

// Siswa dianggap "hampir habis" bila sisa sesi <= angka ini (termasuk yang sudah 0 / minus).
const LOW_SESSION_THRESHOLD = 2;

/**
 * Hitung sisa sesi untuk siswa tertentu.
 * Siswa tanpa kuota (sessions kosong / 0) dilewati karena sisanya tidak bisa dihitung.
 * @returns {Promise<Array<{_id, sessions, used, remaining}>>}
 */
const getQuotaForStudents = async (students) => {
  const withQuota = students.filter(s => Number(s.sessions) > 0);
  const counts = await TrainingEvaluation.getTotalCountsBulk(withQuota.map(s => s._id));
  return withQuota.map(s => {
    const used = counts.get(s._id.toString()) || 0;
    return { _id: s._id, sessions: s.sessions, used, remaining: s.sessions - used };
  });
};

/**
 * Siswa (sesuai filter Mongo) yang sisa sesinya <= threshold.
 */
const findLowSessionStudents = async (filter = { status: 'Aktif' }, threshold = LOW_SESSION_THRESHOLD) => {
  const students = await Student.find({ ...filter, sessions: { $gt: 0 } })
    .select('_id sessions')
    .lean();
  const quota = await getQuotaForStudents(students);
  return quota.filter(q => q.remaining <= threshold);
};

module.exports = { LOW_SESSION_THRESHOLD, getQuotaForStudents, findLowSessionStudents };
