// backend/src/controllers/classProgramController.js

const ClassProgram = require('../models/ClassProgram');
const Student = require('../models/Student');

/**
 * Normalisasi code kelas agar rapi & konsisten
 */
function normalizeCode(rawCode, fallbackName = '') {
  const source = (rawCode || fallbackName || '').trim();
  if (!source) return '';
  return source
    .replace(/[^a-zA-Z0-9\s_-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .toLowerCase();
}

/**
 * GET /api/classes (Public)
 * Query: ?context=home|registration|all
 */
exports.getPublicClasses = async (req, res) => {
  try {
    await ClassProgram.ensureDefaults();

    const { context = 'all' } = req.query;
    const filter = { isActive: true };

    if (context === 'home') {
      filter.showOnHome = true;
    } else if (context === 'registration') {
      filter.showOnRegistration = true;
      filter.comingSoon = false;
    }

    const classes = await ClassProgram.find(filter)
      .sort({ displayOrder: 1, createdAt: 1 })
      .lean();

    // Filter sub-kategori yang aktif saja untuk konsumsi publik
    const sanitized = classes.map(cls => ({
      ...cls,
      categories: (cls.categories || []).filter(cat => cat.isActive !== false)
    }));

    res.status(200).json({
      success: true,
      count: sanitized.length,
      data: sanitized
    });
  } catch (error) {
    console.error('❌ Error getPublicClasses:', error);
    res.status(500).json({
      success: false,
      message: 'Gagal memuat konfigurasi kelas',
      error: error.message
    });
  }
};

/**
 * GET /api/classes/admin (Admin / Superadmin)
 * Ambil semua kelas termasuk yang OFF beserta jumlah siswa terdaftar per kelas
 */
exports.getAdminClasses = async (req, res) => {
  try {
    await ClassProgram.ensureDefaults();

    const classes = await ClassProgram.find({})
      .sort({ displayOrder: 1, createdAt: 1 })
      .lean();

    // Hitung jumlah siswa per programType agar admin tahu kelas mana yang dipakai
    const studentCounts = await Student.aggregate([
      { $group: { _id: '$programType', count: { $sum: 1 } } }
    ]);
    const countMap = new Map(studentCounts.map(s => [s._id, s.count]));

    const data = classes.map(cls => ({
      ...cls,
      studentCount: countMap.get(cls.code) || 0
    }));

    res.status(200).json({
      success: true,
      count: data.length,
      data
    });
  } catch (error) {
    console.error('❌ Error getAdminClasses:', error);
    res.status(500).json({
      success: false,
      message: 'Gagal memuat data kelas admin',
      error: error.message
    });
  }
};

/**
 * POST /api/classes (Admin / Superadmin)
 */
exports.createClass = async (req, res) => {
  try {
    const body = req.body || {};
    if (!body.name || !body.name.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Nama kelas wajib diisi'
      });
    }

    const code = body.code && body.code.trim()
      ? body.code.trim()
      : normalizeCode(body.name);

    if (!code) {
      return res.status(400).json({
        success: false,
        message: 'Code kelas tidak valid'
      });
    }

    const existing = await ClassProgram.findOne({ code });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: `Kelas dengan code "${code}" sudah ada`
      });
    }

    const maxOrderDoc = await ClassProgram.findOne().sort({ displayOrder: -1 }).lean();
    const nextOrder = (maxOrderDoc?.displayOrder ?? 0) + 1;

    const categories = Array.isArray(body.categories)
      ? body.categories
          .filter(c => c && c.name && c.name.trim())
          .map(c => ({
            name: c.name.trim(),
            isActive: c.isActive !== false,
            description: (c.description || '').trim(),
            ageRange: (c.ageRange || '').trim(),
            duration: (c.duration || body.duration || '60 menit').trim(),
            benefits: Array.isArray(c.benefits)
              ? c.benefits.map(b => String(b).trim()).filter(Boolean)
              : []
          }))
      : [];

    const created = await ClassProgram.create({
      code,
      name: body.name.trim(),
      icon: (body.icon || '🏊').trim(),
      categoryLabel: (body.categoryLabel || '').trim(),
      participants: (body.participants || '').trim(),
      duration: (body.duration || '60 menit').trim(),
      description: (body.description || '').trim(),
      highlightSubtext: (body.highlightSubtext || '📞 Hubungi untuk harga spesial').trim(),
      badge: (body.badge || '').trim(),
      featured: Boolean(body.featured),
      comingSoon: Boolean(body.comingSoon),
      scheduleMode: ['private', 'semiPrivate', 'group'].includes(body.scheduleMode)
        ? body.scheduleMode
        : 'private',
      displayOrder: typeof body.displayOrder === 'number' ? body.displayOrder : nextOrder,
      isActive: body.isActive !== false,
      showOnHome: body.showOnHome !== false,
      showOnRegistration: body.showOnRegistration !== false,
      categories
    });

    res.status(201).json({
      success: true,
      message: 'Kelas baru berhasil ditambahkan',
      data: created
    });
  } catch (error) {
    console.error('❌ Error createClass:', error);
    res.status(400).json({
      success: false,
      message: error.message || 'Gagal menambah kelas'
    });
  }
};

/**
 * PUT /api/classes/:id (Admin / Superadmin)
 */
exports.updateClass = async (req, res) => {
  try {
    const body = req.body || {};
    const existing = await ClassProgram.findById(req.params.id);

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Kelas tidak ditemukan'
      });
    }

    if (body.name !== undefined) existing.name = String(body.name).trim();
    if (body.icon !== undefined) existing.icon = String(body.icon).trim() || '🏊';
    if (body.categoryLabel !== undefined) existing.categoryLabel = String(body.categoryLabel).trim();
    if (body.participants !== undefined) existing.participants = String(body.participants).trim();
    if (body.duration !== undefined) existing.duration = String(body.duration).trim() || '60 menit';
    if (body.description !== undefined) existing.description = String(body.description).trim();
    if (body.highlightSubtext !== undefined) existing.highlightSubtext = String(body.highlightSubtext).trim();
    if (body.badge !== undefined) existing.badge = String(body.badge).trim();
    if (body.featured !== undefined) existing.featured = Boolean(body.featured);
    if (body.comingSoon !== undefined) existing.comingSoon = Boolean(body.comingSoon);
    if (body.scheduleMode && ['private', 'semiPrivate', 'group'].includes(body.scheduleMode)) {
      existing.scheduleMode = body.scheduleMode;
    }
    if (typeof body.displayOrder === 'number') existing.displayOrder = body.displayOrder;
    if (body.isActive !== undefined) existing.isActive = Boolean(body.isActive);
    if (body.showOnHome !== undefined) existing.showOnHome = Boolean(body.showOnHome);
    if (body.showOnRegistration !== undefined) existing.showOnRegistration = Boolean(body.showOnRegistration);

    if (Array.isArray(body.categories)) {
      existing.categories = body.categories
        .filter(c => c && c.name && String(c.name).trim())
        .map(c => ({
          ...(c._id ? { _id: c._id } : {}),
          name: String(c.name).trim(),
          isActive: c.isActive !== false,
          description: String(c.description || '').trim(),
          ageRange: String(c.ageRange || '').trim(),
          duration: String(c.duration || existing.duration || '60 menit').trim(),
          benefits: Array.isArray(c.benefits)
            ? c.benefits.map(b => String(b).trim()).filter(Boolean)
            : []
        }));
    }

    await existing.save();

    res.status(200).json({
      success: true,
      message: 'Konfigurasi kelas berhasil diperbarui',
      data: existing
    });
  } catch (error) {
    console.error('❌ Error updateClass:', error);
    res.status(400).json({
      success: false,
      message: error.message || 'Gagal mengupdate kelas'
    });
  }
};

/**
 * PATCH /api/classes/:id/toggle (Admin / Superadmin)
 * Body: { field: 'isActive' | 'showOnHome' | 'showOnRegistration' | 'comingSoon' | 'featured', value?: boolean }
 */
exports.toggleClassField = async (req, res) => {
  try {
    const allowedFields = ['isActive', 'showOnHome', 'showOnRegistration', 'comingSoon', 'featured'];
    const { field, value } = req.body || {};

    if (!allowedFields.includes(field)) {
      return res.status(400).json({
        success: false,
        message: `Field tidak valid. Gunakan salah satu: ${allowedFields.join(', ')}`
      });
    }

    const cls = await ClassProgram.findById(req.params.id);
    if (!cls) {
      return res.status(404).json({
        success: false,
        message: 'Kelas tidak ditemukan'
      });
    }

    cls[field] = typeof value === 'boolean' ? value : !cls[field];
    await cls.save();

    res.status(200).json({
      success: true,
      message: `Pengaturan "${field}" kelas ${cls.name} berhasil diubah`,
      data: cls
    });
  } catch (error) {
    console.error('❌ Error toggleClassField:', error);
    res.status(400).json({
      success: false,
      message: error.message || 'Gagal mengubah status kelas'
    });
  }
};

/**
 * PATCH /api/classes/:id/categories/:categoryId/toggle (Admin / Superadmin)
 */
exports.toggleCategory = async (req, res) => {
  try {
    const { id, categoryId } = req.params;
    const { isActive } = req.body || {};

    const cls = await ClassProgram.findById(id);
    if (!cls) {
      return res.status(404).json({
        success: false,
        message: 'Kelas tidak ditemukan'
      });
    }

    const category = cls.categories.id(categoryId);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Sub-kategori tidak ditemukan'
      });
    }

    category.isActive = typeof isActive === 'boolean' ? isActive : !category.isActive;
    await cls.save();

    res.status(200).json({
      success: true,
      message: `Sub-kategori "${category.name}" berhasil di-${category.isActive ? 'aktifkan' : 'nonaktifkan'}`,
      data: cls
    });
  } catch (error) {
    console.error('❌ Error toggleCategory:', error);
    res.status(400).json({
      success: false,
      message: error.message || 'Gagal mengubah status sub-kategori'
    });
  }
};

/**
 * DELETE /api/classes/:id (Admin / Superadmin)
 */
exports.deleteClass = async (req, res) => {
  try {
    const cls = await ClassProgram.findById(req.params.id);
    if (!cls) {
      return res.status(404).json({
        success: false,
        message: 'Kelas tidak ditemukan'
      });
    }

    const usedByStudents = await Student.countDocuments({ programType: cls.code });
    if (usedByStudents > 0) {
      return res.status(400).json({
        success: false,
        message: `Kelas "${cls.name}" tidak dapat dihapus karena masih digunakan oleh ${usedByStudents} siswa. Nonaktifkan (OFF) saja agar data siswa lama tetap aman.`
      });
    }

    await ClassProgram.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: `Kelas "${cls.name}" berhasil dihapus`
    });
  } catch (error) {
    console.error('❌ Error deleteClass:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Gagal menghapus kelas'
    });
  }
};
