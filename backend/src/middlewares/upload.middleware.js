import multer from 'multer';
import { errorResponse } from '../utils/response.js';

const MAX_FILE_SIZE_BYTES = 50 * 1024 * 1024; // 50 MB

const ALLOWED_MEDIA_MIME_PREFIXES = ['image/', 'video/', 'audio/'];
const ALLOWED_COVER_MIME_PREFIXES = ['image/'];

const storage = multer.memoryStorage();

function fileFilter(req, file, cb) {
  const mime = file.mimetype || '';

  if (file.fieldname === 'cover') {
    const ok = ALLOWED_COVER_MIME_PREFIXES.some((prefix) => mime.startsWith(prefix));
    if (!ok) {
      return cb(new Error('File cover harus berupa gambar'));
    }
    return cb(null, true);
  }

  if (file.fieldname === 'media') {
    const ok = ALLOWED_MEDIA_MIME_PREFIXES.some((prefix) => mime.startsWith(prefix));
    if (!ok) {
      return cb(new Error('File media harus berupa gambar, video, atau audio'));
    }
    return cb(null, true);
  }

  return cb(new Error(`Field file "${file.fieldname}" tidak didukung`));
}

const uploader = multer({
  storage,
  limits: { fileSize: MAX_FILE_SIZE_BYTES },
  fileFilter,
}).fields([
  { name: 'media', maxCount: 1 },
  { name: 'cover', maxCount: 1 },
]);

export function uploadPostMedia(req, res, next) {
  uploader(req, res, (err) => {
    if (!err) return next();

    if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
      return errorResponse(res, {
        statuscode: 400,
        message: 'Ukuran file terlalu besar (maksimal 50 MB)',
        data: null,
      });
    }

    return errorResponse(res, {
      statuscode: 400,
      message: err.message || 'Gagal mengunggah file',
      data: null,
    });
  });
}
