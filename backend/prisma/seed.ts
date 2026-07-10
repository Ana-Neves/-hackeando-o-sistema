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

  const capitalIdMap: Record<string, string> = {};

  for (const capital of capitals) {
    const created = await prisma.capitalType.upsert({
      where: { name: capital.name },
      update: {},
      create: capital,
    });
    capitalIdMap[created.name] = created.id;
  }

  console.log('Clearing existing opportunities to avoid duplicates...');
  await prisma.opportunityCapital.deleteMany({});
  await prisma.userSavedOpportunity.deleteMany({});
  await prisma.opportunity.deleteMany({});

  console.log('Seeding opportunities...');

  const opportunitiesData = [
    {
      title: 'Bolsa Tech Inclusiva',
      provider: 'Instituto Nu',
      category: 'SCHOLARSHIP',
      description: 'Bolsa integral para curso de programação web para alunos da rede pública.',
      fullDescription: 'O Instituto Nu oferece uma bolsa de estudos 100% gratuita para jovens do ensino médio aprenderem programação web (Front-end e Back-end). Além do curso, você receberá mentoria de carreira.',
      isRemote: true,
      targetInterests: ['Tecnologia', 'Programação', 'Web Design'],
      targetEducation: ['ENSINO_MEDIO_INCOMPLETO', 'ENSINO_MEDIO_COMPLETO'],
      requirements: ['Estar cursando o Ensino Médio em escola pública', 'Disponibilidade de 10h semanais'],
      deadline: new Date('2026-10-15'),
      capitals: ['ECONOMIC', 'CULTURAL', 'SOCIAL'],
    },
    {
      title: 'Estágio em Engenharia de Software',
      provider: 'Google Brasil',
      category: 'INTERNSHIP',
      description: 'Programa de estágio para estudantes de Computação e áreas correlatas.',
      fullDescription: 'Oportunidade incrível para aprender com os melhores engenheiros do mercado. Trabalho em projetos reais com impacto global.',
      isRemote: false,
      city: 'São Paulo',
      state: 'SP',
      targetInterests: ['Tecnologia', 'Engenharia de Software'],
      targetEducation: ['ENSINO_SUPERIOR_INCOMPLETO'],
      requirements: ['Estar matriculado em um curso de graduação em exatas', 'Inglês intermediário'],
      deadline: new Date('2026-11-30'),
      capitals: ['ECONOMIC', 'SOCIAL', 'SYMBOLIC'],
    },
    {
      title: 'Curso Preparatório ENEM Online',
      provider: 'Descomplica',
      category: 'COURSE',
      description: 'Curso intensivo gratuito focado nas competências do ENEM.',
      fullDescription: 'Acesse aulas gravadas, simulados e correções de redação para arrasar no ENEM.',
      isRemote: true,
      targetInterests: ['Educação', 'Vestibular', 'ENEM'],
      targetEducation: ['ENSINO_MEDIO_INCOMPLETO', 'ENSINO_MEDIO_COMPLETO'],
      requirements: ['Nenhum pré-requisito'],
      deadline: new Date('2026-09-01'),
      capitals: ['CULTURAL'],
    },
    {
      title: 'Hackathon HackTheFuture',
      provider: 'Campus Party',
      category: 'EVENT',
      description: 'Maratona de programação de 48h com prêmios em dinheiro e oportunidades de networking.',
      fullDescription: 'Resolva problemas reais da sociedade usando tecnologia. Mentores experientes estarão disponíveis para ajudar os times.',
      isRemote: false,
      city: 'Brasília',
      state: 'DF',
      targetInterests: ['Tecnologia', 'Inovação', 'Empreendedorismo'],
      targetEducation: ['ENSINO_MEDIO_COMPLETO', 'ENSINO_SUPERIOR_INCOMPLETO', 'ENSINO_SUPERIOR_COMPLETO'],
      requirements: ['Equipes de 3 a 5 pessoas', 'Pelo menos um programador na equipe'],
      deadline: new Date('2026-08-20'),
      capitals: ['SOCIAL', 'SYMBOLIC', 'ECONOMIC'],
    },
    {
      title: 'Mentoria Jovens Talentos',
      provider: 'Fundação Estudar',
      category: 'COURSE',
      description: 'Programa de mentoria com líderes do mercado para acelerar sua carreira.',
      fullDescription: 'Conecte-se com mentores experientes que te guiarão no início da sua jornada profissional. Encontros online semanais.',
      isRemote: true,
      targetInterests: ['Liderança', 'Desenvolvimento Pessoal', 'Carreira'],
      targetEducation: ['ENSINO_SUPERIOR_INCOMPLETO', 'ENSINO_MEDIO_COMPLETO'],
      requirements: ['Disponibilidade para encontros semanais'],
      deadline: new Date('2026-07-30'),
      capitals: ['SOCIAL', 'SYMBOLIC', 'EMOTIONAL'],
    },
    {
      title: 'Bolsa de Iniciação Científica (PIBIC)',
      provider: 'CNPq',
      category: 'SCHOLARSHIP',
      description: 'Bolsa mensal para desenvolvimento de pesquisa acadêmica nas universidades federais.',
      fullDescription: 'Participe de um projeto de pesquisa na sua universidade e receba uma bolsa de auxílio. Excelente para quem quer seguir carreira acadêmica.',
      isRemote: false,
      targetInterests: ['Pesquisa', 'Ciência', 'Academia'],
      targetEducation: ['ENSINO_SUPERIOR_INCOMPLETO'],
      requirements: ['Estar regularmente matriculado em um curso de graduação', 'Não ter vínculo empregatício'],
      capitals: ['CULTURAL', 'ECONOMIC', 'SYMBOLIC'],
    },
    {
      title: 'Imersão em Design UX/UI',
      provider: 'Alura',
      category: 'COURSE',
      description: 'Semana de aulas gratuitas sobre Design de Interfaces e Experiência do Usuário.',
      fullDescription: 'Construa seu primeiro portfólio de UX/UI durante esta imersão prática de 5 dias. Aulas ao vivo com especialistas do mercado.',
      isRemote: true,
      targetInterests: ['Design', 'UX/UI', 'Tecnologia'],
      targetEducation: ['ENSINO_MEDIO_COMPLETO', 'ENSINO_SUPERIOR_INCOMPLETO'],
      requirements: ['Ter acesso a um computador com internet'],
      deadline: new Date('2026-08-15'),
      capitals: ['CULTURAL', 'SYMBOLIC'],
    },
    {
      title: 'Bootcamp de Dados Avançado',
      provider: 'Data Science Academy',
      category: 'COURSE',
      description: 'Treinamento intensivo em análise de dados, Python e Machine Learning.',
      fullDescription: 'Aprenda do zero ao avançado em 12 semanas. Inclui projetos práticos com dados reais, preparando você para o mercado de dados.',
      isRemote: true,
      targetInterests: ['Ciência de Dados', 'Tecnologia', 'Estatística'],
      targetEducation: ['ENSINO_SUPERIOR_INCOMPLETO', 'ENSINO_SUPERIOR_COMPLETO'],
      requirements: ['Lógica de programação básica'],
      deadline: new Date('2026-12-10'),
      capitals: ['CULTURAL', 'ECONOMIC'],
    },
    {
      title: 'Feira de Empregabilidade e Carreiras',
      provider: 'UFRJ',
      category: 'EVENT',
      description: 'Evento gratuito conectando estudantes a grandes empresas do mercado.',
      fullDescription: 'Palestras, workshops de currículo, revisão de LinkedIn e entrevistas relâmpago com recrutadores de multinacionais.',
      isRemote: false,
      city: 'Rio de Janeiro',
      state: 'RJ',
      targetInterests: ['Carreira', 'Networking', 'Emprego'],
      targetEducation: ['ENSINO_MEDIO_COMPLETO', 'ENSINO_SUPERIOR_INCOMPLETO'],
      requirements: ['Levar currículo impresso'],
      deadline: new Date('2026-09-05'),
      capitals: ['SOCIAL', 'ECONOMIC'],
    },
    {
      title: 'Programa de Liderança Feminina',
      provider: 'Mulheres em Tech',
      category: 'COURSE',
      description: 'Capacitação gratuita exclusiva para mulheres na tecnologia.',
      fullDescription: 'Desenvolva habilidades de liderança, negociação e autoconfiança com profissionais renomadas da área.',
      isRemote: true,
      targetInterests: ['Tecnologia', 'Liderança', 'Diversidade'],
      targetEducation: ['ENSINO_MEDIO_COMPLETO', 'ENSINO_SUPERIOR_INCOMPLETO', 'ENSINO_SUPERIOR_COMPLETO'],
      requirements: ['Identificar-se com o gênero feminino'],
      deadline: new Date('2026-08-25'),
      capitals: ['SOCIAL', 'EMOTIONAL', 'SYMBOLIC'],
    }
  ];

  for (const opp of opportunitiesData) {
    const { capitals: oppCapitals, ...data } = opp;
    
    await prisma.opportunity.create({
      data: {
        ...data,
        relatedCapitals: {
          create: oppCapitals.map(cap => ({
            capitalTypeId: capitalIdMap[cap]
          }))
        }
      }
    });
  }

  console.log(`Seeded ${opportunitiesData.length} opportunities successfully.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
