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
      externalUrl: 'https://institutonu.com.br/bolsas',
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
      externalUrl: 'https://careers.google.com/students/',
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
      externalUrl: 'https://descomplica.com.br/enem/',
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
      externalUrl: 'https://brasil.campus-party.org/',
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
      externalUrl: 'https://estudar.org.br/lideranca',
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

  // --- ROLE MODELS ---
  console.log('Seeding Role Models...');
  const roleModels = [
    {
      name: 'Renê Silva',
      trajectory: 'Fundador do Voz das Comunidades',
      quote: 'A comunicação é a nossa maior arma para transformar a realidade das favelas.',
      story: 'Renê criou o jornal Voz das Comunidades aos 11 anos, no Morro do Adeus (Complexo do Alemão). Hoje é uma das principais vozes do jornalismo comunitário no Brasil.',
      background: 'Morador do Complexo do Alemão, estudante de escola pública.',
      challenges: 'Falta de recursos iniciais e preconceito com moradores de favela.',
      category: 'Comunicação',
      featured: true,
      capitals: ['SOCIAL', 'SYMBOLIC']
    },
    {
      name: 'Nina da Hora',
      trajectory: 'Cientista da Computação e Pesquisadora',
      quote: 'A tecnologia só será para todos quando for construída por todos.',
      story: 'Criadora do Ogunhê, um projeto para divulgar cientistas negros. Nina é uma pesquisadora focada em ética na IA e justiça algorítmica.',
      background: 'Duque de Caxias, Baixada Fluminense.',
      challenges: 'Falta de referências negras na tecnologia e acesso a equipamentos no início da carreira.',
      category: 'Tecnologia',
      featured: true,
      capitals: ['CULTURAL', 'SYMBOLIC']
    }
  ];

  for (const rm of roleModels) {
    const { capitals: rmCapitals, ...data } = rm;
    const existing = await prisma.roleModel.findFirst({ where: { name: rm.name } });
    if (!existing) {
      await prisma.roleModel.create({
        data: {
          ...data,
          relatedCapitals: {
            create: rmCapitals.map(cap => ({ capitalTypeId: capitalIdMap[cap] }))
          }
        }
      });
    }
  }

  // --- RESOURCES (Culture and Emotional) ---
  console.log('Seeding Resources...');
  const resources = [
    {
      type: 'CULTURAL',
      title: 'Museu de Arte do Rio (MAR) - Ingresso Gratuito',
      category: 'Museu',
      description: 'O MAR oferece entrada gratuita às terças-feiras.',
      city: 'Rio de Janeiro',
      state: 'RJ',
      online: false,
      featured: true,
      capitals: ['CULTURAL']
    },
    {
      type: 'EMOTIONAL',
      title: 'CVV - Centro de Valorização da Vida',
      category: 'Apoio Psicológico',
      description: 'Atendimento voluntário e gratuito 24h para apoio emocional.',
      online: true,
      featured: true,
      capitals: ['EMOTIONAL']
    }
  ];

  for (const res of resources) {
    const { capitals: resCapitals, ...data } = res;
    // @ts-ignore
    const existing = await prisma.resource.findFirst({ where: { title: res.title } });
    if (!existing) {
      await prisma.resource.create({
        data: {
          ...data,
          // @ts-ignore
          type: res.type,
          relatedCapitals: {
            create: resCapitals.map(cap => ({ capitalTypeId: capitalIdMap[cap] }))
          }
        }
      });
    }
  }

  // --- GUIDES ---
  console.log('Seeding Guides...');
  const guides = [
    {
      title: 'Descomplicando o ENEM',
      category: 'ENEM',
      description: 'O guia definitivo para entender o Exame Nacional do Ensino Médio.',
      whatIs: 'O ENEM é a principal porta de entrada para a educação superior no Brasil.',
      whoCan: 'Qualquer pessoa que já concluiu ou está concluindo o Ensino Médio.',
      featured: true,
      capitals: ['CULTURAL', 'ECONOMIC'],
      steps: ['Faça a inscrição no site do INEP', 'Pague a taxa ou solicite isenção', 'Acompanhe o local de prova', 'Faça a prova em dois domingos'],
      documents: ['RG ou documento oficial com foto', 'Caneta esferográfica preta (tubo transparente)']
    }
  ];

  for (const g of guides) {
    const { steps, documents, capitals: gCapitals, ...data } = g;
    const existing = await prisma.guide.findFirst({ where: { title: g.title } });
    if (!existing) {
      await prisma.guide.create({
        data: {
          ...data,
          steps: {
            create: steps.map((s, idx) => ({ order: idx + 1, text: s }))
          },
          documents: {
            create: documents.map((d, idx) => ({ order: idx + 1, text: d }))
          },
          relatedCapitals: {
            create: gCapitals.map(cap => ({ capitalTypeId: capitalIdMap[cap] }))
          }
        }
      });
    }
  }

  // --- MISSIONS ---
  console.log('Seeding Missions...');
  const missions = [
    {
      title: 'Primeiros Passos no Jogo',
      description: 'Complete seu perfil e explore a plataforma para ganhar seus primeiros pontos.',
      difficulty: 'EASY',
      steps: [
        { order: 1, title: 'Completar Perfil', description: 'Preencha todos os dados do seu perfil de estudante.' },
        { order: 2, title: 'Salvar uma Oportunidade', description: 'Explore o Radar e salve sua primeira oportunidade.' }
      ],
      rewards: [
        { capital: 'CULTURAL', points: 10 },
        { capital: 'SOCIAL', points: 5 }
      ]
    }
  ];

  for (const m of missions) {
    const { steps, rewards, ...data } = m;
    const existing = await prisma.mission.findFirst({ where: { title: m.title } });
    if (!existing) {
      await prisma.mission.create({
        data: {
          ...data,
          steps: {
            create: steps.map(s => ({ order: s.order, title: s.title, description: s.description }))
          },
          rewards: {
            create: rewards.map(r => ({ points: r.points, capitalTypeId: capitalIdMap[r.capital] }))
          }
        }
      });
    }
  }

}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
