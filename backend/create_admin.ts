import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const email = 'admin@hackeando.com';
  const password = 'admin';
  const saltRounds = 10;
  const passwordHash = await bcrypt.hash(password, saltRounds);

  const admin = await prisma.user.upsert({
    where: { email },
    update: {
      role: 'ADMIN',
      passwordHash,
    },
    create: {
      email,
      passwordHash,
      name: 'Admin Hackeando',
      role: 'ADMIN',
    },
  });

  console.log(`Admin user created:
  Email: ${admin.email}
  Password: ${password}`);
}

main().finally(() => prisma.$disconnect());
