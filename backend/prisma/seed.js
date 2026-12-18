import bcrypt from 'bcrypt';
import { prisma } from '../src/config/prisma.js';
import { generateNextUserId } from '../src/modules/auth/repositories/auth.repository.js';

async function main() {
  const email = 'admin123@gmail.com';
  const existing = await prisma.user.findUnique({ where: { email } });

  if (existing) {
    console.log(`Seed user already exists: ${existing.id} (${existing.email})`);
    return;
  }

  const hashedPassword = await bcrypt.hash('admin123', 10);
  const id = await generateNextUserId();

  const user = await prisma.user.create({
    data: {
      id,
      username: 'admin123',
      email,
      password: hashedPassword,
      bio: 'Akun contoh administrator',
    },
  });

  console.log(`Seed user created: ${user.id} (${user.email})`);
}

main()
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
