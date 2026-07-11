import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
  const admins = await prisma.user.findMany({ where: { role: 'ADMIN' } });
  if (admins.length > 0) {
    console.log('Admins found:', admins.map(a => a.email));
  } else {
    console.log('No admins found in the database.');
  }
}
main().finally(() => prisma.$disconnect());
