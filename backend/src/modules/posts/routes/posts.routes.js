import { Router } from 'express';
import { authenticateToken } from '../../../middlewares/auth.middleware.js';
import { uploadPostMedia } from '../../../middlewares/upload.middleware.js';
import {
  create,
  getDetail,
  list,
  remove,
  update,
} from '../controller/posts.controller.js';
import {
  validateCreatePost,
  validateListPosts,
  validateUpdatePost,
} from '../validator/posts.validator.js';

const router = Router();

router.post('/', authenticateToken, uploadPostMedia, validateCreatePost, create);
router.get('/', validateListPosts, list);
router.get('/:id', getDetail);
router.patch('/:id', authenticateToken, uploadPostMedia, validateUpdatePost, update);
router.delete('/:id', authenticateToken, remove);

export default router;
