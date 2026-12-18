import { Router } from 'express';
import authRoutes from '../modules/auth/routes/auth.routes.js';
import healthRoutes from '../modules/health/routes/health.routes.js';

const router = Router();

router.use('/health', healthRoutes);
router.use('/v1/auth', authRoutes);

export default router;
