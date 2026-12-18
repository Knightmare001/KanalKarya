import Joi from 'joi';
import { errorResponse } from '../../../utils/response.js';

const loginSchema = Joi.object({
  email: Joi.string().trim().email({ tlds: { allow: false } }).required().messages({
    'string.email': 'Format email tidak valid',
    'any.required': 'Email wajib diisi',
    'string.empty': 'Email wajib diisi',
  }),
  password: Joi.string().required().messages({
    'any.required': 'Password wajib diisi',
    'string.empty': 'Password wajib diisi',
  }),
});

const registerSchema = Joi.object({
  username: Joi.string().trim().min(3).max(100).required().messages({
    'string.min': 'Username minimal 3 karakter',
    'string.max': 'Username maksimal 100 karakter',
    'any.required': 'Username wajib diisi',
    'string.empty': 'Username wajib diisi',
  }),
  email: Joi.string().trim().max(255).email({ tlds: { allow: false } }).required().messages({
    'string.email': 'Format email tidak valid',
    'string.max': 'Email maksimal 255 karakter',
    'any.required': 'Email wajib diisi',
    'string.empty': 'Email wajib diisi',
  }),
  password: Joi.string()
    .min(8)
    .max(255)
    .pattern(/^(?=.*[A-Za-z])(?=.*\d).+$/)
    .required()
    .messages({
      'string.min': 'Password minimal 8 karakter',
      'string.max': 'Password maksimal 255 karakter',
      'string.pattern.base': 'Password harus mengandung kombinasi huruf dan angka',
      'any.required': 'Password wajib diisi',
      'string.empty': 'Password wajib diisi',
    }),
});

function validate(schema, defaultMessage) {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, { abortEarly: true });
    if (error) {
      return errorResponse(res, {
        statuscode: 400,
        message: error.details[0]?.message || defaultMessage,
        data: null,
      });
    }
    req.body = value;
    return next();
  };
}

export const validateLogin = validate(loginSchema, 'Login gagal, email atau password salah');
export const validateRegister = validate(registerSchema, 'register gagal');
