import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding initial capital types...');

  const capitals = [
    { name: 'ECONOMIC', description: 'Recursos financeiros e materiais', icon: '💰' },
    { name: 'CULTURAL', description: 'Conhecimento, habilidades e repertório', icon: '📚' },
    { name: 'SOCIAL', description: 'Rede de contatos e relacionamentos', icon: '🤝' },
    { name: 'SYMBOLIC', description: 'Reconhecimento, reputação e prestígio', icon: '⭐' },
    { name: 'EMOTIONAL', description: 'Inteligência emocional, resiliência e autoconhecimento', icon: '🧠' },
  ];

  for (const capital of capitals) {
    await prisma.capitalType.upsert({
      where: { name: capital.name },
      update: {},
      create: capital,
    });
  }

  console.log('Seeding completed.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
