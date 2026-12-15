export default {
  meta: {
    title: "Rodrigo Simões · Desenvolvedor Full Stack",
    description:
      "Desenvolvedor full stack com experiência em ERPs, CRMs, aplicações web e integrações. Conheça meus cases, serviços e currículo.",
  },
  ui: {
    skip: "Pular para o conteúdo",
    menu: "Menu",
    language: "Idioma do site",
    download: "Baixar currículo",
    pdf: "Currículo em PDF",
    readCase: "Conhecer o case",
    back: "Voltar aos cases",
    contribution: "Minha contribuição",
    context: "O contexto",
    decisions: "Decisões e cuidados",
    evidence: "Como o trabalho foi validado",
    conceptual: "Representação conceitual",
    confidentiality:
      "Descrição de alto nível da minha contribuição. As ilustrações são conceituais; código, telas, dados e documentos internos não são reproduzidos.",
    code: "Ver código",
    visit: "Visitar site",
    source: "Código disponível no GitHub",
    notFound: "Página não encontrada.",
    notFoundText: "Este endereço não corresponde a uma página do portfólio.",
    home: "Voltar ao início",
    newTab: "abre em nova aba",
    localeName: "Português",
    alternateName: "English",
  },
  nav: {
    cases: "Cases",
    experience: "Experiência",
    services: "Serviços",
    contact: "Contato",
  },
  hero: {
    kicker: "Desenvolvedor Full Stack",
    title: ["Da interface à", "regra de negócio."],
    intro:
      "Sou Rodrigo Simões. Desenvolvo aplicações web, ERPs e integrações com JavaScript e TypeScript. Código com contexto, do problema à entrega.",
    recruiter: "Ver cases e currículo",
    client: "Tenho um projeto",
    availability: "Oportunidades CLT / PJ e projetos freelance",
    location: "Rio de Janeiro, Brasil · atuação remota",
    scroll: "Explore meu trabalho",
    terminal: "perfil.json",
    role: "Desenvolvedor Full Stack",
    focus: ["ERP & CRM", "APIs & integrações", "Aplicações web"],
    profileKeys: ["nome", "atuação", "stack", "foco", "base"],
    proof: "Experiência em produto e entrega",
  },
  caseSection: {
    label: "01 / Trabalho selecionado",
    title: "Além da tela, o problema resolvido.",
    intro:
      "Contribuições em produtos reais e entregas para clientes. O contexto, meu papel e as decisões por trás de cada trabalho.",
    additionalTitle: "Mais experiências em engenharia",
    additionalIntro: "Outras contribuições para explorar em mais detalhe.",
  },
  cases: [
    {
      slug: "resumable-registration",
      visual: "registration",
      category: "Experiência profissional · contribuição em equipe",
      title: "Um cadastro que continua de onde parou.",
      summary:
        "Fluxo de cadastro retomável, com tentativas idempotentes, testes e documentação de recuperação.",
      tags: ["Cadastro em etapas", "Retomada", "Idempotência"],
      steps: ["Iniciar", "Interromper", "Retomar"],
      context:
        "Um cadastro pode ser interrompido antes da conclusão. Contribuí em equipe para um fluxo que permitisse continuar o processo.",
      contribution: [
        "Desenvolvi com o time o fluxo de retomada de cadastros interrompidos.",
        "Trabalhei com tentativas idempotentes para permitir novas tentativas sem repetir os efeitos da operação.",
        "Contribuí com testes e um guia de recuperação.",
      ],
      decisions: [
        "Tratar a interrupção como parte possível do fluxo de uso.",
        "Considerar a repetição de operações no desenho da recuperação.",
        "Documentar o caminho de recuperação para apoiar manutenção e operação.",
      ],
      evidence: [
        "Testes do fluxo e das tentativas de recuperação.",
        "Guia de recuperação como parte da entrega.",
      ],
    },
    {
      slug: "classification-migration",
      visual: "migration",
      category: "Experiência profissional · contribuição em equipe",
      title: "Migrar classificações sem perder o contexto.",
      summary:
        "Migração de labels para tags com simulação, backfill, checagem de duplicidades e atenção aos fluxos legados.",
      tags: ["Migração de dados", "Backfill", "Compatibilidade"],
      steps: ["Simular", "Migrar", "Validar"],
      context:
        "Uma mudança no modelo de classificação exige considerar os dados existentes e os fluxos que dependem deles.",
      contribution: [
        "Implementei e documentei uma migração de labels para tags.",
        "Trabalhei com simulação, backfill e checagem de duplicidades.",
        "Considerei a compatibilidade com os fluxos legados.",
      ],
      decisions: [
        "Simular a migração antes de aplicar alterações.",
        "Verificar duplicidades durante a transição.",
        "Considerar consumidores que ainda dependem do modelo anterior.",
      ],
      evidence: [
        "Simulação da migração e checagem de duplicidades.",
        "Documentação da mudança e consideração dos fluxos legados.",
      ],
    },
    {
      slug: "checkout-recovery",
      visual: "integrations",
      category: "Experiência profissional · contribuição em equipe",
      title: "Recuperar o checkout com reconciliação.",
      summary:
        "Contribuição para recuperação de checkout com Stripe, conciliando pagamentos com webhooks e histórico de faturas.",
      tags: ["Stripe", "Webhooks", "Reconciliação"],
      steps: ["Evento", "Reconciliação", "Estado"],
      context:
        "A recuperação de um checkout exige considerar as informações de pagamento disponíveis no provedor.",
      contribution: [
        "Colaborei na recuperação do checkout com Stripe.",
        "Trabalhei na conciliação de pagamentos com webhooks.",
        "Considerei o histórico de faturas durante a recuperação.",
      ],
      decisions: [
        "Conciliar o estado do pagamento com informações do provedor.",
        "Considerar webhooks no acompanhamento do pagamento.",
        "Usar o histórico de faturas como fonte de conferência.",
      ],
      evidence: [
        "Conciliação com webhooks no trabalho de recuperação.",
        "Conferência com histórico de faturas.",
      ],
    },
    {
      slug: "just-cold-air",
      visual: "website",
      category: "Freelance · entrega para cliente",
      title: "Just Cold Air: criação e atualização completa.",
      summary:
        "Criação e atualização do site de uma empresa de ar-condicionado na Flórida, com apresentação de serviços e caminhos para orçamento e contato.",
      tags: ["Site institucional", "Responsivo", "Freelance"],
      steps: ["Negócio", "Serviços", "Contato"],
      url: "https://justcoldair.com",
      context:
        "A Just Cold Air precisava apresentar seus serviços de ar-condicionado para clientes na Flórida, nos Estados Unidos.",
      contribution: [
        "Criei o site institucional e fiz a atualização completa da versão atual.",
        "Organizei a apresentação da empresa, os serviços e os canais de contato.",
        "Implementei páginas de serviços e chamadas para solicitação de orçamento.",
      ],
      decisions: [
        "Separar as informações institucionais das páginas específicas de serviço.",
        "Organizar a apresentação dos serviços e o acesso ao contato.",
        "Manter a leitura e a navegação acessíveis em dispositivos móveis.",
      ],
      evidence: [
        "Versão atual publicada em justcoldair.com.",
        "Retorno da cliente publicado no portfólio anterior.",
      ],
    },
    {
      slug: "resumable-import-export",
      visual: "data",
      category: "Experiência profissional · contribuição em equipe",
      title: "Importar dados com validação e continuidade.",
      summary:
        "Importação e exportação com progresso salvo, validação por linha e retentativas idempotentes.",
      tags: ["Importação / exportação", "Validação", "Progresso salvo"],
      steps: ["Validar", "Processar", "Acompanhar"],
      context:
        "Operações de importação e exportação precisam considerar dados inválidos e a possibilidade de novas tentativas.",
      contribution: [
        "Implementei fluxos de importação e exportação com progresso salvo.",
        "Trabalhei com validação por linha.",
        "Considerei retentativas idempotentes durante o processamento.",
      ],
      decisions: [
        "Validar dados por linha durante o processamento.",
        "Preservar informações de progresso.",
        "Considerar os efeitos de repetir uma operação.",
      ],
      evidence: [
        "Validação por linha nos fluxos implementados.",
        "Registro de progresso e retentativas idempotentes.",
      ],
    },
    {
      slug: "messaging-retries",
      visual: "messaging",
      category: "Experiência profissional · contribuição em equipe",
      title: "Mensageria com atenção às retentativas.",
      summary:
        "Canais de WhatsApp e SMS com controle de cotas e tratamento de respostas inconclusivas do provedor.",
      tags: ["Mensageria", "Retentativas", "Integrações"],
      steps: ["Enviar", "Conferir", "Retentar"],
      context:
        "Um provedor de comunicação pode impor cotas ou retornar uma resposta inconclusiva. O fluxo precisa considerar essas situações.",
      contribution: [
        "Implementei em equipe canais de WhatsApp e SMS.",
        "Trabalhei com retentativas no WhatsApp e controle de cotas.",
        "Documentei o desenho da integração de SMS.",
      ],
      decisions: [
        "Considerar cotas antes de repetir uma tentativa.",
        "Tratar respostas inconclusivas do provedor.",
        "Documentar o desenho da integração.",
      ],
      evidence: [
        "Tratamento de respostas inconclusivas e controle de cotas.",
        "Documentação da integração de SMS.",
      ],
    },
  ],
  challenges: {
    label: "Código para explorar",
    title: "Desafios técnicos",
    intro:
      "Uma leitura complementar do meu trabalho. Repositórios públicos para conhecer escolhas técnicas e implementação.",
    items: [
      {
        name: "BeTalent",
        type: "Back-end · API de pagamentos",
        description:
          "API multi-gateway com tentativas por prioridade, fallback e testes funcionais.",
        tags: ["AdonisJS", "TypeScript", "MySQL", "Japa"],
        url: "https://github.com/RodrigoSRC/TesteBeTalent",
      },
      {
        name: "Vituax",
        type: "Full stack · desafio técnico",
        description:
          "Desafio de gerenciamento de máquinas virtuais. A branch release reúne minha implementação.",
        tags: ["React", "TypeScript", "Node.js", "Prisma"],
        url: "https://github.com/RodrigoSRC/TestTecVix/tree/release",
      },
      {
        name: "Devnology",
        type: "Automação · crawler e extração de dados",
        description:
          "Coleta paginada de livros e exportação JSON/CSV, com persistência opcional em PostgreSQL. Inclui Playwright para conteúdo dinâmico e classificação opcional por IA.",
        tags: [
          "Node.js",
          "TypeScript",
          "Cheerio",
          "Playwright",
          "PostgreSQL",
          "Docker",
        ],
        url: "https://github.com/RodrigoSRC/TesteTraineeCrawler",
      },
      {
        name: "Gipyware",
        type: "Full stack · chat com IA local",
        description:
          "Chat com histórico de conversas em MySQL e IA local via LangChain e Ollama, incluindo uma ferramenta de busca na web.",
        tags: ["Next.js", "Prisma", "MySQL", "LangChain", "Ollama", "Docker"],
        url: "https://github.com/RodrigoSRC/fullstack-engineer-test",
      },
      {
        name: "AeroScan",
        type: "Full stack · triagem de ocorrências",
        description:
          "Triagem de ocorrências de drones com agrupamento de alertas, cálculo de prioridade e validação das transições de status.",
        tags: ["React", "NestJS", "MongoDB", "TanStack Query", "Zod", "Vitest"],
        url: "https://github.com/RodrigoSRC/testeAeroScan",
      },
      {
        name: "Cercle",
        type: "Back-end · pedidos e devoluções",
        description:
          "API em Go para listagem e devolução de itens, com validações e cancelamento idempotente. Implementação na branch feat/resale-cancel-order-item.",
        tags: ["Go", "Gin", "PostgreSQL", "sqlc", "DDD", "Clean Architecture"],
        url: "https://github.com/RodrigoSRC/test-devjr-fullstack-cercle/tree/feat/resale-cancel-order-item",
      },
    ],
  },
  experience: {
    label: "02 / Experiência",
    title: "Construir, colaborar, entregar.",
    intro:
      "Experiência com equipes remotas, revisão de código e contato direto com clientes.",
    items: [
      {
        company: "Gipyware",
        role: "Desenvolvedor Full Stack",
        date: "jul 2026 — dez 2026",
        description:
          "Desenvolvimento e manutenção de aplicações web e integrações. Colaboração em equipe, testes e documentação técnica.",
      },
      {
        company: "LQ Desenvolvimento de Sistemas",
        role: "Desenvolvedor Full Stack Júnior",
        date: "mar 2025 — mar 2026",
        description:
          "Aplicações web e mobile com NestJS, Next.js e React Native. Painéis administrativos, bancos de dados e comunicação em tempo real.",
      },
      {
        company: "Freelance",
        role: "Desenvolvedor Full Stack",
        date: "mar 2024 — presente",
        description:
          "Sites institucionais, landing pages e sistemas personalizados. Alinhamento de requisitos, acompanhamento e entrega diretamente com clientes.",
      },
    ],
    education: "Formação",
    degree: "Ciência da Computação · UniCesumar",
    degreeStatus: "Bacharelado em andamento",
    course: "Desenvolvimento Full Stack · Kenzie Academy Brasil",
    courseDate: "2023 — 2024",
    resumeTitle: "Meu currículo, no seu idioma.",
    resumeText:
      "Experiência, formação e competências em um PDF. As duas versões ficam sempre disponíveis.",
    skillsTitle: "Ferramentas que uso para construir",
    skills: [
      {
        title: "Interfaces",
        items: [
          "React",
          "Next.js",
          "TypeScript",
          "React Native",
          "TanStack Query",
          "React Hook Form",
        ],
      },
      {
        title: "APIs e dados",
        items: [
          "Node.js",
          "NestJS",
          "Go",
          "PostgreSQL",
          "MySQL",
          "MongoDB",
          "Prisma",
        ],
      },
      {
        title: "Qualidade e entrega",
        items: [
          "Jest",
          "Vitest",
          "Playwright",
          "Docker",
          "GitHub Actions",
          "GitLab CI/CD",
        ],
      },
      {
        title: "Integrações, automação e IA",
        items: [
          "Webhooks",
          "WebSockets",
          "LangChain",
          "Ollama",
          "Cheerio",
          "APIs de IA",
        ],
      },
    ],
  },
  services: {
    label: "03 / Para o seu negócio",
    title: "O que podemos construir juntos?",
    intro:
      "De uma página para apresentar sua empresa a um sistema para organizar sua operação. O escopo começa pela sua necessidade.",
    items: [
      {
        number: "01",
        title: "Sites e landing pages",
        description:
          "Apresente sua empresa, explique sua oferta e facilite o contato com seus clientes.",
        deliverables: "Sites institucionais · páginas de serviços · portfólios",
      },
      {
        number: "02",
        title: "Sistemas e painéis",
        description:
          "Organize cadastros, processos e informações em uma aplicação feita para sua rotina.",
        deliverables: "Aplicações web · painéis administrativos · ERP / CRM",
      },
      {
        number: "03",
        title: "APIs e integrações",
        description:
          "Conecte ferramentas e serviços que precisam trabalhar juntos no seu negócio.",
        deliverables: "Pagamentos · comunicação · automações",
      },
    ],
    processTitle: "Do primeiro contato à entrega",
    process: [
      "Entender a necessidade",
      "Definir escopo e etapas",
      "Desenvolver com acompanhamento",
      "Entregar e orientar",
    ],
    cta: "Conversar sobre meu projeto",
    quote:
      "Muito satisfeita com o resultado do trabalho. Fez exatamente o que eu estava esperando e precisando.",
    author: "Cátia Coelho",
    attribution: "Marketing · Just Cold Air",
  },
  contact: {
    label: "04 / Próximo passo",
    title: "Uma boa conversa é um começo.",
    intro:
      "Está contratando ou tem um projeto em mente? Me conte o contexto e o que você precisa construir.",
    email: "Enviar e-mail",
    whatsapp: "Conversar no WhatsApp",
    github: "Explorar meu GitHub",
    message:
      "Olá, Rodrigo! Vim pelo seu portfólio e gostaria de conversar sobre uma oportunidade ou projeto.",
    footer: "Rodrigo Simões · Desenvolvedor Full Stack",
    footerNote: "Interfaces claras. Soluções com contexto.",
  },
};
