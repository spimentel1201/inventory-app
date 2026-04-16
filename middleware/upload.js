const multer = require('multer');
const path   = require('path');
const fs     = require('fs');

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, path.join(__dirname, '..', 'public', 'uploads'));
  },
  filename: (_req, file, cb) => {
    const ext  = path.extname(file.originalname).toLowerCase();
    cb(null, `producto_${Date.now()}${ext}`);
  },
});

const fileFilter = (_req, file, cb) => {
  const allowed = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];
  const ext     = path.extname(file.originalname).toLowerCase();
  allowed.includes(ext)
    ? cb(null, true)
    : cb(new Error('Solo se permiten imágenes (jpg, png, webp, gif).'));
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

const deleteImage = (filename) => {
  if (!filename) return;
  const filepath = path.join(__dirname, '..', 'public', 'uploads', filename);
  fs.unlink(filepath, (err) => {
    if (err && err.code !== 'ENOENT') {
      console.error('[upload] Error al eliminar imagen:', err.message);
    }
  });
};

module.exports = { upload, deleteImage };
