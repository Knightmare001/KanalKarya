import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { errorResponse } from '../utils/response.js';

export function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.startsWith('Bearer ')
    ? authHeader.slice(7)
    : null;

  if (!token) {
    return errorResponse(res, {
      statuscode: 401,
      message: 'Akses ditolak, token tidak ditemukan',
      data: null,
    });
  }

  try {
    const decoded = jwt.verify(token, env.jwtSecret);
    req.user = decoded;
    return next();
  } catch {
    return errorResponse(res, {
      statuscode: 401,
      message: 'Token tidak valid atau sudah kedaluwarsa',
      data: null,
    });
  }
}
