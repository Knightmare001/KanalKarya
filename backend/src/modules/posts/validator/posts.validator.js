import Joi from 'joi';
import { errorResponse } from '../../../utils/response.js';

const MEDIA_TYPES = ['image', 'video', 'audio', 'animation'];
const POST_STATUSES = ['published', 'draft'];

const createPostSchema = Joi.object({
  title: Joi.string().trim().min(1).max(255).required().messages({
    'any.required': 'Judul karya wajib diisi',
    'string.empty': 'Judul karya wajib diisi',
    'string.max': 'Judul karya maksimal 255 karakter',
  }),
  description: Joi.string().trim().allow('', null).optional(),
  media_type: Joi.string()
    .valid(...MEDIA_TYPES)
    .required()
    .messages({
      'any.only': `media_type harus salah satu dari: ${MEDIA_TYPES.join(', ')}`,
      'any.required': 'media_type wajib diisi',
    }),
  status: Joi.string()
    .valid(...POST_STATUSES)
    .default('published')
    .messages({
      'any.only': `status harus salah satu dari: ${POST_STATUSES.join(', ')}`,
    }),
});

const updatePostSchema = Joi.object({
  title: Joi.string().trim().min(1).max(255).optional().messages({
    'string.empty': 'Judul karya tidak boleh kosong',
    'string.max': 'Judul karya maksimal 255 karakter',
  }),
  description: Joi.string().trim().allow('', null).optional(),
  media_type: Joi.string()
    .valid(...MEDIA_TYPES)
    .optional()
    .messages({
      'any.only': `media_type harus salah satu dari: ${MEDIA_TYPES.join(', ')}`,
    }),
  status: Joi.string()
    .valid(...POST_STATUSES)
    .optional()
    .messages({
      'any.only': `status harus salah satu dari: ${POST_STATUSES.join(', ')}`,
    }),
});

const listPostsQuerySchema = Joi.object({
  media_type: Joi.string().valid(...MEDIA_TYPES).optional(),
  status: Joi.string().valid(...POST_STATUSES).optional(),
  user_id: Joi.string().trim().optional(),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(12),
});

function validate(schema, source = 'body') {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[source], { abortEarly: true });
    if (error) {
      return errorResponse(res, {
        statuscode: 400,
        message: error.details[0]?.message || 'Validasi gagal',
        data: null,
      });
    }
    req[source] = value;
    return next();
  };
}

export const validateCreatePost = validate(createPostSchema, 'body');
export const validateUpdatePost = validate(updatePostSchema, 'body');
export const validateListPosts = validate(listPostsQuerySchema, 'query');
