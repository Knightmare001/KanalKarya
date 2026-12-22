import { asyncHandler } from '../../../utils/asyncHandler.js';
import { successResponse } from '../../../utils/response.js';
import {
  createPost,
  deletePost,
  getPostById,
  listPosts,
  updatePost,
} from '../service/posts.service.js';

export const create = asyncHandler(async (req, res) => {
  const data = await createPost({
    userId: req.user.sub,
    body: req.body,
    files: req.files,
  });
  return successResponse(res, {
    statuscode: 201,
    message: 'Post berhasil dibuat',
    data,
  });
});

export const list = asyncHandler(async (req, res) => {
  const data = await listPosts(req.query);
  return successResponse(res, {
    statuscode: 200,
    message: 'Daftar post berhasil diambil',
    data,
  });
});

export const getDetail = asyncHandler(async (req, res) => {
  const data = await getPostById(req.params.id);
  return successResponse(res, {
    statuscode: 200,
    message: 'Detail post berhasil diambil',
    data,
  });
});

export const update = asyncHandler(async (req, res) => {
  const data = await updatePost({
    id: req.params.id,
    userId: req.user.sub,
    body: req.body,
    files: req.files,
  });
  return successResponse(res, {
    statuscode: 200,
    message: 'Post berhasil diperbarui',
    data,
  });
});

export const remove = asyncHandler(async (req, res) => {
  const data = await deletePost({
    id: req.params.id,
    userId: req.user.sub,
  });
  return successResponse(res, {
    statuscode: 200,
    message: 'Post berhasil dihapus',
    data,
  });
});
