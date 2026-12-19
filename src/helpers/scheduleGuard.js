// backend/src/helpers/scheduleGuard.js
// Satu-satunya aturan: jadwal yang sudah di-archive / selesai / dibatalkan TIDAK boleh
// memicu pesan WhatsApp (konfirmasi, reminder 24 jam, reminder 1 jam, rekap).

const Schedule = require('../models/Schedule');

/**
 * Filter Mongo untuk jadwal yang masih boleh dikirimi notifikasi.
 * `archivedAt: null` juga cocok dengan dokumen yang field-nya tidak ada.
 */
const NOTIFIABLE_FILTER = { status: 'scheduled', archivedAt: null };

/** Cek objek schedule yang sudah ada di memori (create / update). */
const isNotifiable = (schedule) =>
  !!schedule && schedule.status === 'scheduled' && !schedule.archivedAt;

/**
 * Cek ulang ke database tepat sebelum kirim. Jadwal bisa di-archive setelah
 * cron mengambil daftar jadwalnya (loop kirim memakai jeda 2 detik per penerima).
 */
const isNotifiableInDb = async (scheduleId) => {
  const found = await Schedule.exists({ _id: scheduleId, ...NOTIFIABLE_FILTER });
  return !!found;
};

module.exports = { NOTIFIABLE_FILTER, isNotifiable, isNotifiableInDb };
