import { Router } from 'express';
import { login, register } from '../controller/auth.controller.js';
import { validateLogin, validateRegister } from '../validator/auth.validator.js';

const router = Router();

router.post('/login', validateLogin, login);
router.post('/register', validateRegister, register);

export default router;
