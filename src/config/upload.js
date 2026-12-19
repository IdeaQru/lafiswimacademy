const multer = require('multer');
const path = require('path');
const fs = require('fs');
const sharp = require('sharp');

// Windows: cache libvips menahan file handle sehingga fs.unlink di controller bisa gagal
sharp.cache(false);

// Define upload directories
const studentUploadDir = path.join(__dirname, '../../uploads/students');
const coachUploadDir = path.join(__dirname, '../../uploads/coaches');
const newsUploadDir = path.join(__dirname, '../../uploads/news');

// Ensure upload directories exist
const ensureDirectoryExists = (dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log('✅ Upload directory created:', dir);
  }
};

// Create directories
ensureDirectoryExists(studentUploadDir);
ensureDirectoryExists(coachUploadDir);
ensureDirectoryExists(newsUploadDir);

// Storage configuration for students
const studentStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, studentUploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, `student-${uniqueSuffix}${ext}`);
  }
});

// Storage configuration for coaches
const coachStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, coachUploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, `coach-${uniqueSuffix}${ext}`);
  }
});

// Storage configuration for news
const newsStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, newsUploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, `news-${uniqueSuffix}${ext}`);
  }
});

// File filter - only images
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|webp/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error('Only image files are allowed (jpeg, jpg, png, gif, webp)'));
  }
};

// Multer configuration for students
const uploadStudent = multer({
  storage: studentStorage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB
  },
  fileFilter: fileFilter
});

// Multer configuration for coaches
const uploadCoach = multer({
  storage: coachStorage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB
  },
  fileFilter: fileFilter
});

// Multer configuration for news
const uploadNews = multer({
  storage: newsStorage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB
  },
  fileFilter: fileFilter
});

// ==================== IMAGE COMPRESSION ====================
// Setelah multer menyimpan file, gambar diperkecil & dikompres di tempat (nama file
// dan ekstensi TIDAK berubah, jadi controller tidak perlu diubah).
// Jika kompresi gagal / hasilnya lebih besar, file asli dipakai -> upload tidak pernah gagal karenanya.
const COMPRESS_PRESETS = {
  student: { maxSize: 800, quality: 78 },   // foto profil
  coach: { maxSize: 800, quality: 78 },     // foto profil
  news: { maxSize: 1600, quality: 80 }      // cover berita (tampil lebih besar)
};

const compressFile = async (file, { maxSize, quality }) => {
  const ext = path.extname(file.path).toLowerCase();
  if (ext === '.gif') return; // GIF bisa animasi, jangan diubah

  const input = await fs.promises.readFile(file.path);
  const before = input.length;

  let pipeline = sharp(input, { failOn: 'none' })
    .rotate() // terapkan orientasi EXIF lalu buang metadata (lebih ringan & privasi lokasi foto)
    .resize({ width: maxSize, height: maxSize, fit: 'inside', withoutEnlargement: true });

  if (ext === '.png') pipeline = pipeline.png({ compressionLevel: 9, palette: true, quality });
  else if (ext === '.webp') pipeline = pipeline.webp({ quality });
  else pipeline = pipeline.jpeg({ quality, mozjpeg: true });

  const buffer = await pipeline.toBuffer();

  if (buffer.length < before) {
    await fs.promises.writeFile(file.path, buffer);
    file.size = buffer.length;
    console.log(`🗜️ Image compressed: ${file.filename} ${(before / 1024).toFixed(0)}KB -> ${(buffer.length / 1024).toFixed(0)}KB`);
  }
};

const compressImage = (preset) => async (req, res, next) => {
  try {
    if (req.file) await compressFile(req.file, COMPRESS_PRESETS[preset]);
  } catch (error) {
    console.error('⚠️ Image compression skipped:', error.message);
  }
  next();
};

/**
 * Bungkus instance multer: `.single(field)` mengembalikan [multer, kompresi].
 * Express menerima array middleware, jadi route tidak perlu diubah.
 */
const withCompression = (multerInstance, preset) => ({
  single: (field) => [multerInstance.single(field), compressImage(preset)]
});

// Export all upload configurations
module.exports = {
  uploadStudent: withCompression(uploadStudent, 'student'),
  uploadCoach: withCompression(uploadCoach, 'coach'),
  uploadNews: withCompression(uploadNews, 'news')
};
