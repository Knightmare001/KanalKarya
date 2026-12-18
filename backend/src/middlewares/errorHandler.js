import { env } from '../config/env.js';
import { errorResponse } from '../utils/response.js';

export function notFoundHandler(req, res) {
  return errorResponse(res, {
    statuscode: 404,
    message: `Route ${req.method} ${req.originalUrl} not found`,
    data: null,
  });
}

export function errorHandler(err, req, res, next) {
  const statuscode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  const data = err.details || null;

  if (env.nodeEnv === 'development' && statuscode >= 500) {
    console.error(err.stack);
  }

  return errorResponse(res, { statuscode, message, data });
}
