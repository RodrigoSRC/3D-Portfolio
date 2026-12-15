export default {
  meta: {
    title: "Rodrigo Simões · Full Stack Developer",
    description:
      "Full stack developer experienced in ERP and CRM platforms, web applications and integrations. Explore my case studies, services and résumé.",
  },
  ui: {
    skip: "Skip to content",
    menu: "Menu",
    language: "Website language",
    download: "Download résumé",
    pdf: "Résumé PDF",
    readCase: "Explore case study",
    back: "Back to case studies",
    contribution: "My contribution",
    context: "The context",
    decisions: "Decisions and considerations",
    evidence: "How the work was validated",
    conceptual: "Conceptual illustration",
    confidentiality:
      "A high-level account of my contribution. Illustrations are conceptual; internal code, screens, data and documents are not reproduced.",
    code: "View code",
    visit: "Visit website",
    source: "Source available on GitHub",
    notFound: "Page not found.",
    notFoundText: "This address does not match a page in the portfolio.",
    home: "Back to home",
    newTab: "opens in a new tab",
    localeName: "English",
    alternateName: "Português",
  },
  nav: {
    cases: "Case studies",
    experience: "Experience",
    services: "Services",
    contact: "Contact",
  },
  hero: {
    kicker: "Full Stack Developer",
    title: ["From the interface", "to the business logic."],
    intro:
      "I’m Rodrigo Simões. I build web applications, ERP platforms and integrations with JavaScript and TypeScript. From understanding the problem to delivering the solution.",
    recruiter: "Explore work & résumé",
    client: "I have a project",
    availability: "Full-time, contract & freelance opportunities",
    location: "Rio de Janeiro, Brazil · working remotely",
    scroll: "Explore my work",
    terminal: "profile.json",
    role: "Full Stack Developer",
    focus: ["ERP & CRM", "APIs & integrations", "Web applications"],
    profileKeys: ["name", "role", "stack", "focus", "based_in"],
    proof: "Experience building products and delivering projects",
  },
  caseSection: {
    label: "01 / Selected work",
    title: "Beyond the screen, a problem solved.",
    intro:
      "Contributions to real products and client projects. The context, my role and the decisions behind the work.",
    additionalTitle: "More engineering experience",
    additionalIntro: "Further contributions to explore in more detail.",
  },
  cases: [
    {
      slug: "resumable-registration",
      visual: "registration",
      category: "Professional experience · team contribution",
      title: "Registration that picks up where it left off.",
      summary:
        "A resumable registration flow with idempotent retries, tests and recovery documentation.",
      tags: ["Multi-step registration", "Recovery", "Idempotency"],
      steps: ["Start", "Interrupt", "Resume"],
      context:
        "A registration can be interrupted before it is complete. I contributed to a team-built flow that lets users continue the process.",
      contribution: [
        "Co-developed a flow to resume interrupted registrations.",
        "Worked with idempotent retries so an operation can be attempted again without repeating its effects.",
        "Contributed tests and a recovery guide.",
      ],
      decisions: [
        "Treat interruption as a possible part of the user journey.",
        "Consider repeated operations when designing recovery.",
        "Document the recovery path to support maintenance and operations.",
      ],
      evidence: [
        "Tests for the flow and recovery attempts.",
        "A recovery guide delivered alongside the implementation.",
      ],
    },
    {
      slug: "classification-migration",
      visual: "migration",
      category: "Professional experience · team contribution",
      title: "Migrating classifications without losing context.",
      summary:
        "A label-to-tag migration with a dry run, backfill, duplicate checks and attention to legacy workflows.",
      tags: ["Data migration", "Backfill", "Compatibility"],
      steps: ["Simulate", "Migrate", "Validate"],
      context:
        "A change to a classification model needs to account for existing data and the workflows that depend on it.",
      contribution: [
        "Implemented and documented a label-to-tag migration.",
        "Worked with a dry run, backfill and duplicate checks.",
        "Considered compatibility with legacy workflows.",
      ],
      decisions: [
        "Simulate the migration before applying changes.",
        "Check for duplicates during the transition.",
        "Consider consumers that still rely on the previous model.",
      ],
      evidence: [
        "A migration dry run and duplicate checks.",
        "Documentation of the change and consideration of legacy workflows.",
      ],
    },
    {
      slug: "checkout-recovery",
      visual: "integrations",
      category: "Professional experience · team contribution",
      title: "Checkout recovery through reconciliation.",
      summary:
        "Contributed to Stripe checkout recovery, reconciling payments with webhooks and invoice history.",
      tags: ["Stripe", "Webhooks", "Reconciliation"],
      steps: ["Event", "Reconciliation", "State"],
      context:
        "Recovering a checkout requires considering payment information available from the provider.",
      contribution: [
        "Contributed to Stripe checkout recovery.",
        "Worked on payment reconciliation using webhooks.",
        "Considered invoice history during recovery.",
      ],
      decisions: [
        "Reconcile payment state with provider information.",
        "Consider webhooks when tracking payments.",
        "Use invoice history as a source for verification.",
      ],
      evidence: [
        "Reconciliation with webhooks in the recovery work.",
        "Verification using invoice history.",
      ],
    },
    {
      slug: "just-cold-air",
      visual: "website",
      category: "Freelance · client project",
      title: "Just Cold Air: from creation to a complete update.",
      summary:
        "Creation and update of a Florida air-conditioning company’s website, presenting services and clear paths to request a quote or get in touch.",
      tags: ["Corporate website", "Responsive", "Freelance"],
      steps: ["Business", "Services", "Contact"],
      url: "https://justcoldair.com",
      context:
        "Just Cold Air needed to present its air-conditioning services to customers in Florida, United States.",
      contribution: [
        "Created the corporate website and completed the update of its current version.",
        "Organized the company presentation, services and contact channels.",
        "Implemented service pages and calls to action for requesting a quote.",
      ],
      decisions: [
        "Separate company information from dedicated service pages.",
        "Organize the services and make contact information easy to find.",
        "Keep content and navigation accessible on mobile devices.",
      ],
      evidence: [
        "The current version is published at justcoldair.com.",
        "Client feedback published in the previous portfolio.",
      ],
    },
    {
      slug: "resumable-import-export",
      visual: "data",
      category: "Professional experience · team contribution",
      title: "Data imports with validation and continuity.",
      summary:
        "Import and export workflows with persisted progress, row-level validation and idempotent retries.",
      tags: ["Import / export", "Validation", "Persisted progress"],
      steps: ["Validate", "Process", "Track"],
      context:
        "Import and export operations need to account for invalid data and the possibility of retries.",
      contribution: [
        "Implemented import and export workflows with persisted progress.",
        "Worked with row-level validation.",
        "Considered idempotent retries during processing.",
      ],
      decisions: [
        "Validate individual rows during processing.",
        "Preserve progress information.",
        "Consider the effects of repeating an operation.",
      ],
      evidence: [
        "Row-level validation in the implemented workflows.",
        "Persisted progress and idempotent retries.",
      ],
    },
    {
      slug: "messaging-retries",
      visual: "messaging",
      category: "Professional experience · team contribution",
      title: "Messaging that accounts for retries.",
      summary:
        "WhatsApp and SMS channels with quota-aware retries and handling of inconclusive provider responses.",
      tags: ["Messaging", "Retries", "Integrations"],
      steps: ["Send", "Check", "Retry"],
      context:
        "A communication provider can impose quotas or return an inconclusive response. The flow needs to account for these situations.",
      contribution: [
        "Co-developed WhatsApp and SMS channels.",
        "Worked on WhatsApp retries and quota handling.",
        "Documented the SMS integration design.",
      ],
      decisions: [
        "Consider quotas before retrying an attempt.",
        "Handle inconclusive provider responses.",
        "Document the integration design.",
      ],
      evidence: [
        "Handling of inconclusive responses and quotas.",
        "SMS integration documentation.",
      ],
    },
  ],
  challenges: {
    label: "Explore the code",
    title: "Technical challenges",
    intro:
      "Another view of my work. Public repositories to explore technical choices and implementation.",
    items: [
      {
        name: "BeTalent",
        type: "Back-end · payment API",
        description:
          "A multi-gateway API with priority-based attempts, automatic fallback and functional tests.",
        tags: ["AdonisJS", "TypeScript", "MySQL", "Japa"],
        url: "https://github.com/RodrigoSRC/TesteBeTalent",
      },
      {
        name: "Vituax",
        type: "Full stack · technical challenge",
        description:
          "A virtual-machine management challenge. The release branch contains my implementation.",
        tags: ["React", "TypeScript", "Node.js", "Prisma"],
        url: "https://github.com/RodrigoSRC/TestTecVix/tree/release",
      },
      {
        name: "Devnology",
        type: "Automation · crawling and data extraction",
        description:
          "Paginated book scraping and JSON/CSV exports, with optional PostgreSQL persistence. Includes Playwright for dynamic content and optional AI classification.",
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
        type: "Full stack · local AI chat",
        description:
          "Chat with conversation history stored in MySQL and local AI through LangChain and Ollama, including a web search tool.",
        tags: ["Next.js", "Prisma", "MySQL", "LangChain", "Ollama", "Docker"],
        url: "https://github.com/RodrigoSRC/fullstack-engineer-test",
      },
      {
        name: "AeroScan",
        type: "Full stack · incident triage",
        description:
          "Drone incident triage with alert grouping, priority calculation and validation of status transitions.",
        tags: ["React", "NestJS", "MongoDB", "TanStack Query", "Zod", "Vitest"],
        url: "https://github.com/RodrigoSRC/testeAeroScan",
      },
      {
        name: "Cercle",
        type: "Back-end · orders and returns",
        description:
          "Go API for listing and returning order items, with validation and idempotent cancellation. Implementation in the feat/resale-cancel-order-item branch.",
        tags: ["Go", "Gin", "PostgreSQL", "sqlc", "DDD", "Clean Architecture"],
        url: "https://github.com/RodrigoSRC/test-devjr-fullstack-cercle/tree/feat/resale-cancel-order-item",
      },
    ],
  },
  experience: {
    label: "02 / Experience",
    title: "Build, collaborate, deliver.",
    intro:
      "Experience with remote teams, code reviews and direct collaboration with clients.",
    items: [
      {
        company: "Gipyware",
        role: "Full Stack Developer",
        date: "Jul 2026 — Dec 2026",
        description:
          "Development and maintenance of web applications and integrations. Team collaboration, testing and technical documentation.",
      },
      {
        company: "LQ Desenvolvimento de Sistemas",
        role: "Junior Full Stack Developer",
        date: "Mar 2025 — Mar 2026",
        description:
          "Web and mobile applications with NestJS, Next.js and React Native. Administration panels, databases and real-time communication.",
      },
      {
        company: "Freelance",
        role: "Full Stack Developer",
        date: "Mar 2024 — present",
        description:
          "Corporate websites, landing pages and custom systems. Requirements, progress updates and delivery directly with clients.",
      },
    ],
    education: "Education",
    degree: "Computer Science · UniCesumar",
    degreeStatus: "Bachelor’s degree in progress",
    course: "Full Stack Development · Kenzie Academy Brasil",
    courseDate: "2023 — 2024",
    resumeTitle: "My résumé, in your language.",
    resumeText:
      "Experience, education and skills in a PDF. Both language versions are always available.",
    skillsTitle: "Tools I build with",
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
        title: "APIs and data",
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
        title: "Quality and delivery",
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
        title: "Integrations, automation & AI",
        items: [
          "Webhooks",
          "WebSockets",
          "LangChain",
          "Ollama",
          "Cheerio",
          "AI APIs",
        ],
      },
    ],
  },
  services: {
    label: "03 / For your business",
    title: "What can we build together?",
    intro:
      "From a website that introduces your company to a system that organizes your operations. The scope starts with what you need.",
    items: [
      {
        number: "01",
        title: "Websites & landing pages",
        description:
          "Introduce your company, explain your offer and make it easy for customers to get in touch.",
        deliverables: "Corporate websites · service pages · portfolios",
      },
      {
        number: "02",
        title: "Applications & dashboards",
        description:
          "Organize records, processes and information in an application designed for your workflow.",
        deliverables: "Web applications · administration panels · ERP / CRM",
      },
      {
        number: "03",
        title: "APIs & integrations",
        description:
          "Connect the tools and services that need to work together in your business.",
        deliverables: "Payments · communication · automation",
      },
    ],
    processTitle: "From the first conversation to delivery",
    process: [
      "Understand the need",
      "Define scope and milestones",
      "Develop with progress updates",
      "Deliver and provide guidance",
    ],
    cta: "Let’s discuss my project",
    quote:
      "Very satisfied with the result. He delivered exactly what I was expecting and needed.",
    author: "Cátia Coelho",
    attribution: "Marketing · Just Cold Air",
  },
  contact: {
    label: "04 / Next step",
    title: "A good conversation is a start.",
    intro:
      "Hiring or planning a project? Tell me the context and what you need to build.",
    email: "Send an email",
    whatsapp: "Chat on WhatsApp",
    github: "Explore my GitHub",
    message:
      "Hi, Rodrigo! I found your portfolio and would like to discuss an opportunity or project.",
    footer: "Rodrigo Simões · Full Stack Developer",
    footerNote: "Clear interfaces. Solutions with context.",
  },
};
