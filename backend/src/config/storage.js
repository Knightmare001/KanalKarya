import fs from 'node:fs';
import path from 'node:path';
import { env } from './env.js';

export const storageConfig = {
  driver: env.storageDriver,
  uploadPath: path.resolve(process.cwd(), env.uploadDir),
};

export function ensureUploadDirExists() {
  if (storageConfig.driver === 'local' && !fs.existsSync(storageConfig.uploadPath)) {
    fs.mkdirSync(storageConfig.uploadPath, { recursive: true });
  }
}
