import type { Locale } from './i18n';

export type TechId =
  | 'go'
  | 'typescript'
  | 'csharp'
  | 'java'
  | 'react'
  | 'astro'
  | 'postgresql'
  | 'redis'
  | 'sqlite'
  | 'docker'
  | 'kubernetes'
  | 'aws'
  | 'oci'
  | 'terraform'
  | 'github-actions'
  | 'ai-mcp';

export interface ProjectItem {
  id: string;
  name: string;
  status: 'privateBeta' | 'wip' | 'openSource' | 'archived';
  tagline: Record<Locale, string>;
  description: Record<Locale, string>;
  stack: string[];
  techIds: TechId[];
  repoUrl?: string;
  liveUrl?: string;
  featured: boolean;
  year: string;
}

export interface ExperienceItem {
  company: string;
  location: Record<Locale, string>;
  roles: Array<{
    title: string;
    period: Record<Locale, string>;
  }>;
  summary: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
  stack: string[];
}

export interface EducationItem {
  institution: string;
  degree: Record<Locale, string>;
  period: string;
}

export interface TechCatalogItem {
  id: TechId;
  label: string;
  articleKeywords: string[];
  workFallback?: { name: string; status: string };
}

export const SOCIAL_LINKS = {
  email: 'dev@pietrobondioli.com.br',
  linkedin: 'https://linkedin.com/in/pietrobondioli',
  github: 'https://github.com/pietrobondioli',
  repo: 'https://github.com/pietrobondioli/pietrobondioli.com.br',
  site: 'https://pietrobondioli.com.br',
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'quati',
    name: 'Quati',
    status: 'privateBeta',
    year: '2025 — 2026',
    featured: true,
    liveUrl: 'https://quati.cc',
    tagline: {
      en: 'AI-native personal knowledge & productivity platform',
      pt: 'Plataforma pessoal nativa de IA para conhecimento e produtividade',
      es: 'Plataforma personal nativa de IA para conocimiento y productividad',
    },
    description: {
      en: 'Built end-to-end with Go, PostgreSQL, and isolated per-user SQLite WAL + sqlite-vec databases. Ships across web (React 19), mobile (React Native / Expo), and desktop (Wails v3), featuring a multi-provider LangChain/LangGraph AI chat and a 24-tool OAuth 2.1/PKCE MCP server.',
      pt: 'Construída de ponta a ponta com Go, PostgreSQL e bancos SQLite WAL + sqlite-vec isolados por usuário. Roda na web (React 19), mobile (React Native / Expo) e desktop (Wails v3), com chat de IA multi-provedor em LangChain/LangGraph e servidor MCP de 24 ferramentas com OAuth 2.1/PKCE.',
      es: 'Construida de extremo a extremo con Go, PostgreSQL y bases SQLite WAL + sqlite-vec aisladas por usuario. Disponible en web (React 19), móvil (React Native / Expo) y escritorio (Wails v3), con chat de IA multiproveedor en LangChain/LangGraph y un servidor MCP de 24 herramientas con OAuth 2.1/PKCE.',
    },
    stack: [
      'Go',
      'PostgreSQL',
      'SQLite WAL',
      'sqlite-vec',
      'React 19',
      'Expo',
      'Wails v3',
      'LangGraph',
      'MCP',
    ],
    techIds: ['go', 'postgresql', 'sqlite', 'react', 'typescript', 'ai-mcp', 'github-actions'],
  },
  {
    id: 'tanoshi',
    name: 'Tanoshi',
    status: 'wip',
    year: '2026',
    featured: true,
    tagline: {
      en: 'Work-in-progress platform for structured workflows and calm UX',
      pt: 'Plataforma em desenvolvimento explorando fluxos estruturados e UX limpa',
      es: 'Plataforma en desarrollo que explora flujos estructurados y UX limpia',
    },
    description: {
      en: 'An active personal build focused on fast, uncluttered task and workflow orchestration, pairing strong keyboard ergonomics with disciplined visual hierarchy.',
      pt: 'Projeto pessoal em andamento focado em orquestração rápida e limpa de fluxos de trabalho, unindo ergonomia de teclado com hierarquia visual disciplinada.',
      es: 'Proyecto personal en progreso centrado en la orquestación rápida y clara de flujos de trabajo, combinando ergonomía de teclado con jerarquía visual disciplinada.',
    },
    stack: ['TypeScript', 'React', 'Product Design', 'WIP'],
    techIds: ['typescript', 'react'],
  },
  {
    id: 'randonamer',
    name: 'Randonamer',
    status: 'openSource',
    year: '2024',
    featured: true,
    repoUrl: 'https://github.com/pietrobondioli/randonamer',
    tagline: {
      en: 'Multi-language CLI slug generator powered by a Formal Grammar & Automata engine',
      pt: 'Gerador CLI multilíngue de slugs baseado em Gramática Formal e Autômatos',
      es: 'Generador CLI multilingüe de slugs basado en Gramática Formal y Autómatas',
    },
    description: {
      en: 'Generates memorable, grammatically coherent slugs in multiple languages using a custom formal grammar and finite-automata engine compiled to a single fast Go binary.',
      pt: 'Gera slugs memoráveis e gramaticalmente coerentes em múltiplos idiomas usando um motor próprio de gramática formal e autômatos finitos compilado em um único binário Go.',
      es: 'Genera slugs memorables y gramaticalmente coherentes en varios idiomas usando un motor propio de gramática formal y autómatas finitos compilado en un único binario Go.',
    },
    stack: ['Go', 'CLI', 'Formal Grammar', 'Automata'],
    techIds: ['go', 'github-actions'],
  },
  {
    id: 'brasil-interface',
    name: 'Brasil Interface',
    status: 'openSource',
    year: '2022 — 2024',
    featured: true,
    repoUrl: 'https://github.com/pietrobondioli/brasil-interface',
    tagline: {
      en: 'Typed Node.js / TypeScript library and CLI wrapping Brazilian public-data APIs',
      pt: 'Biblioteca e CLI em Node.js / TypeScript para APIs públicas brasileiras',
      es: 'Librería y CLI en Node.js / TypeScript para APIs públicas brasileñas',
    },
    description: {
      en: 'Unified, ergonomic wrapper and command-line tool around Brazilian public-data endpoints (CEP, CNPJ, banks, DDD, and more) with clean TypeScript types and predictable error handling.',
      pt: 'Wrapper tipado e CLI unificado para APIs de dados públicos do Brasil (CEP, CNPJ, bancos, DDD e outros), com contratos TypeScript limpos e tratamento previsível de erros.',
      es: 'Wrapper tipado y CLI unificado para APIs de datos públicos de Brasil (CEP, CNPJ, bancos, DDD y más), con tipos TypeScript claros y manejo predecible de errores.',
    },
    stack: ['TypeScript', 'Node.js', 'CLI', 'Open Data'],
    techIds: ['typescript', 'github-actions'],
  },
];

export const ARCHIVED_PROJECTS: ProjectItem[] = [
  {
    id: 'peepo-discord-bot',
    name: 'peepo-discord-bot',
    status: 'archived',
    year: '2021',
    featured: false,
    repoUrl: 'https://github.com/pietrobondioli/peepo-discord-bot',
    tagline: {
      en: 'Community Discord bot built during early Node.js exploration',
      pt: 'Bot de comunidade para Discord criado nos primeiros projetos com Node.js',
      es: 'Bot comunitario de Discord creado en mis primeros proyectos con Node.js',
    },
    description: {
      en: 'Early automation and entertainment bot for Discord servers written in JavaScript/Node.js.',
      pt: 'Bot de automação e interação para servidores do Discord escrito em JavaScript/Node.js.',
      es: 'Bot de automatización e interacción para servidores de Discord escrito en JavaScript/Node.js.',
    },
    stack: ['Node.js', 'Discord.js', 'JavaScript'],
    techIds: ['typescript'],
  },
  {
    id: 'legacy-nextjs-site',
    name: 'mywebsite-nextjs (v1)',
    status: 'archived',
    year: '2023 — 2025',
    featured: false,
    tagline: {
      en: 'Previous generation of pietrobondioli.com.br built with Next.js and Prisma',
      pt: 'Geração anterior do pietrobondioli.com.br feita com Next.js e Prisma',
      es: 'Versión anterior de pietrobondioli.com.br construida con Next.js y Prisma',
    },
    description: {
      en: 'Original database-backed blog and portfolio hosting the 56 trilingual articles that were migrated verbatim into this static Astro 5 architecture.',
      pt: 'Blog e portfólio original baseado em banco de dados que hospedava os 56 artigos trilíngues migrados integralmente para esta arquitetura estática em Astro 5.',
      es: 'Blog y portafolio original respaldado por base de datos que alojaba los 56 artículos trilingües migrados íntegramente a esta arquitectura estática en Astro 5.',
    },
    stack: ['Next.js', 'Prisma', 'SQLite', 'Tailwind'],
    techIds: ['react', 'typescript', 'sqlite'],
  },
];

export const TECH_CATALOG: TechCatalogItem[] = [
  { id: 'go', label: 'Go', articleKeywords: ['go ', 'golang'] },
  {
    id: 'typescript',
    label: 'TypeScript',
    articleKeywords: ['zustand', 'react', 'vite', 'debounce', 'vscode'],
  },
  {
    id: 'csharp',
    label: 'C# / .NET',
    articleKeywords: ['aspnet', 'asp.net', 'leetcode'],
    workFallback: { name: 'Take Blip', status: 'APIs' },
  },
  {
    id: 'java',
    label: 'Java / Spring',
    articleKeywords: ['spring', 'java'],
    workFallback: { name: 'Essencial Gestão Pública', status: 'Advisory' },
  },
  { id: 'react', label: 'React', articleKeywords: ['react', 'zustand', 'query'] },
  {
    id: 'astro',
    label: 'Astro',
    articleKeywords: [],
    workFallback: { name: 'pietrobondioli.com.br v2', status: 'This site' },
  },
  {
    id: 'postgresql',
    label: 'PostgreSQL',
    articleKeywords: ['postgres'],
    workFallback: { name: 'Syniti', status: 'Production' },
  },
  {
    id: 'redis',
    label: 'Redis',
    articleKeywords: ['redis'],
    workFallback: { name: 'Syniti', status: 'Production' },
  },
  { id: 'sqlite', label: 'SQLite', articleKeywords: ['sqlite', 'storage'] },
  { id: 'docker', label: 'Docker', articleKeywords: ['docker', 'nginx'] },
  {
    id: 'kubernetes',
    label: 'Kubernetes',
    articleKeywords: ['kubernetes', 'eks'],
    workFallback: { name: 'Syniti', status: 'AWS EKS' },
  },
  {
    id: 'aws',
    label: 'AWS',
    articleKeywords: ['aws'],
    workFallback: { name: 'Syniti', status: 'Production' },
  },
  {
    id: 'oci',
    label: 'OCI',
    articleKeywords: ['oci'],
    workFallback: { name: 'Essencial Gestão Pública', status: 'GitOps' },
  },
  {
    id: 'terraform',
    label: 'Terraform',
    articleKeywords: ['terraform'],
    workFallback: { name: 'Syniti & Essencial', status: 'IaC' },
  },
  { id: 'github-actions', label: 'GitHub Actions', articleKeywords: ['vscode', 'snippets'] },
  { id: 'ai-mcp', label: 'AI / MCP', articleKeywords: ['ai', 'mcp'] },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'Syniti',
    location: {
      en: 'Remote (US Company)',
      pt: 'Remoto (Empresa dos EUA)',
      es: 'Remoto (Empresa de EE. UU.)',
    },
    roles: [
      {
        title: 'Senior Software Engineer',
        period: {
          en: 'Mar 2025 — Present',
          pt: 'Mar 2025 — Atual',
          es: 'Mar 2025 — Actualidad',
        },
      },
      {
        title: 'Software Engineer III',
        period: {
          en: 'Mar 2024 — Mar 2025',
          pt: 'Mar 2024 — Mar 2025',
          es: 'Mar 2024 — Mar 2025',
        },
      },
    ],
    summary: {
      en: 'Core backend and distributed-systems engineering on enterprise data movement and cloud platform infrastructure in a remote English-speaking engineering organization.',
      pt: 'Engenharia backend e sistemas distribuídos em infraestrutura de movimentação de dados corporativos e plataforma cloud, atuando remotamente em inglês.',
      es: 'Ingeniería backend y sistemas distribuidos en infraestructura de movimiento de datos empresariales y plataforma cloud, trabajando remotamente en inglés.',
    },
    highlights: {
      en: [
        'Built and scaled a multi-provider CDC engine supporting 14+ sources and targets.',
        'Designed an outbound-HTTPS edge relay for reliable connectivity through restricted customer networks.',
        'Architected an event-sourced progress API powered by Go, PostgreSQL, Redis, and SSE.',
        'Overhauled PR CI pipelines, cutting validation runtime by 64%.',
        'Drove AI-assisted engineering workflows and team enablement across delivery squads.',
        'Delivered a 13-provider cloud storage layer, shared connector packages, and Terraform / AWS EKS infrastructure.',
      ],
      pt: [
        'Construiu e escalou um motor de CDC multi-provedor com suporte a 14+ origens e destinos.',
        'Projetou um edge relay HTTPS de saída para conectividade confiável através de redes restritas.',
        'Arquitetou uma API de progresso event-sourced com Go, PostgreSQL, Redis e SSE.',
        'Reestruturou pipelines de CI em PRs, reduzindo o tempo de execução em 64%.',
        'Liderou fluxos de engenharia assistida por IA e capacitação técnica entre times.',
        'Entregou camada de storage cloud com 13 provedores, pacotes compartilhados de conectores e infraestrutura Terraform / AWS EKS.',
      ],
      es: [
        'Construyó y escaló un motor CDC multiproveedor compatible con 14+ orígenes y destinos.',
        'Diseñó un edge relay HTTPS saliente para conectividad confiable en redes restringidas.',
        'Arquitectó una API de progreso event-sourced con Go, PostgreSQL, Redis y SSE.',
        'Rediseñó pipelines de CI en PRs, reduciendo el tiempo de ejecución en un 64%.',
        'Impulsó flujos de ingeniería asistida por IA y habilitación técnica para los equipos.',
        'Entregó una capa de almacenamiento cloud con 13 proveedores, paquetes compartidos de conectores e infraestructura Terraform / AWS EKS.',
      ],
    },
    stack: ['Go', 'PostgreSQL', 'Redis', 'SSE', 'AWS EKS', 'Terraform', 'CDC', 'CI/CD'],
  },
  {
    company: 'Take Blip',
    location: {
      en: 'Brazil',
      pt: 'Brasil',
      es: 'Brasil',
    },
    roles: [
      {
        title: 'Software Engineer',
        period: {
          en: 'Mar 2023 — Mar 2024',
          pt: 'Mar 2023 — Mar 2024',
          es: 'Mar 2023 — Mar 2024',
        },
      },
      {
        title: 'Junior Software Engineer',
        period: {
          en: 'May 2021 — Mar 2023',
          pt: 'Mai 2021 — Mar 2023',
          es: 'May 2021 — Mar 2023',
        },
      },
    ],
    summary: {
      en: 'Engineered high-throughput REST APIs, enterprise conversational integrations, and internal developer experience tooling for global brands.',
      pt: 'Desenvolvimento de APIs REST de alta vazão, integrações corporativas e ferramentas internas de Developer Experience para marcas globais.',
      es: 'Desarrollo de APIs REST de alto rendimiento, integraciones empresariales y herramientas internas de Developer Experience para marcas globales.',
    },
    highlights: {
      en: [
        'Built and maintained high-throughput REST APIs serving Dell, Netflix, Nestlé, Vale, and Petrobrás.',
        'Delivered 60+ production integrations with external CRMs, ERPs, and payment/identity services.',
        'Created internal DX tooling adopted by 20+ engineering teams.',
        'Mentored junior developers on testing, code reviews, and architecture habits.',
      ],
      pt: [
        'Desenvolveu e manteve APIs REST de alta vazão para Dell, Netflix, Nestlé, Vale e Petrobrás.',
        'Entregou mais de 60 integrações em produção com CRMs, ERPs e serviços externos.',
        'Criou ferramentas internas de DX adotadas por mais de 20 times de engenharia.',
        'Mentorou desenvolvedores juniores em testes, code reviews e boas práticas de arquitetura.',
      ],
      es: [
        'Desarrolló y mantuvo APIs REST de alto rendimiento para Dell, Netflix, Nestlé, Vale y Petrobrás.',
        'Entregó más de 60 integraciones en producción con CRMs, ERPs y servicios externos.',
        'Creó herramientas internas de DX adoptadas por más de 20 equipos de ingeniería.',
        'Mentorizó a desarrolladores junior en testing, code reviews y arquitectura.',
      ],
    },
    stack: ['C# / .NET', 'Node.js', 'TypeScript', 'REST APIs', 'React', 'Azure', 'DX Tooling'],
  },
  {
    company: 'Essencial Gestão Pública',
    location: {
      en: 'Remote (Brazil · Part-Time Technical Consultant)',
      pt: 'Remoto (Brasil · Consultoria Técnica Meio Período)',
      es: 'Remoto (Brasil · Consultoría Técnica Tiempo Parcial)',
    },
    roles: [
      {
        title: 'Full Stack Developer',
        period: {
          en: 'Oct 2021 — Present (after-hours advisory)',
          pt: 'Out 2021 — Atual (consultoria fora do expediente)',
          es: 'Oct 2021 — Actualidad (asesoría fuera de horario)',
        },
      },
    ],
    summary: {
      en: 'Ongoing after-hours technical advisory driving platform modernization, AI workflows, and cloud GitOps infrastructure for public-sector software.',
      pt: 'Consultoria técnica contínua fora do expediente conduzindo modernização de plataforma, fluxos com IA e infraestrutura GitOps na nuvem para gestão pública.',
      es: 'Asesoría técnica continua fuera de horario impulsando modernización de plataforma, flujos de IA e infraestructura GitOps en la nube para gestión pública.',
    },
    highlights: {
      en: [
        'Modernized core stack from Java 8 -> 21, Spring Boot 2.4 -> 3.5, Camunda 7.8 -> 7.23, and React 18 / Vite 7.',
        'Implemented a governed assistant built with Spring AI and the OpenAI Responses API.',
        'Established OCI + Cloudflare Terraform GitOps delivery and an Admin control plane.',
      ],
      pt: [
        'Modernizou a stack principal: Java 8 -> 21, Spring Boot 2.4 -> 3.5, Camunda 7.8 -> 7.23 e React 18 / Vite 7.',
        'Implementou um assistente governado usando Spring AI e OpenAI Responses API.',
        'Estruturou entrega GitOps com Terraform em OCI + Cloudflare e painel administrativo.',
      ],
      es: [
        'Modernizó el stack principal: Java 8 -> 21, Spring Boot 2.4 -> 3.5, Camunda 7.8 -> 7.23 y React 18 / Vite 7.',
        'Implementó un asistente gobernado con Spring AI y la OpenAI Responses API.',
        'Estableció entrega GitOps con Terraform en OCI + Cloudflare y un plano de control administrativo.',
      ],
    },
    stack: [
      'Java 21',
      'Spring Boot 3.5',
      'Camunda 7.23',
      'Spring AI',
      'React 18',
      'Vite 7',
      'OCI',
      'Terraform',
    ],
  },
  {
    company: 'Independent Freelance',
    location: {
      en: 'Brazil',
      pt: 'Brasil',
      es: 'Brasil',
    },
    roles: [
      {
        title: 'Freelance Web Developer',
        period: {
          en: 'Jan 2020 — Apr 2021',
          pt: 'Jan 2020 — Abr 2021',
          es: 'Ene 2020 — Abr 2021',
        },
      },
    ],
    summary: {
      en: 'Designed and shipped custom web applications end-to-end for small and medium businesses.',
      pt: 'Projeto e entrega ponta a ponta de aplicações web sob medida para pequenas e médias empresas.',
      es: 'Diseño y entrega integral de aplicaciones web a medida para pequeñas y medianas empresas.',
    },
    highlights: {
      en: [
        'Built business apps with Node.js, Express, React, and Firebase from scoping through deployment.',
      ],
      pt: [
        'Construiu aplicações de negócio com Node.js, Express, React e Firebase do levantamento ao deploy.',
      ],
      es: [
        'Construyó aplicaciones de negocio con Node.js, Express, React y Firebase desde el diseño hasta el despliegue.',
      ],
    },
    stack: ['Node.js', 'Express', 'React', 'Firebase'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Universidade Presbiteriana Mackenzie',
    degree: {
      en: 'BTech, System Analysis and Development',
      pt: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
      es: 'Grado Tecnológico en Análisis y Desarrollo de Sistemas',
    },
    period: '2023 — 2026',
  },
];

export const SKILLS_GROUPS: Array<{
  label: Record<Locale, string>;
  items: Array<{ id: TechId; name: string }>;
}> = [
  {
    label: {
      en: 'Backend & Distributed',
      pt: 'Backend & Distribuídos',
      es: 'Backend y Distribuidos',
    },
    items: [
      { id: 'go', name: 'Go' },
      { id: 'typescript', name: 'TypeScript' },
      { id: 'java', name: 'Java 21 / Spring Boot' },
      { id: 'csharp', name: 'C# / .NET' },
      { id: 'postgresql', name: 'PostgreSQL' },
      { id: 'redis', name: 'Redis' },
      { id: 'sqlite', name: 'SQLite WAL' },
    ],
  },
  {
    label: {
      en: 'Frontend & Cross-Platform',
      pt: 'Frontend & Multiplataforma',
      es: 'Frontend y Multiplataforma',
    },
    items: [
      { id: 'react', name: 'React 19' },
      { id: 'astro', name: 'Astro 5' },
      { id: 'typescript', name: 'Vite / Tailwind' },
      { id: 'react', name: 'Expo / Wails v3' },
    ],
  },
  {
    label: { en: 'Cloud, Infra & AI', pt: 'Cloud, Infra & IA', es: 'Cloud, Infra e IA' },
    items: [
      { id: 'docker', name: 'Docker' },
      { id: 'kubernetes', name: 'AWS EKS' },
      { id: 'aws', name: 'AWS' },
      { id: 'oci', name: 'OCI' },
      { id: 'terraform', name: 'Terraform' },
      { id: 'github-actions', name: 'GitHub Actions' },
      { id: 'ai-mcp', name: 'LangGraph / MCP' },
    ],
  },
];
