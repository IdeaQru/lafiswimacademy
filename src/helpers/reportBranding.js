// backend/src/helpers/reportBranding.js
// Shared LAFI Swimming Academy brand identity, formatters, and PDF/Excel chrome helpers

const path = require('path');
const fs = require('fs');
const sharp = require('sharp');

sharp.cache(false);

// ==================== LAFI BRAND PALETTE (DERIVED FROM ORCA LOGO) ====================
const BRAND = {
  // Core logo colors
  navy: '#0F2454',          // Deep navy shield outline & "SWIMMING ACADEMY" ribbon
  navyDark: '#091738',      // Deeper navy for contrast strip / footers
  ocean: '#1C92E6',         // Bright sky/ocean blue "LAFI" lettering & wave shield
  oceanDark: '#0D6EBD',     // Darker ocean blue for headings / links
  cyan: '#38BDF8',          // Wave highlight cyan
  cyanSoft: '#E0F2FE',      // Very light aqua tint
  ice: '#F0F7FF',           // Soft ice-blue card tint
  mist: '#F8FAFC',          // Zebra / light surface neutral
  white: '#FFFFFF',
  border: '#D6E4F0',        // Cool ocean-tinted border
  borderStrong: '#B6CEE5',

  // Typography
  ink: '#0F172A',           // Primary readable text
  inkSecondary: '#334155',  // Body / notes text
  muted: '#64748B',         // Captions / secondary labels
  subtle: '#94A3B8',

  // Semantic status badges (harmonized with LAFI ocean palette)
  success: '#047857',
  successBg: '#ECFDF5',
  successBorder: '#A7F3D0',

  warning: '#B45309',
  warningBg: '#FFFBEB',
  warningBorder: '#FDE68A',

  danger: '#BE123C',
  dangerBg: '#FFF1F2',
  dangerBorder: '#FECDD3',

  info: '#0369A1',
  infoBg: '#F0F9FF',
  infoBorder: '#BAE6FD',

  purple: '#6D28D9',
  purpleBg: '#F5F3FF',
  purpleBorder: '#DDD6FE',
};

// Excel ARGB equivalents (without '#')
const EXCEL_COLORS = {
  navy: 'FF0F2454',
  navyDark: 'FF091738',
  ocean: 'FF1C92E6',
  oceanDark: 'FF0D6EBD',
  cyanSoft: 'FFE0F2FE',
  ice: 'FFF0F7FF',
  mist: 'FFF8FAFC',
  white: 'FFFFFFFF',
  border: 'FFD6E4F0',
  ink: 'FF0F172A',
  muted: 'FF64748B',
  success: 'FF047857',
  successBg: 'FFECFDF5',
  warning: 'FFB45309',
  warningBg: 'FFFFFBEB',
  danger: 'FFBE123C',
  dangerBg: 'FFFFF1F2',
  info: 'FF0369A1',
  infoBg: 'FFF0F9FF',
};

// ==================== A4 PAGE LAYOUT CONSTANTS ====================
const LAYOUT = {
  pageWidth: 595.28,
  pageHeight: 841.89,
  marginX: 34,
  headerHeight: 82,
  contentTop: 98,
  footerHeight: 34,
  get contentWidth() {
    return this.pageWidth - this.marginX * 2;
  },
  get contentBottom() {
    return this.pageHeight - this.footerHeight - 16;
  },
};

// ==================== ASSET LOADERS (CACHED) ====================
let cachedLogoBuffer = null;

function resolveLogoPath() {
  const candidates = [
    path.join(__dirname, '../../public/assets/logo.png'),
    path.join(__dirname, '../../public/frontend/browser/assets/icon/logo.png'),
    path.join(__dirname, '../../../frontend/public/assets/icon/logo.png'),
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  return null;
}

async function getLogoBuffer(size = 240) {
  if (cachedLogoBuffer) return cachedLogoBuffer;
  const logoPath = resolveLogoPath();
  if (!logoPath) return null;

  try {
    cachedLogoBuffer = await sharp(logoPath)
      .resize({ width: size, height: size, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png({ compressionLevel: 9 })
      .toBuffer();
    return cachedLogoBuffer;
  } catch (err) {
    console.warn('⚠️ Gagal memproses logo LAFI:', err.message);
    try {
      cachedLogoBuffer = fs.readFileSync(logoPath);
      return cachedLogoBuffer;
    } catch (_) {
      return null;
    }
  }
}

/**
 * Safely load and square-crop a coach or student profile photo into a PDFKit-safe JPEG buffer.
 */
async function loadPhotoBuffer(photoField, subDir = 'coaches', size = 140) {
  if (!photoField || typeof photoField !== 'string') return null;
  if (/^https?:\/\//i.test(photoField)) return null;

  const cleaned = photoField.replace(/^\/+/, '');
  const uploadsRoot = path.join(__dirname, '../../uploads');
  const candidates = [
    path.join(__dirname, '../..', cleaned),
    path.join(uploadsRoot, cleaned.replace(/^uploads[\\/]/i, '')),
    path.join(uploadsRoot, subDir, path.basename(cleaned)),
  ];

  const found = candidates.find((p) => {
    try {
      return fs.existsSync(p) && fs.statSync(p).isFile();
    } catch (_) {
      return false;
    }
  });

  if (!found) return null;

  try {
    return await sharp(found, { failOn: 'none' })
      .rotate()
      .resize(size, size, { fit: 'cover', position: 'centre' })
      .jpeg({ quality: 88 })
      .toBuffer();
  } catch (err) {
    console.warn(`⚠️ Gagal memuat foto (${found}):`, err.message);
    return null;
  }
}

// ==================== TEXT & DATE FORMATTERS ====================

/**
 * Strip non-WinAnsi characters (like emojis) so PDFKit Helvetica never renders garbled bytes.
 */
function sanitizePdfText(value, fallback = '-') {
  if (value === null || value === undefined) return fallback;
  const str = String(value)
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    // Replace common typographic quotes/dashes/bullets with clean WinAnsi equivalents
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2022/g, '-')
    // Keep printable ASCII, newlines, tabs, and Latin-1 supplement (WinAnsi safe)
    .replace(/[^\x09\x0A\x20-\x7E\xA0-\xFF]/g, '')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();

  return str.length > 0 ? str : fallback;
}

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const MONTHS_LONG = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];
const DAYS_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

function toValidDate(val) {
  if (!val || val === 'Semua') return null;
  const d = val instanceof Date ? val : new Date(val);
  return isNaN(d.getTime()) ? null : d;
}

function parseDateRangeBounds(startDate, endDate) {
  const result = {};
  if (startDate && startDate !== 'Semua') {
    const s = new Date(startDate);
    if (!isNaN(s.getTime())) {
      if (typeof startDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(startDate.trim())) {
        s.setHours(0, 0, 0, 0);
      }
      result.$gte = s;
    }
  }
  if (endDate && endDate !== 'Semua') {
    const e = new Date(endDate);
    if (!isNaN(e.getTime())) {
      if (typeof endDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(endDate.trim())) {
        e.setHours(23, 59, 59, 999);
      }
      result.$lte = e;
    }
  }
  return Object.keys(result).length > 0 ? result : null;
}

function formatDateShort(val) {
  const d = toValidDate(val);
  if (!d) return '-';
  const day = String(d.getDate()).padStart(2, '0');
  return `${day} ${MONTHS_SHORT[d.getMonth()]} ${d.getFullYear()}`;
}

function formatDateWithDay(val) {
  const d = toValidDate(val);
  if (!d) return '-';
  return `${DAYS_ID[d.getDay()]}, ${d.getDate()} ${MONTHS_SHORT[d.getMonth()]} ${d.getFullYear()}`;
}

function formatPeriodLabel(startDate, endDate) {
  const s = toValidDate(startDate);
  const e = toValidDate(endDate);
  if (s && e) return `${formatDateShort(s)} - ${formatDateShort(e)}`;
  if (s) return `Mulai ${formatDateShort(s)}`;
  if (e) return `Sampai ${formatDateShort(e)}`;
  return 'Semua Periode';
}

function formatPrintTimestamp(date = new Date()) {
  const d = toValidDate(date) || new Date();
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${DAYS_ID[d.getDay()]}, ${d.getDate()} ${MONTHS_LONG[d.getMonth()]} ${d.getFullYear()} pukul ${hh}.${mm} WIB`;
}

function formatRupiah(amount) {
  const num = Number(amount) || 0;
  return `Rp ${Math.round(num).toLocaleString('id-ID')}`;
}

function getInitials(name) {
  const clean = sanitizePdfText(name, 'L').replace(/[^A-Za-z ]/g, '').trim();
  if (!clean) return 'LA';
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function resolveShortName(shortName, fullName) {
  if (shortName && String(shortName).trim()) return String(shortName).trim();
  if (fullName && String(fullName).trim()) return String(fullName).trim().split(/\s+/)[0];
  return '-';
}

function normalizeScheduleTypeLabel(scheduleType) {
  const raw = String(scheduleType || '').trim();
  const lower = raw.toLowerCase();
  if (lower === 'private') return 'Private';
  if (lower === 'semiprivate' || lower === 'semi-private' || lower === 'semi private') return 'Semi Private';
  if (lower === 'group' || lower === 'grup') return 'Grup';
  return raw || 'Private';
}

// ==================== PDF BRANDED CHROME HELPERS ====================

/**
 * Draw subtle aquatic watermark rings in page background (echoing LAFI wave identity).
 */
function drawPageBackgroundAccents(doc) {
  doc.save();
  // Top-right faint water ring
  doc.strokeColor('#EDF5FC').lineWidth(14);
  doc.circle(LAYOUT.pageWidth + 10, 145, 58).stroke();
  // Bottom-right faint water ring
  doc.strokeColor('#EDF5FC').lineWidth(16);
  doc.circle(LAYOUT.pageWidth - 15, LAYOUT.pageHeight - 88, 52).stroke();
  doc.restore();
}

/**
 * Draw LAFI Swimming Academy branded top banner on the current page.
 */
function drawBrandedHeader(doc, { logoBuffer, reportTitle, periodText, printedText }) {
  const bannerH = LAYOUT.headerHeight;
  const bannerW = LAYOUT.pageWidth - 26;

  doc.save();

  // Main Deep Navy rounded-bottom-right banner
  doc.moveTo(0, 0)
    .lineTo(bannerW, 0)
    .lineTo(bannerW, bannerH - 18)
    .quadraticCurveTo(bannerW, bannerH, bannerW - 18, bannerH)
    .lineTo(0, bannerH)
    .closePath()
    .fill(BRAND.navy);

  // Left vibrant Ocean Blue vertical accent tab (matches "LAFI" lettering)
  doc.moveTo(0, 0)
    .lineTo(14, 0)
    .lineTo(14, bannerH - 8)
    .quadraticCurveTo(14, bannerH, 6, bannerH)
    .lineTo(0, bannerH)
    .closePath()
    .fill(BRAND.ocean);

  // Thin bottom Aqua Cyan wave accent line
  doc.rect(14, bannerH - 3, bannerW - 32, 3).fill(BRAND.cyan);

  // LAFI Orca Logo on white circular/soft glow backing or crisp directly over navy
  const logoX = 28;
  const logoY = 9;
  const logoSize = 62;
  if (logoBuffer) {
    try {
      doc.image(logoBuffer, logoX, logoY, { fit: [logoSize, logoSize], align: 'center', valign: 'center' });
    } catch (err) {
      console.warn('⚠️ Gagal render logo di PDF:', err.message);
    }
  }

  // Brand Title: LAFI SWIMMING ACADEMY
  const titleX = logoBuffer ? 98 : 28;
  doc.fillColor(BRAND.white).font('Helvetica-Bold').fontSize(15)
    .text('LAFI', titleX, 15, { lineBreak: false });
  doc.fillColor(BRAND.cyan).font('Helvetica-Bold').fontSize(11)
    .text('SWIMMING', titleX, 33, { lineBreak: false });
  doc.fillColor(BRAND.white).font('Helvetica-Bold').fontSize(11)
    .text('ACADEMY', titleX, 47, { lineBreak: false });
  doc.fillColor('#93C5FD').font('Helvetica').fontSize(7)
    .text('Surabaya • Official Report', titleX, 63, { lineBreak: false });

  // Vertical Aqua Divider
  const divX = 222;
  doc.roundedRect(divX, 16, 2.5, 50, 1.2).fill(BRAND.cyan);

  // Right Metadata Block with crisp vector icon badges
  const metaX = divX + 14;
  const metaTextX = metaX + 15;
  const metaW = bannerW - metaTextX - 16;

  const drawMetaDot = (yPos, color) => {
    doc.roundedRect(metaX, yPos + 1.5, 8, 8, 2).fill(color);
  };

  // Row 1: Report Title
  drawMetaDot(17, BRAND.ocean);
  doc.fillColor(BRAND.white).font('Helvetica-Bold').fontSize(10.5)
    .text(sanitizePdfText(reportTitle, 'Laporan'), metaTextX, 16, { width: metaW, ellipsis: true, lineBreak: false });

  // Row 2: Period
  drawMetaDot(36, BRAND.cyan);
  doc.fillColor('#E0F2FE').font('Helvetica').fontSize(8.5)
    .text(`Periode: ${sanitizePdfText(periodText)}`, metaTextX, 36, { width: metaW, ellipsis: true, lineBreak: false });

  // Row 3: Printed timestamp
  drawMetaDot(54, '#60A5FA');
  doc.fillColor('#BFDBFE').font('Helvetica').fontSize(8)
    .text(`Dicetak: ${sanitizePdfText(printedText)}`, metaTextX, 54, { width: metaW, ellipsis: true, lineBreak: false });

  doc.restore();
}

/**
 * Draw LAFI Swimming Academy branded footer across all buffered pages.
 * `pageTags` holds a section label per page (e.g., 'ABSENSI PELATIH', 'ACHBAR RAYA RAMADHAN').
 */
function drawBrandedFooters(doc, pageTags = []) {
  const range = doc.bufferedPageRange();
  const totalPages = range.count;

  // Count page index within each section tag (e.g., ACHBAR RAYA RAMADHAN - 01, 02)
  const tagCounters = {};

  for (let i = 0; i < totalPages; i++) {
    doc.switchToPage(i);
    const tag = sanitizePdfText(pageTags[i] || 'LAFI REPORT', 'LAFI REPORT').toUpperCase();
    tagCounters[tag] = (tagCounters[tag] || 0) + 1;
    const tagSeq = String(tagCounters[tag]).padStart(2, '0');

    const footerY = LAYOUT.pageHeight - LAYOUT.footerHeight;
    const leftOffset = 26;

    doc.save();

    // Rounded-top-left Deep Navy Footer Bar (mirroring the top banner!)
    doc.moveTo(leftOffset + 16, footerY)
      .lineTo(LAYOUT.pageWidth, footerY)
      .lineTo(LAYOUT.pageWidth, LAYOUT.pageHeight)
      .lineTo(leftOffset, LAYOUT.pageHeight)
      .lineTo(leftOffset, footerY + 16)
      .quadraticCurveTo(leftOffset, footerY, leftOffset + 16, footerY)
      .closePath()
      .fill(BRAND.navy);

    // Top thin Ocean Blue accent line on footer
    doc.rect(leftOffset + 14, footerY, LAYOUT.pageWidth - leftOffset - 14, 2.5).fill(BRAND.ocean);

    // Left text: Academy copyright + global page indicator
    doc.fillColor('#CBD5E1').font('Helvetica').fontSize(7.5)
      .text(
        `LAFI Swimming Academy  |  Halaman ${i + 1} dari ${totalPages}`,
        leftOffset + 18,
        footerY + 12,
        { width: 240, align: 'left', lineBreak: false }
      );

    // Right text: Section tag + sequence (e.g., ABSENSI PELATIH - 01)
    doc.fillColor(BRAND.white).font('Helvetica-Bold').fontSize(9.5)
      .text(
        `${tag} - ${tagSeq}`,
        LAYOUT.pageWidth - 290,
        footerY + 10.5,
        { width: 266, align: 'right', lineBreak: false }
      );

    doc.restore();
  }
}

/**
 * Draw a decorative section title with LAFI navy/ocean accent bars on both sides (like ABSENSI PELATIH).
 */
function drawCenteredSectionBanner(doc, text, y) {
  const clean = sanitizePdfText(text).toUpperCase();
  doc.save();
  doc.font('Helvetica-Bold').fontSize(17);
  const textW = Math.min(doc.widthOfString(clean) + 28, LAYOUT.contentWidth - 80);
  const barW = Math.max(24, (LAYOUT.pageWidth - textW) / 2 - 12);

  // Left navy pill bar
  doc.roundedRect(-10, y + 5, barW + 10, 11, 5.5).fill(BRAND.navy);
  // Right navy pill bar
  doc.roundedRect(LAYOUT.pageWidth - barW, y + 5, barW + 10, 11, 5.5).fill(BRAND.navy);

  // Center Ocean Blue bold title
  doc.fillColor(BRAND.oceanDark).font('Helvetica-Bold').fontSize(17)
    .text(clean, 0, y, { width: LAYOUT.pageWidth, align: 'center', lineBreak: false });

  doc.restore();
  return y + 30;
}

/**
 * Draw a colored pill badge (status / attendance).
 */
function drawStatusPill(doc, label, x, y, width, height, style) {
  doc.save();
  doc.roundedRect(x, y, width, height, height / 2)
    .fillAndStroke(style.bg, style.border);
  doc.fillColor(style.fg).font('Helvetica-Bold').fontSize(7)
    .text(sanitizePdfText(label), x + 2, y + (height - 7.5) / 2, {
      width: width - 4,
      align: 'center',
      lineBreak: false,
      ellipsis: true,
    });
  doc.restore();
}

function getAttendanceStyle(attendance) {
  const val = String(attendance || '').toLowerCase().trim();
  if (val === 'hadir') return { fg: BRAND.success, bg: BRAND.successBg, border: BRAND.successBorder, label: 'Hadir' };
  if (val === 'izin') return { fg: BRAND.warning, bg: BRAND.warningBg, border: BRAND.warningBorder, label: 'Izin' };
  if (val === 'sakit') return { fg: BRAND.info, bg: BRAND.infoBg, border: BRAND.infoBorder, label: 'Sakit' };
  if (val === 'tidak hadir') return { fg: BRAND.danger, bg: BRAND.dangerBg, border: BRAND.dangerBorder, label: 'Tidak Hadir' };
  return { fg: BRAND.muted, bg: BRAND.mist, border: BRAND.border, label: sanitizePdfText(attendance, '-') };
}

function getScheduleStatusStyle(status) {
  const val = String(status || '').toLowerCase().trim();
  if (val === 'completed' || val === 'selesai') {
    return { fg: BRAND.success, bg: BRAND.successBg, border: BRAND.successBorder, label: 'Selesai' };
  }
  if (val === 'rescheduled' || val === 'bensin') {
    return { fg: BRAND.warning, bg: BRAND.warningBg, border: BRAND.warningBorder, label: 'Bensin' };
  }
  if (val === 'cancelled' || val === 'batal') {
    return { fg: BRAND.danger, bg: BRAND.dangerBg, border: BRAND.dangerBorder, label: 'Batal' };
  }
  if (val === 'scheduled' || val === 'upcoming' || val === 'terjadwal') {
    return { fg: BRAND.info, bg: BRAND.infoBg, border: BRAND.infoBorder, label: 'Terjadwal' };
  }
  return { fg: BRAND.muted, bg: BRAND.mist, border: BRAND.border, label: sanitizePdfText(status, '-') };
}

function getPaymentStatusStyle(status) {
  const val = String(status || '').toLowerCase().trim();
  if (val === 'paid' || val === 'lunas' || val === 'completed') {
    return { fg: BRAND.success, bg: BRAND.successBg, border: BRAND.successBorder, label: 'Lunas' };
  }
  if (val === 'pending' || val === 'cicilan' || val === 'partial') {
    return { fg: BRAND.warning, bg: BRAND.warningBg, border: BRAND.warningBorder, label: val === 'cicilan' ? 'Cicilan' : 'Pending' };
  }
  if (val === 'failed' || val === 'cancelled' || val === 'belum bayar') {
    return { fg: BRAND.danger, bg: BRAND.dangerBg, border: BRAND.dangerBorder, label: 'Belum Bayar' };
  }
  return { fg: BRAND.info, bg: BRAND.infoBg, border: BRAND.infoBorder, label: sanitizePdfText(status, 'Lunas') };
}

/**
 * Draw a circular/rounded-square avatar with photo buffer or branded initials fallback.
 */
function drawAvatar(doc, { x, y, size, photoBuffer, name }) {
  doc.save();
  if (photoBuffer) {
    try {
      doc.roundedRect(x, y, size, size, 10).clip();
      doc.image(photoBuffer, x, y, { width: size, height: size, cover: [size, size] });
      doc.restore();
      doc.save();
      doc.roundedRect(x, y, size, size, 10).lineWidth(2).strokeColor(BRAND.ocean).stroke();
      doc.restore();
      return;
    } catch (_) {
      doc.restore();
      doc.save();
    }
  }

  // Fallback: Sleek Navy card with Ocean Blue border & crisp initials
  doc.roundedRect(x, y, size, size, 10).fillAndStroke(BRAND.navy, BRAND.ocean);
  // Subtle bottom wave stripe
  doc.roundedRect(x + 4, y + size - 11, size - 8, 5, 2.5).fill(BRAND.cyan);

  const initials = getInitials(name);
  doc.fillColor(BRAND.white).font('Helvetica-Bold').fontSize(Math.round(size * 0.34))
    .text(initials, x, y + size * 0.27, { width: size, align: 'center', lineBreak: false });
  doc.restore();
}

/**
 * Draw a crisp KPI summary card.
 */
function drawKpiCard(doc, { x, y, width, height, label, value, sublabel, accentColor = BRAND.ocean, bg = BRAND.white }) {
  doc.save();
  doc.roundedRect(x, y, width, height, 7).fillAndStroke(bg, BRAND.border);
  // Top accent bar
  doc.roundedRect(x + 1, y + 1, width - 2, 4, 2).fill(accentColor);

  doc.fillColor(BRAND.muted).font('Helvetica-Bold').fontSize(7)
    .text(sanitizePdfText(label).toUpperCase(), x + 8, y + 10, { width: width - 16, ellipsis: true, lineBreak: false });

  doc.fillColor(BRAND.navy).font('Helvetica-Bold').fontSize(15)
    .text(sanitizePdfText(String(value)), x + 8, y + 21, { width: width - 16, ellipsis: true, lineBreak: false });

  if (sublabel) {
    doc.fillColor(BRAND.muted).font('Helvetica').fontSize(6.8)
      .text(sanitizePdfText(sublabel), x + 8, y + 39, { width: width - 16, ellipsis: true, lineBreak: false });
  }
  doc.restore();
}

module.exports = {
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
  getInitials,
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
};
