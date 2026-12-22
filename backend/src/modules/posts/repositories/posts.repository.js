import { prisma } from '../../../config/prisma.js';

const AUTHOR_SELECT = {
  id: true,
  username: true,
  avatarUrl: true,
};

export async function generateNextPostId() {
  const posts = await prisma.post.findMany({
    select: { id: true },
  });

  let maxNum = 0;
  for (const post of posts) {
    const match = /^post-(\d+)$/.exec(post.id);
    if (match) {
      const num = Number(match[1]);
      if (num > maxNum) maxNum = num;
    }
  }

  return `post-${maxNum + 1}`;
}

export async function createPostRecord(data) {
  return prisma.post.create({
    data,
    include: {
      user: { select: AUTHOR_SELECT },
    },
  });
}

export async function findPostsRecord({ where, skip, take }) {
  const [items, total] = await Promise.all([
    prisma.post.findMany({
      where,
      skip,
      take,
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: AUTHOR_SELECT },
      },
    }),
    prisma.post.count({ where }),
  ]);

  return { items, total };
}

export async function findPostByIdRecord(id) {
  return prisma.post.findUnique({
    where: { id },
    include: {
      user: { select: AUTHOR_SELECT },
    },
  });
}

export async function updatePostRecord(id, data) {
  return prisma.post.update({
    where: { id },
    data,
    include: {
      user: { select: AUTHOR_SELECT },
    },
  });
}

export async function deletePostRecord(id) {
  return prisma.post.delete({
    where: { id },
  });
}
