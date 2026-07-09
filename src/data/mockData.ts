export const USER_DATA = {
  name: 'Ana',
  avatar: '👩🏽‍🦱',
  level: 3,
  points: 1250,
  capitals: {
    economico: 65,
    cultural: 40,
    social: 80,
    simbolico: 55,
    emocional: 45,
  },
  activeMissions: [
    { id: 1, title: 'Completar o perfil', progress: 100 },
    { id: 2, title: 'Ler o guia do ENEM', progress: 50 },
    { id: 3, title: 'Salvar 3 oportunidades', progress: 33 },
  ]
};

export const CAPITALS_INFO = {
  economico: {
    name: 'Capital Econômico',
    icon: '🟡',
    description: 'Acesso a recursos financeiros, bolsas de estudo, materiais e oportunidades.',
    character: 'A Moeda/Carteira'
  },
  cultural: {
    name: 'Capital Cultural',
    icon: '📘',
    description: 'Conhecimento, habilidades, referências, educação e aprendizado.',
    character: 'O Livro/Lâmpada'
  },
  social: {
    name: 'Capital Social',
    icon: '🤝',
    description: 'Rede de contatos, mentores, comunidades e apoio mútuo.',
    character: 'A Conexão/Ponte'
  },
  simbolico: {
    name: 'Capital Simbólico',
    icon: '🏅',
    description: 'Confiança, reconhecimento, postura e capacidade de se apresentar.',
    character: 'O Distintivo/Medalha'
  },
  emocional: {
    name: 'Capital Emocional',
    icon: '🧠',
    description: 'Autoconhecimento, regulação emocional, resiliência e saúde mental.',
    character: 'O Coração/Bússola'
  }
};

export const OPPORTUNITIES = [
  {
    id: 1,
    title: 'Bolsa Tech Inclusiva',
    organization: 'Instituto Nu',
    deadline: '15 Out 2026',
    match: 95,
    type: 'Bolsa de Estudos',
    tags: ['Tecnologia', 'Ensino Médio'],
    capitals: ['economico', 'cultural', 'social'],
    description: 'Bolsa integral para curso de programação web para alunos da rede pública.',
    fullDescription: 'O Instituto Nu oferece uma bolsa de estudos 100% gratuita para jovens do ensino médio de escolas públicas aprenderem programação web (Front-end e Back-end). Além do curso, você receberá mentoria de carreira e um computador para estudar.',
    requirements: ['Estar cursando o Ensino Médio em escola pública', 'Renda familiar de até 1.5 salário mínimo por pessoa', 'Disponibilidade de 10h semanais'],
  },
  {
    id: 2,
    title: 'Programa Jovens Líderes',
    organization: 'Fundação Estudar',
    deadline: '30 Nov 2026',
    match: 88,
    type: 'Liderança',
    tags: ['Desenvolvimento', 'Networking'],
    capitals: ['social', 'simbolico'],
    description: 'Mentoria e capacitação para jovens que querem transformar o Brasil.',
    fullDescription: 'Um programa intensivo de 6 meses focado no desenvolvimento de liderança, inteligência emocional e gestão de projetos. Você será conectado com mentores incríveis que já trilharam caminhos de sucesso.',
    requirements: ['Jovens de 15 a 22 anos', 'Proativo e com vontade de aprender', 'Não é necessário experiência prévia'],
  },
  {
    id: 3,
    title: 'Inglês para Todos',
    organization: 'Cultura Inglesa',
    deadline: '05 Dez 2026',
    match: 82,
    type: 'Curso Livre',
    tags: ['Idiomas', 'Online'],
    capitals: ['cultural', 'economico'],
    description: 'Curso online gratuito de inglês focado no ENEM e vestibulares.',
    fullDescription: 'Domine o inglês com foco nas questões do ENEM e dos principais vestibulares do país. Aulas interativas ao vivo e material de apoio completo.',
    requirements: ['Alunos do 3º ano do Ensino Médio', 'Acesso à internet básica'],
  },
];

export const DECODER_GUIDES = [
  {
    id: 'enem',
    title: 'Guia de Sobrevivência do ENEM',
    description: 'Tudo o que você precisa saber para se inscrever, pedir isenção e fazer a prova.',
    icon: 'PenTool',
    color: 'bg-red-50 text-red-700',
    capitals: ['cultural', 'simbolico'],
    content: {
      whatIs: 'O Exame Nacional do Ensino Médio avalia o desempenho escolar dos estudantes ao término da educação básica. Mais que isso, é a sua principal porta de entrada para a universidade (pública ou privada com bolsa).',
      whoCan: 'Qualquer pessoa pode fazer. Quem já concluiu ou vai concluir o Ensino Médio no ano da prova pode usar a nota para entrar na faculdade. Treineiros (1º e 2º ano) podem fazer para testar conhecimentos.',
      documents: ['RG ou outro documento oficial com foto', 'CPF', 'Comprovante de residência (apenas para inscrição)'],
      steps: [
        { id: 'step-1', text: 'Pedir isenção da taxa (geralmente em Abril)' },
        { id: 'step-2', text: 'Fazer a inscrição no sistema (geralmente em Maio/Junho)' },
        { id: 'step-3', text: 'Estudar pelo menos 2h por dia focando nas matérias que têm mais peso' },
        { id: 'step-4', text: 'Checar o local de prova semanas antes (Novembro)' },
      ]
    }
  },
  {
    id: 'sisu',
    title: 'Como funciona o SISU',
    description: 'Aprenda a estratégia para escolher seu curso e usar sua nota do ENEM.',
    icon: 'Landmark',
    color: 'bg-blue-50 text-blue-700',
    capitals: ['cultural', 'simbolico'],
    content: {
      whatIs: 'O Sistema de Seleção Unificada (Sisu) é o sistema informatizado do Ministério da Educação (MEC) no qual instituições públicas de ensino superior oferecem vagas para candidatos participantes do Exame Nacional do Ensino Médio (Enem).',
      whoCan: 'Estudantes que participaram da edição mais recente do Enem, obtiveram nota na redação maior que zero e não declararam estar na condição de treineiro.',
      documents: ['Número de inscrição e senha do Enem', 'Documentos pessoais básicos'],
      steps: [
        { id: 'step-1', text: 'Aguardar a abertura do sistema (geralmente em Janeiro/Fevereiro)' },
        { id: 'step-2', text: 'Escolher até duas opções de curso' },
        { id: 'step-3', text: 'Acompanhar as notas de corte parciais diariamente' },
        { id: 'step-4', text: 'Confirmar a inscrição e conferir o resultado' },
      ]
    }
  },
  {
    id: 'prouni',
    title: 'Descomplicando o ProUni',
    description: 'Critérios de renda, tipos de bolsa e como não perder os prazos.',
    icon: 'GraduationCap',
    color: 'bg-yellow-50 text-yellow-700',
    capitals: ['economico', 'cultural', 'simbolico'],
    content: {
      whatIs: 'O Programa Universidade para Todos (Prouni) oferece bolsas de estudo, integrais e parciais (50%), em instituições particulares de educação superior.',
      whoCan: 'Estudantes que fizeram o último Enem (mínimo de 450 pontos na média e nota acima de zero na redação), que estudaram o ensino médio completo em escola pública ou como bolsista integral em escola privada.',
      documents: ['Comprovantes de renda de todos os membros do grupo familiar', 'Histórico escolar', 'Documentos pessoais'],
      steps: [
        { id: 'step-1', text: 'Verificar se você se encaixa nos critérios de renda (Bolsa 100%: até 1,5 salário mínimo per capita)' },
        { id: 'step-2', text: 'Realizar inscrição pelo Portal Único de Acesso ao Ensino Superior' },
        { id: 'step-3', text: 'Acompanhar o resultado e providenciar a documentação' },
        { id: 'step-4', text: 'Comprovar as informações na faculdade escolhida' },
      ]
    }
  }
];

export const ROLE_MODELS = [
  {
    id: 1,
    name: 'Carlos Santos',
    location: { lat: -23.55, lng: -46.63, name: 'São Paulo, SP' },
    trajectory: 'Escola Pública → USP (Engenharia) → Trainee Itaú',
    quote: 'O primeiro passo é acreditar que o espaço universitário também é nosso.',
    avatar: 'https://i.pravatar.cc/150?u=carlos',
    background: 'Carlos cresceu na periferia da zona leste de São Paulo. Estudou a vida toda em escolas públicas e não tinha dinheiro para cursinho.',
    challenges: 'A maior dificuldade foi conciliar o trabalho como jovem aprendiz durante o dia com os estudos à noite e nos finais de semana.',
    opportunitiesHelped: ['Bolsa cursinho popular', 'Isenção ENEM', 'Programa de Trainee'],
    capitals: ['social', 'simbolico'],
    fullStory: 'A história do Carlos é um exemplo de resiliência. Sem referências na família (foi o primeiro a entrar na faculdade), ele descobriu o cursinho popular do seu bairro. Foram dois anos de tentativa até passar na Poli-USP. Na faculdade, usou os programas de permanência estudantil para se manter e hoje é líder de projetos em um grande banco.'
  },
  {
    id: 2,
    name: 'Juliana Silva',
    location: { lat: -12.97, lng: -38.50, name: 'Salvador, BA' },
    trajectory: 'Escola Pública → UFBA (Medicina) → Harvard Research',
    quote: 'Descobri as bolsas de iniciação científica no meu primeiro mês de faculdade.',
    avatar: 'https://i.pravatar.cc/150?u=juliana',
    background: 'Nascida no subúrbio ferroviário de Salvador, Juliana sempre sonhou em ser pesquisadora.',
    challenges: 'Falta de informação sobre como funcionavam as bolsas na universidade e dificuldades financeiras nos primeiros semestres.',
    opportunitiesHelped: ['SISU', 'Iniciação Científica (PIBIC)', 'Bolsa de Intercâmbio Santander'],
    capitals: ['social', 'simbolico'],
    fullStory: 'Juliana passou no SISU e, no primeiro dia de aula, procurou o diretório acadêmico para perguntar sobre pesquisa. Conseguiu uma bolsa PIBIC no segundo semestre. Seu foco a levou a publicar artigos e, posteriormente, a conseguir uma bolsa para um estágio de pesquisa em Harvard durante as férias.'
  },
  {
    id: 3,
    name: 'Marcos Almeida',
    location: { lat: -3.73, lng: -38.52, name: 'Fortaleza, CE' },
    trajectory: 'IFCE → Ciência da Computação → Google Engineer',
    quote: 'A internet foi minha maior biblioteca. Aprenda a buscar as oportunidades certas.',
    avatar: 'https://i.pravatar.cc/150?u=marcos',
    background: 'Marcos fez o ensino médio técnico no IFCE. Apaixonou-se por programação usando os computadores do laboratório da escola.',
    challenges: 'Não tinha computador em casa até os 17 anos. Estudava nos horários livres da escola.',
    opportunitiesHelped: ['Instituto Federal', 'Olimpíada Brasileira de Informática (OBI)', 'Bolsa Tech'],
    capitals: ['social', 'simbolico'],
    fullStory: 'Destacou-se na OBI, o que abriu portas para mentorias. Ao entrar na graduação, participou de maratonas de programação. Foi descoberto por recrutadores e hoje trabalha como engenheiro de software no Google, ajudando outros jovens do Ceará a seguirem o mesmo caminho.'
  }
];

export const CULTURE_EVENTS = [
  {
    id: 1,
    title: 'Visita Guiada MASP Gratuita',
    category: 'Museus',
    state: 'SP',
    city: 'São Paulo',
    date: 'Toda Terça-feira',
    description: 'O MASP tem entrada gratuita todas as terças-feiras e a primeira quinta-feira do mês. Amplie seu capital cultural explorando arte clássica e contemporânea.',
    fullDescription: 'O Museu de Arte de São Paulo Assis Chateaubriand (MASP) oferece entrada gratuita semanalmente. A visitação inclui acesso ao acervo permanente, famoso pelos cavaletes de vidro de Lina Bo Bardi, e às exposições temporárias. É uma excelente oportunidade para estudantes entrarem em contato com a arte mundial.',
    whoCan: 'Entrada livre para todos os públicos.',
    access: 'Presencial - Retire ingresso online ou na bilheteria',
    link: 'https://masp.org.br',
    capitals: ['cultural'],
    image: 'https://images.unsplash.com/photo-1572945763079-0db7cd7bbbe7?w=500&q=80',
  },
  {
    id: 2,
    title: 'Curso de História da Arte 101',
    category: 'Cursos e Workshops',
    state: 'Online',
    city: 'Online',
    date: 'Sempre disponível',
    description: 'Curso introdutório gratuito no YouTube sobre os principais movimentos artísticos. Essencial para repertório de redação do ENEM.',
    fullDescription: 'Uma série de videoaulas que cobrem desde a arte rupestre até a arte contemporânea. Ideal para quem quer construir um repertório sólido para a redação do ENEM ou simplesmente apreciar arte de forma mais crítica.',
    whoCan: 'Qualquer pessoa com acesso à internet.',
    access: 'Online - YouTube',
    link: 'https://youtube.com',
    capitals: ['cultural'],
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=500&q=80',
  },
  {
    id: 3,
    title: 'Festival de Cinema e Direitos Humanos',
    category: 'Cinema/Filmes',
    state: 'RS',
    city: 'Porto Alegre',
    date: 'Dezembro 2026',
    description: 'Exibição gratuita de documentários e filmes que debatem sociedade, cidadania e direitos básicos.',
    fullDescription: 'Um festival anual que exibe curtas e longas metragens premiados focados em questões sociais e direitos humanos. As sessões costumam ser seguidas de debates com diretores e especialistas.',
    whoCan: 'Classificação indicativa varia por filme.',
    access: 'Presencial (Cinemas parceiros)',
    link: 'https://exemplo.com',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&q=80',
    capitals: ['cultural'],
  },
  {
    id: 4,
    title: 'Feira do Livro Independente',
    category: 'Livros/Literatura',
    state: 'RJ',
    city: 'Rio de Janeiro',
    date: '15 a 20 de Julho',
    description: 'Encontro de editoras independentes, bate-papo com autores e distribuição de livros gratuitos para estudantes.',
    fullDescription: 'Evento literário focado na produção independente. Excelente para conhecer novos autores, participar de rodas de leitura e garantir livros sem custo apresentando carteirinha de estudante ou comprovante de matrícula da rede pública.',
    whoCan: 'Aberto ao público. Livros gratuitos para estudantes da rede pública.',
    access: 'Presencial',
    link: 'https://exemplo.com',
    image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=500&q=80',
    capitals: ['cultural', 'social'],
  }
];

export const EMOTIONAL_RESOURCES = [
  {
    id: 1,
    title: 'Plantão Psicológico Gratuito',
    location: 'Universidades Públicas',
    description: 'A maioria das universidades (como USP, UFRJ, UFBA) oferece atendimento psicológico gratuito para a comunidade feito por alunos supervisionados.',
    fullDescription: 'Os serviços-escola das universidades de Psicologia realizam acolhimento e plantão psicológico. É uma forma de acesso rápido e sem custo a profissionais em formação, com supervisão de professores doutores.',
    typeOfSupport: 'Atendimento Psicológico',
    whoCan: 'Comunidade em geral (algumas restrições de idade podem aplicar).',
    howToParticipate: 'Ligar para a clínica-escola da universidade mais próxima ou comparecer nos horários de plantão.',
    access: 'Presencial / Algumas universidades oferecem online',
    tags: ['Terapia', 'Gratuito'],
    capitals: ['emocional', 'simbolico'],
    link: 'https://exemplo.com'
  },
  {
    id: 2,
    title: 'Guia: Como lidar com a Ansiedade Pré-ENEM',
    location: 'Plataforma Hackeando',
    description: 'Exercícios práticos de respiração, organização e descompressão para não deixar o nervosismo atrapalhar seu desempenho.',
    fullDescription: 'Um material completo elaborado com psicólogos especialistas em aprendizagem, focado nas semanas que antecedem grandes provas. Inclui técnicas de aterramento (grounding) e higiene do sono.',
    typeOfSupport: 'Material Educativo / Autoajuda',
    whoCan: 'Todos os estudantes.',
    howToParticipate: 'Basta baixar o PDF ou acessar os áudios na plataforma.',
    access: 'Online (PDF / Áudio)',
    tags: ['Ansiedade', 'Estudos'],
    capitals: ['emocional', 'simbolico'],
    link: 'https://exemplo.com'
  },
  {
    id: 3,
    title: 'Mapa da Empatia (Projeto CVV)',
    location: 'Brasil',
    description: 'O Centro de Valorização da Vida realiza apoio emocional e prevenção do suicídio, atendendo voluntária e gratuitamente.',
    fullDescription: 'Atendimento sigiloso, sem julgamentos, 24 horas por dia. O serviço é prestado por voluntários treinados para ouvir quem está passando por momentos difíceis.',
    typeOfSupport: 'Apoio Emocional de Urgência',
    whoCan: 'Qualquer pessoa que precise conversar, 24h por dia.',
    howToParticipate: 'Ligar para o número 188 de qualquer telefone (ligação gratuita) ou acessar o chat.',
    access: 'Telefone 188 / Chat Online',
    tags: ['Urgência', 'Apoio'],
    capitals: ['emocional', 'simbolico'],
    link: 'https://cvv.org.br'
  }
];
