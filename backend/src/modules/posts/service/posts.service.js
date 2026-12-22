import { AppError } from '../../../exceptions/AppError.js';
import { deleteMediaFile, uploadMediaFile } from '../../../utils/storage.js';
import {
  createPostRecord,
  deletePostRecord,
  findPostByIdRecord,
  findPostsRecord,
  generateNextPostId,
  updatePostRecord,
} from '../repositories/posts.repository.js';

export async function createPost({ userId, body, files }) {
  const mediaFile = files?.media?.[0];
  if (!mediaFile) {
    throw new AppError('File media utama wajib diunggah', 400);
  }

  const coverFile = files?.cover?.[0] || null;
  const mediaUrl = await uploadMediaFile(mediaFile, 'media');
  const coverUrl = coverFile ? await uploadMediaFile(coverFile, 'cover') : null;
  const id = await generateNextPostId();

  return createPostRecord({
    id,
    userId,
    title: body.title,
    description: body.description || null,
    mediaType: body.media_type,
    mediaUrl,
    coverUrl,
    status: body.status || 'published',
  });
}

export async function listPosts(query) {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 12;
  const skip = (page - 1) * limit;

  const where = {
    status: query.status || 'published',
  };

  if (query.media_type) where.mediaType = query.media_type;
  if (query.user_id) where.userId = query.user_id;

  const { items, total } = await findPostsRecord({ where, skip, take: limit });

  return {
    items,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit) || 1,
    },
  };
}

export async function getPostById(id) {
  const post = await findPostByIdRecord(id);
  if (!post) {
    throw new AppError('Post tidak ditemukan', 404);
  }
  return post;
}

export async function updatePost({ id, userId, body, files }) {
  const existing = await findPostByIdRecord(id);
  if (!existing) {
    throw new AppError('Post tidak ditemukan', 404);
  }
  if (existing.userId !== userId) {
    throw new AppError('Anda tidak memiliki izin untuk mengubah post ini', 403);
  }

  const data = {};
  if (body.title !== undefined) data.title = body.title;
  if (body.description !== undefined) data.description = body.description;
  if (body.media_type !== undefined) data.mediaType = body.media_type;
  if (body.status !== undefined) data.status = body.status;

  const mediaFile = files?.media?.[0];
  if (mediaFile) {
    data.mediaUrl = await uploadMediaFile(mediaFile, 'media');
    await deleteMediaFile(existing.mediaUrl);
  }

  const coverFile = files?.cover?.[0];
  if (coverFile) {
    data.coverUrl = await uploadMediaFile(coverFile, 'cover');
    await deleteMediaFile(existing.coverUrl);
  }

  return updatePostRecord(id, data);
}

export async function deletePost({ id, userId }) {
  const existing = await findPostByIdRecord(id);
  if (!existing) {
    throw new AppError('Post tidak ditemukan', 404);
  }
  if (existing.userId !== userId) {
    throw new AppError('Anda tidak memiliki izin untuk menghapus post ini', 403);
  }

  await deletePostRecord(id);
  await Promise.all([
    deleteMediaFile(existing.mediaUrl),
    deleteMediaFile(existing.coverUrl),
  ]);

  return { id };
}
