import { asyncHandler } from '../../../utils/asyncHandler.js';
import { getHealthStatus } from '../service/health.service.js';

export const checkHealth = asyncHandler(async (req, res) => {
  const result = await getHealthStatus();
  const statusCode = result.database.status === 'connected' ? 200 : 503;

  res.status(statusCode).json(result);
});
