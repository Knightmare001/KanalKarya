import { Router } from 'express';
import { checkHealth } from '../controller/health.controller.js';
import { validateHealthQuery } from '../validator/health.validator.js';

const router = Router();

router.get('/', validateHealthQuery, checkHealth);

export default router;
