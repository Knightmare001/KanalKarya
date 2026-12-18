import { prisma } from '../../../config/prisma.js';

export async function findUserByEmail(email) {
  return prisma.user.findUnique({ where: { email } });
}

export async function findUserByUsername(username) {
  return prisma.user.findUnique({ where: { username } });
}

export async function generateNextUserId() {
  const users = await prisma.user.findMany({
    select: { id: true },
  });

  let maxNum = 0;
  for (const user of users) {
    const match = /^user-(\d+)$/.exec(user.id);
    if (match) {
      const num = Number(match[1]);
      if (num > maxNum) maxNum = num;
    }
  }

  return `user-${maxNum + 1}`;
}

export async function createUser({ id, username, email, password }) {
  return prisma.user.create({
    data: {
      id,
      username,
      email,
      password,
    },
  });
}
