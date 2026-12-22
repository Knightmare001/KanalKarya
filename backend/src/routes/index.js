import { Router } from 'express';
import authRoutes from '../modules/auth/routes/auth.routes.js';
import healthRoutes from '../modules/health/routes/health.routes.js';
import postsRoutes from '../modules/posts/routes/posts.routes.js';

const router = Router();

router.use('/health', healthRoutes);
router.use('/v1/auth', authRoutes);
router.use('/v1/posts', postsRoutes);

export default router;
