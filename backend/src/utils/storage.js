import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { ensureUploadDirExists, storageConfig } from '../config/storage.js';
import { AppError } from '../exceptions/AppError.js';

export async function uploadMediaFile(file, prefix = 'media') {
  if (!file) return null;

  if (storageConfig.driver === 'local') {
    ensureUploadDirExists();
    const ext = path.extname(file.originalname || '').toLowerCase() || '';
    const filename = `${prefix}-${Date.now()}-${crypto.randomBytes(6).toString('hex')}${ext}`;
    const fullPath = path.join(storageConfig.uploadPath, filename);
    await fs.writeFile(fullPath, file.buffer);
    return `/uploads/${filename}`;
  }

  throw new AppError(
    `Storage driver "${storageConfig.driver}" belum dikonfigurasi pada environment`,
    500
  );
}

export async function deleteMediaFile(fileUrl) {
  if (!fileUrl) return;

  if (storageConfig.driver === 'local' && fileUrl.startsWith('/uploads/')) {
    const filename = path.basename(fileUrl);
    const fullPath = path.join(storageConfig.uploadPath, filename);
    try {
      await fs.unlink(fullPath);
    } catch {
      // Abaikan jika file sudah tidak ada
    }
  }
}
