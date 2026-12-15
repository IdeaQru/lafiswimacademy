// backend/src/models/ClassProgram.js

const mongoose = require('mongoose');

const classCategorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Nama kategori wajib diisi'],
    trim: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  description: {
    type: String,
    default: '',
    trim: true
  },
  ageRange: {
    type: String,
    default: '',
    trim: true
  },
  duration: {
    type: String,
    default: '60 menit',
    trim: true
  },
  benefits: {
    type: [String],
    default: []
  }
}, { _id: true });

const classProgramSchema = new mongoose.Schema({
  code: {
    type: String,
    required: [true, 'Code kelas wajib diisi'],
    unique: true,
    trim: true,
    index: true
  },
  name: {
    type: String,
    required: [true, 'Nama kelas wajib diisi'],
    trim: true
  },
  icon: {
    type: String,
    default: '🏊',
    trim: true
  },
  categoryLabel: {
    type: String,
    default: '',
    trim: true
  },
  participants: {
    type: String,
    default: '',
    trim: true
  },
  duration: {
    type: String,
    default: '60 menit',
    trim: true
  },
  description: {
    type: String,
    default: '',
    trim: true
  },
  highlightSubtext: {
    type: String,
    default: '📞 Hubungi untuk harga spesial',
    trim: true
  },
  badge: {
    type: String,
    default: '',
    trim: true
  },
  featured: {
    type: Boolean,
    default: false
  },
  comingSoon: {
    type: Boolean,
    default: false
  },
  scheduleMode: {
    type: String,
    enum: ['private', 'semiPrivate', 'group'],
    default: 'private'
  },
  displayOrder: {
    type: Number,
    default: 0,
    index: true
  },
  isActive: {
    type: Boolean,
    default: true,
    index: true
  },
  showOnHome: {
    type: Boolean,
    default: true
  },
  showOnRegistration: {
    type: Boolean,
    default: true
  },
  categories: {
    type: [classCategorySchema],
    default: []
  }
}, {
  timestamps: true
});

classProgramSchema.index({ displayOrder: 1, createdAt: 1 });

const DEFAULT_CLASSES = [
  {
    code: 'baby',
    name: 'Baby Swimming',
    icon: '👶',
    categoryLabel: 'Bayi & Balita',
    participants: 'Bayi 6 bulan - 3 tahun',
    duration: '60 menit',
    description: 'Program renang khusus bayi dengan pendampingan orang tua untuk bonding dan adaptasi air yang aman.',
    highlightSubtext: '📞 Hubungi untuk harga spesial',
    badge: '🏊 Segera Hadir',
    featured: false,
    comingSoon: true,
    scheduleMode: 'private',
    displayOrder: 1,
    isActive: true,
    showOnHome: true,
    showOnRegistration: false,
    categories: [
      {
        name: 'Aquatike',
        isActive: true,
        description: 'Program adaptasi air untuk bayi dengan gerakan-gerakan dasar untuk mengenal air.',
        ageRange: '6 bulan - 12 bulan',
        duration: '60 menit',
        benefits: ['Adaptasi terhadap air', 'Melatih kepercayaan diri', 'Bonding dengan orang tua', 'Stimulasi motorik']
      },
      {
        name: 'Mother & Baby',
        isActive: true,
        description: 'Program pembelajaran renang dengan pendampingan ibu/pengasuh untuk membangun ikatan.',
        ageRange: '1 - 3 tahun',
        duration: '60 menit',
        benefits: ['Pembelajaran bersama orang tua', 'Meningkatkan kepercayaan diri', 'Keselamatan air', 'Keterampilan dasar']
      },
      {
        name: 'Water Familiarization',
        isActive: true,
        description: 'Pengenalan air secara bertahap dengan metode yang menyenangkan dan aman untuk balita.',
        ageRange: '2 - 3 tahun',
        duration: '60 menit',
        benefits: ['Keselamatan air', 'Teknik dasar renang', 'Kepercayaan diri', 'Sosialisasi dengan anak lain']
      }
    ]
  },
  {
    code: 'private',
    name: 'Private Training',
    icon: '🧑',
    categoryLabel: '1 Siswa (1-on-1)',
    participants: '1 Siswa',
    duration: '60 menit',
    description: 'Program pelatihan pribadi dengan pendekatan pembelajaran yang disesuaikan dengan kebutuhan individual siswa. Durasi 60 menit dengan perhatian penuh dari instruktur.',
    highlightSubtext: '📞 Hubungi untuk harga spesial',
    badge: '',
    featured: false,
    comingSoon: false,
    scheduleMode: 'private',
    displayOrder: 2,
    isActive: true,
    showOnHome: true,
    showOnRegistration: true,
    categories: [
      {
        name: 'Aquatike',
        isActive: true,
        description: 'Program khusus untuk anak usia dini dengan perhatian penuh dari pelatih.',
        ageRange: '2-4 tahun',
        duration: '60 menit',
        benefits: [
          'Perhatian Penuh dari Pelatih',
          'Pemahaman yang lebih cepat',
          'Keamanan dan kenyamanan yang lebih baik',
          'Fleksibilitas waktu dan penyesuaian materi'
        ]
      },
      {
        name: 'Preschool',
        isActive: true,
        description: 'Program untuk anak usia pra-sekolah dengan fokus pembelajaran individual.',
        ageRange: '4-6 Tahun',
        duration: '60 menit',
        benefits: [
          'Perhatian Penuh dari Pelatih',
          'Pemahaman yang lebih cepat',
          'Keamanan dan kenyamanan yang lebih baik',
          'Fleksibilitas waktu dan penyesuaian materi'
        ]
      },
      {
        name: 'Beginner',
        isActive: true,
        description: 'Program dasar renang dengan fokus pada teknik fundamental dan keselamatan air.',
        ageRange: '6-15 Tahun',
        duration: '60 menit',
        benefits: [
          'Perhatian Penuh dari Pelatih',
          'Pemahaman yang lebih cepat',
          'Keamanan dan kenyamanan yang lebih baik',
          'Fleksibilitas waktu dan penyesuaian materi'
        ]
      },
      {
        name: 'Teen & Adult',
        isActive: true,
        description: 'Program renang khusus untuk remaja dan dewasa dengan fokus pada teknik dan stamina.',
        ageRange: '15-50 Tahun',
        duration: '60 menit',
        benefits: [
          'Perhatian Penuh dari Pelatih',
          'Pemahaman yang lebih cepat',
          'Keamanan dan kenyamanan yang lebih baik',
          'Fleksibilitas waktu dan penyesuaian materi'
        ]
      },
      {
        name: 'Therapy',
        isActive: true,
        description: 'Program terapi air untuk rehabilitasi dan kebutuhan khusus dengan pendampingan intensif.',
        ageRange: '6-12 Tahun',
        duration: '60 menit',
        benefits: [
          'Perhatian Penuh dari Pelatih',
          'Peningkatan Keterampilan Motorik',
          'Peningkatan Kemampuan Sosial dan Emosional',
          'Terapi yang Dapat Disesuaikan'
        ]
      }
    ]
  },
  {
    code: 'semiPrivate',
    name: 'Semi Private Training',
    icon: '👥',
    categoryLabel: '2-3 Siswa',
    participants: '2-3 Siswa',
    duration: '60 menit',
    description: 'Program kelompok kecil yang memberikan perhatian personal namun dengan suasana belajar yang lebih interaktif. Durasi 60 menit dengan fokus pada kolaborasi antar siswa.',
    highlightSubtext: '💰 Harga lebih terjangkau!',
    badge: '⭐ Paling Populer',
    featured: true,
    comingSoon: false,
    scheduleMode: 'semiPrivate',
    displayOrder: 3,
    isActive: true,
    showOnHome: true,
    showOnRegistration: true,
    categories: [
      {
        name: 'Aquatike',
        isActive: true,
        description: 'Program pembelajaran bersama untuk anak usia dini dengan suasana yang menyenangkan.',
        ageRange: '2-4 tahun',
        duration: '60 menit',
        benefits: [
          'Peningkatan Sosial dan Kerja Sama',
          'Stimulasi Kompetitif yang Sehat',
          'Belajar dalam Kelompok Kecil',
          'Harga Lebih Terjangkau'
        ]
      },
      {
        name: 'Preschool',
        isActive: true,
        description: 'Program pembelajaran renang bersama teman sebaya untuk anak usia pra-sekolah.',
        ageRange: '4-6 Tahun',
        duration: '60 menit',
        benefits: [
          'Peningkatan Sosial dan Kerja Sama',
          'Stimulasi Kompetitif yang Sehat',
          'Belajar dalam Kelompok Kecil',
          'Harga Lebih Terjangkau'
        ]
      },
      {
        name: 'Beginner',
        isActive: true,
        description: 'Kelas renang dasar untuk pemula dengan metode pembelajaran yang interaktif dan menyenangkan.',
        ageRange: '6-15 Tahun',
        duration: '60 menit',
        benefits: [
          'Interaksi sosial yang lebih intens',
          'Pembelajaran Bersama',
          'Harga Terjangkau',
          'Suasana Kompetitif'
        ]
      },
      {
        name: 'Teen & Adult',
        isActive: true,
        description: 'Program semi-private untuk remaja dan dewasa yang ingin belajar dengan teman.',
        ageRange: '15-50 Tahun',
        duration: '60 menit',
        benefits: [
          'Interaksi sosial yang lebih intens',
          'Pembelajaran Bersama',
          'Harga Terjangkau',
          'Suasana Kompetitif'
        ]
      }
    ]
  },
  {
    code: 'group',
    name: 'Group Class',
    icon: '👨‍👩‍👧‍👦',
    categoryLabel: '4-5 Siswa',
    participants: '4-5 Siswa',
    duration: '60 menit',
    description: 'Program kelompok yang efisien dengan fokus pada pembelajaran teknik dasar dan pembangunan kepercayaan diri. Durasi 60 menit dengan suasana kompetitif yang sehat.',
    highlightSubtext: '🎉 Belajar berkelompok!',
    badge: '💰 Paling Terjangkau',
    featured: false,
    comingSoon: false,
    scheduleMode: 'group',
    displayOrder: 4,
    isActive: true,
    showOnHome: true,
    showOnRegistration: true,
    categories: [
      {
        name: 'Beginner',
        isActive: true,
        description: 'Kelas grup untuk pemula dengan atmosphere yang fun dan support dari peer group.',
        ageRange: '6-15 Tahun',
        duration: '60 menit',
        benefits: [
          'Interaksi sosial',
          'Biaya Lebih Murah',
          'Belajar dalam berkelompok',
          'Suasana Kompetitif'
        ]
      },
      {
        name: 'Teen & Adult',
        isActive: true,
        description: 'Kelas grup untuk remaja dan dewasa dengan berbagai level dan fokus pada fitness.',
        ageRange: '15-50 Tahun',
        duration: '60 menit',
        benefits: [
          'Interaksi sosial',
          'Biaya Lebih Murah',
          'Belajar dalam berkelompok',
          'Suasana Kompetitif'
        ]
      }
    ]
  }
];

let __seedPromise = null;

classProgramSchema.statics.ensureDefaults = async function() {
  if (__seedPromise) return __seedPromise;
  __seedPromise = (async () => {
    const count = await this.countDocuments();
    if (count === 0) {
      await this.insertMany(DEFAULT_CLASSES);
      console.log('✅ Default ClassProgram seeded (4 classes)');
    }
  })().finally(() => {
    __seedPromise = null;
  });
  return __seedPromise;
};

module.exports = mongoose.model('ClassProgram', classProgramSchema);
