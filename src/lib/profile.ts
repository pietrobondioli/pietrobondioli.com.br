import type { Locale } from './i18n';

export type TechId =
  | 'csharp'
  | 'go'
  | 'typescript'
  | 'javascript'
  | 'java'
  | 'sql'
  | 'python'
  | 'dotnet'
  | 'nodejs'
  | 'spring-boot'
  | 'cdc'
  | 'event-sourcing'
  | 'microservices'
  | 'rest-apis'
  | 'graphql'
  | 'sse'
  | 'temporal'
  | 'kafka'
  | 'rabbitmq'
  | 'redis'
  | 'mcp'
  | 'langchain'
  | 'langgraph'
  | 'spring-ai'
  | 'openai'
  | 'react'
  | 'nextjs'
  | 'astro'
  | 'vite'
  | 'tailwindcss'
  | 'postgresql'
  | 'sql-server'
  | 'mysql'
  | 'mongodb'
  | 'dynamodb'
  | 'sqlite'
  | 's3-storage'
  | 'aws'
  | 'oci'
  | 'kubernetes'
  | 'docker'
  | 'terraform'
  | 'istio'
  | 'opentelemetry'
  | 'prometheus'
  | 'grafana'
  | 'github-actions'
  | 'azure-devops'
  | 'playwright'
  | 'cypress'
  | 'testcontainers';

export type BrandKind = 'syniti' | 'take-blip' | 'essencial' | 'freelance' | 'mackenzie';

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

export interface ExperienceHighlight {
  title: string;
  detail: string;
}

export interface ExperienceItem {
  company: string;
  brandKind: BrandKind;
  location: Record<Locale, string>;
  roles: Array<{
    title: string;
    period: Record<Locale, string>;
  }>;
  summary: Record<Locale, string>;
  highlights: Record<Locale, ExperienceHighlight[]>;
  stack: string[];
}

export interface EducationItem {
  institution: string;
  brandKind: BrandKind;
  degree: Record<Locale, string>;
  period: string;
}

export interface TechCatalogItem {
  id: TechId;
  label: string;
  articleKeywords: string[];
  workFallback?: { name: string; status: string };
}

export interface TechCategoryGroup {
  id: string;
  label: Record<Locale, string>;
  items: TechCatalogItem[];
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
      en: 'Personal organizer for notes, tasks, boards, calendars, trackers, and canvases',
      pt: 'Organizador pessoal de notas, tarefas, quadros, calendários, trackers e canvases',
      es: 'Organizador personal de notas, tareas, tableros, calendarios, trackers y lienzos',
    },
    description: {
      en: 'Quati is a personal organizer for notes, tasks, boards, calendars, trackers, and canvases, with a web app, an Android capture app, and a CLI. It works fully without AI, and when you connect an AI agent (built-in assistant or your own through MCP) the agent proposes changes that you review before anything is saved.',
      pt: 'Quati é um organizador pessoal para notas, tarefas, quadros, calendários, trackers e canvases, com app web, app Android de captura e CLI. Funciona totalmente sem IA e, quando você conecta um agente de IA (assistente integrado ou o seu próprio via MCP), o agente propõe mudanças que você revisa antes de qualquer alteração ser salva.',
      es: 'Quati es un organizador personal para notas, tareas, tableros, calendarios, trackers y lienzos, con app web, app Android de captura y CLI. Funciona completamente sin IA y, cuando conectas un agente de IA (asistente integrado o el tuyo mediante MCP), el agente propone cambios que revisas antes de guardar nada.',
    },
    stack: ['Go', 'PostgreSQL', 'React', 'TypeScript', 'TanStack', 'MCP'],
    techIds: ['go', 'postgresql', 'react', 'typescript', 'mcp', 'sqlite', 'github-actions'],
  },
  {
    id: 'tanoshi',
    name: 'Tanoshi',
    status: 'wip',
    year: '2026',
    featured: true,
    tagline: {
      en: 'Immersion-first language learning web app and browser extension',
      pt: 'Aplicação web e extensão de navegador para aprendizado de idiomas por imersão',
      es: 'Aplicación web y extensión de navegador para aprender idiomas por inmersión',
    },
    description: {
      en: 'Tanoshi is an immersion-first language learning web app and browser extension built for self-directed learners studying from real-world content instead of scripted lessons. It cuts the friction out of reading and sentence mining by pairing inline dictionary lookups and per-word vocabulary tracking with spaced-repetition (FSRS) flashcards, contextual explanations, audio, and opt-in immersion time tracking.',
      pt: 'Tanoshi é uma aplicação web e extensão de navegador focada em imersão para quem estuda idiomas com conteúdo real em vez de lições roteirizadas. Reduz o atrito da leitura e da mineração de frases ao unir dicionário inline e acompanhamento de vocabulário palavra por palavra com flashcards de repetição espaçada (FSRS), explicações contextuais, áudio e controle opcional do tempo de imersão.',
      es: 'Tanoshi es una aplicación web y extensión de navegador centrada en la inmersión para quienes aprenden idiomas con contenido real en lugar de lecciones guiadas. Elimina la fricción al leer y minar frases combinando búsquedas en diccionario en línea y seguimiento de vocabulario por palabra con tarjetas de repetición espaciada (FSRS), explicaciones contextuales, audio y seguimiento opcional del tiempo de inmersión.',
    },
    stack: ['TypeScript', 'React', 'Bun', 'Hono', 'PostgreSQL', 'WXT'],
    techIds: ['typescript', 'react', 'postgresql'],
  },
  {
    id: 'brasil-interface',
    name: 'Brasil Interface',
    status: 'openSource',
    year: '2022 — 2026',
    featured: true,
    repoUrl: 'https://github.com/pietrobondioli/brasil-interface',
    tagline: {
      en: 'Multi-language monorepo of Brazilian data utilities and public API clients',
      pt: 'Monorepo multilíngue de utilitários de dados brasileiros e clientes de APIs públicas',
      es: 'Monorepo multilingüe de utilidades de datos brasileños y clientes de APIs públicas',
    },
    description: {
      en: 'A clean-slate rebuild of brasil-interface as a multi-language monorepo of Brazilian data utilities (CPF/CNPJ, CEP, boletos, plates, phone numbers, and more) with one shared spec implemented across 10 languages: TypeScript, Python, Java, PHP, C#, Go, Rust, Ruby, Dart, and Elixir. Every rule cites its official source with real-document test vectors, key algorithms are proven in Lean, and it ships a Rust CLI, an MCP server, and clients for public Brazilian APIs — growing next into gov.br login, Pix charges, and NFS-e.',
      pt: 'Uma reconstrução do zero do brasil-interface como um monorepo multilíngue de utilitários de dados brasileiros (CPF/CNPJ, CEP, boletos, placas, telefones e mais) com uma especificação única implementada em 10 linguagens: TypeScript, Python, Java, PHP, C#, Go, Rust, Ruby, Dart e Elixir. Cada regra cita sua fonte oficial com vetores de teste reais, algoritmos-chave são provados em Lean e o projeto entrega CLI em Rust, servidor MCP e clientes para APIs públicas brasileiras — evoluindo para login gov.br, cobranças Pix e NFS-e.',
      es: 'Una reconstrucción desde cero de brasil-interface como monorepo multilingüe de utilidades de datos brasileños (CPF/CNPJ, CEP, boletos, matrículas, teléfonos y más) con una especificación compartida implementada en 10 lenguajes: TypeScript, Python, Java, PHP, C#, Go, Rust, Ruby, Dart y Elixir. Cada regla cita su fuente oficial con vectores de prueba reales, los algoritmos clave se demuestran en Lean y ofrece una CLI en Rust, un servidor MCP y clientes para APIs públicas brasileñas — avanzando hacia login gov.br, cobros Pix y NFS-e.',
    },
    stack: ['TypeScript', 'Rust', 'Multi-language monorepo', 'MCP', 'Lean', 'AI agents'],
    techIds: ['typescript', 'python', 'java', 'csharp', 'go', 'mcp', 'github-actions'],
  },
  {
    id: 'randonamer',
    name: 'Randonamer',
    status: 'openSource',
    year: '2024',
    featured: true,
    repoUrl: 'https://github.com/pietrobondioli/randonamer',
    tagline: {
      en: 'Go CLI that generates random slug-style names from JSON grammars',
      pt: 'CLI em Go que gera nomes aleatórios no estilo slug a partir de gramáticas JSON',
      es: 'CLI en Go que genera nombres aleatorios estilo slug desde gramáticas JSON',
    },
    description: {
      en: 'A Go CLI that generates random slug-style names from JSON grammars, with each language (pt-BR, English) modeled as a plain data folder.',
      pt: 'Uma CLI em Go que gera nomes aleatórios no estilo slug a partir de gramáticas JSON, com cada idioma (pt-BR, inglês) modelado como uma pasta simples de dados.',
      es: 'Una CLI en Go que genera nombres aleatorios estilo slug a partir de gramáticas JSON, con cada idioma (pt-BR, inglés) modelado como una carpeta simple de datos.',
    },
    stack: ['Go', 'CLI', 'Cobra', 'Grammars'],
    techIds: ['go', 'github-actions'],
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
      en: 'Early automation and entertainment bot for Discord servers written in JavaScript and Node.js.',
      pt: 'Bot de automação e interação para servidores do Discord escrito em JavaScript e Node.js.',
      es: 'Bot de automatización e interacción para servidores de Discord escrito en JavaScript y Node.js.',
    },
    stack: ['Node.js', 'Discord.js', 'JavaScript'],
    techIds: ['nodejs', 'javascript'],
  },
  {
    id: 'legacy-nextjs-site',
    name: 'mywebsite-nextjs',
    status: 'archived',
    year: '2023 — 2025',
    featured: false,
    tagline: {
      en: 'Previous generation of pietrobondioli.com.br built with Next.js and Prisma',
      pt: 'Geração anterior do pietrobondioli.com.br feita com Next.js e Prisma',
      es: 'Versión anterior de pietrobondioli.com.br construida con Next.js y Prisma',
    },
    description: {
      en: 'Original database-backed blog and portfolio hosting the 56 trilingual articles that were migrated verbatim into this static Astro site.',
      pt: 'Blog e portfólio original baseado em banco de dados que hospedava os 56 artigos trilíngues migrados integralmente para este site estático em Astro.',
      es: 'Blog y portafolio original respaldado por base de datos que alojaba los 56 artículos trilingües migrados íntegramente a este sitio estático en Astro.',
    },
    stack: ['Next.js', 'Prisma', 'SQLite', 'Tailwind CSS'],
    techIds: ['nextjs', 'react', 'typescript', 'sqlite', 'tailwindcss'],
  },
];

export const TECH_STACK_GROUPS: TechCategoryGroup[] = [
  {
    id: 'languages',
    label: { en: 'Languages', pt: 'Linguagens', es: 'Lenguajes' },
    items: [
      {
        id: 'csharp',
        label: 'C#',
        articleKeywords: ['aspnet', 'asp.net', 'leetcode'],
        workFallback: { name: 'Syniti & Take Blip', status: 'Production' },
      },
      { id: 'go', label: 'Go', articleKeywords: ['go ', 'golang'] },
      {
        id: 'typescript',
        label: 'TypeScript',
        articleKeywords: ['zustand', 'react', 'vite', 'debounce', 'vscode'],
      },
      {
        id: 'javascript',
        label: 'JavaScript',
        articleKeywords: ['cors', 'debounce', 'react', 'vite'],
      },
      {
        id: 'java',
        label: 'Java',
        articleKeywords: ['java', 'spring'],
        workFallback: { name: 'Essencial Gestão Pública', status: 'Advisory' },
      },
      {
        id: 'sql',
        label: 'SQL',
        articleKeywords: ['sql', 'postgres'],
        workFallback: { name: 'Syniti & Quati', status: 'Production' },
      },
      { id: 'python', label: 'Python', articleKeywords: ['python'] },
    ],
  },
  {
    id: 'backend',
    label: {
      en: 'Backend & Distributed Systems',
      pt: 'Backend & Sistemas Distribuídos',
      es: 'Backend y Sistemas Distribuidos',
    },
    items: [
      {
        id: 'dotnet',
        label: '.NET',
        articleKeywords: ['aspnet', 'asp.net'],
        workFallback: { name: 'Syniti & Take Blip', status: 'Production' },
      },
      {
        id: 'nodejs',
        label: 'Node.js',
        articleKeywords: ['node', 'vite', 'cors'],
        workFallback: { name: 'Take Blip & Freelance', status: 'Production' },
      },
      {
        id: 'spring-boot',
        label: 'Spring Boot',
        articleKeywords: ['spring'],
        workFallback: { name: 'Essencial Gestão Pública', status: 'Advisory' },
      },
      {
        id: 'cdc',
        label: 'Change Data Capture (CDC)',
        articleKeywords: [],
        workFallback: { name: 'Syniti', status: '14+ sources/targets' },
      },
      {
        id: 'event-sourcing',
        label: 'Event Sourcing',
        articleKeywords: [],
        workFallback: { name: 'Syniti', status: 'Progress API' },
      },
      {
        id: 'microservices',
        label: 'Microservices',
        articleKeywords: [],
        workFallback: { name: 'Syniti', status: '35+ services' },
      },
      {
        id: 'rest-apis',
        label: 'REST APIs',
        articleKeywords: ['cors', 'proxy', 'nginx'],
        workFallback: { name: 'Syniti & Take Blip', status: 'Production' },
      },
      {
        id: 'graphql',
        label: 'GraphQL',
        articleKeywords: [],
        workFallback: { name: 'Take Blip & Web', status: 'Experience' },
      },
      {
        id: 'sse',
        label: 'Server-Sent Events (SSE)',
        articleKeywords: [],
        workFallback: { name: 'Syniti & Essencial', status: 'Production' },
      },
      {
        id: 'temporal',
        label: 'Temporal',
        articleKeywords: [],
        workFallback: { name: 'Syniti', status: 'CDC Orchestration' },
      },
      {
        id: 'kafka',
        label: 'Apache Kafka',
        articleKeywords: [],
        workFallback: { name: 'Syniti', status: 'Streaming' },
      },
      {
        id: 'rabbitmq',
        label: 'RabbitMQ',
        articleKeywords: [],
        workFallback: { name: 'Backend Systems', status: 'Messaging' },
      },
      {
        id: 'redis',
        label: 'Redis',
        articleKeywords: [],
        workFallback: { name: 'Syniti', status: 'Production' },
      },
    ],
  },
  {
    id: 'ai',
    label: {
      en: 'AI Systems & Tooling',
      pt: 'Sistemas de IA & Ferramentas',
      es: 'Sistemas de IA y Herramientas',
    },
    items: [
      { id: 'mcp', label: 'MCP', articleKeywords: [] },
      {
        id: 'langchain',
        label: 'LangChain',
        articleKeywords: [],
        workFallback: { name: 'AI Workflows', status: 'Experience' },
      },
      {
        id: 'langgraph',
        label: 'LangGraph',
        articleKeywords: [],
        workFallback: { name: 'AI Workflows', status: 'Experience' },
      },
      {
        id: 'spring-ai',
        label: 'Spring AI',
        articleKeywords: [],
        workFallback: { name: 'Essencial Gestão Pública', status: 'Production' },
      },
      {
        id: 'openai',
        label: 'OpenAI Responses API',
        articleKeywords: [],
        workFallback: { name: 'Essencial Gestão Pública', status: 'Production' },
      },
    ],
  },
  {
    id: 'frontend',
    label: { en: 'Frontend', pt: 'Frontend', es: 'Frontend' },
    items: [
      { id: 'react', label: 'React', articleKeywords: ['react', 'zustand', 'query'] },
      { id: 'nextjs', label: 'Next.js', articleKeywords: ['react'] },
      {
        id: 'astro',
        label: 'Astro',
        articleKeywords: [],
        workFallback: { name: 'pietrobondioli.com.br', status: 'This site' },
      },
      { id: 'vite', label: 'Vite', articleKeywords: ['vite'] },
      {
        id: 'tailwindcss',
        label: 'Tailwind CSS',
        articleKeywords: [],
        workFallback: { name: 'pietrobondioli.com.br', status: 'This site' },
      },
    ],
  },
  {
    id: 'databases',
    label: {
      en: 'Databases & Storage',
      pt: 'Bancos de Dados & Storage',
      es: 'Bases de Datos y Almacenamiento',
    },
    items: [
      {
        id: 'postgresql',
        label: 'PostgreSQL',
        articleKeywords: [],
        workFallback: { name: 'Syniti', status: 'Production' },
      },
      {
        id: 'sql-server',
        label: 'SQL Server',
        articleKeywords: [],
        workFallback: { name: 'Syniti & Take Blip', status: 'Production' },
      },
      {
        id: 'mysql',
        label: 'MySQL',
        articleKeywords: [],
        workFallback: { name: 'Legacy Site & Backend', status: 'Experience' },
      },
      {
        id: 'mongodb',
        label: 'MongoDB',
        articleKeywords: [],
        workFallback: { name: 'Backend Systems', status: 'Experience' },
      },
      {
        id: 'dynamodb',
        label: 'DynamoDB',
        articleKeywords: [],
        workFallback: { name: 'AWS Workloads', status: 'Experience' },
      },
      { id: 'sqlite', label: 'SQLite', articleKeywords: ['storage'] },
      {
        id: 's3-storage',
        label: 'S3 / Multi-Cloud Storage',
        articleKeywords: [],
        workFallback: { name: 'Syniti & Essencial', status: '13 providers' },
      },
    ],
  },
  {
    id: 'cloud',
    label: {
      en: 'Cloud, Infrastructure & Observability',
      pt: 'Cloud, Infraestrutura & Observabilidade',
      es: 'Cloud, Infraestructura y Observabilidad',
    },
    items: [
      {
        id: 'aws',
        label: 'AWS',
        articleKeywords: [],
        workFallback: { name: 'Syniti', status: 'EKS · RDS · S3' },
      },
      {
        id: 'oci',
        label: 'Oracle Cloud (OCI)',
        articleKeywords: [],
        workFallback: { name: 'Essencial Gestão Pública', status: 'GitOps' },
      },
      {
        id: 'kubernetes',
        label: 'Kubernetes',
        articleKeywords: [],
        workFallback: { name: 'Syniti', status: 'AWS EKS' },
      },
      { id: 'docker', label: 'Docker', articleKeywords: ['docker', 'nginx'] },
      {
        id: 'terraform',
        label: 'Terraform',
        articleKeywords: [],
        workFallback: { name: 'Syniti & Essencial', status: 'IaC' },
      },
      {
        id: 'istio',
        label: 'Istio',
        articleKeywords: [],
        workFallback: { name: 'Syniti', status: 'Service Mesh' },
      },
      {
        id: 'opentelemetry',
        label: 'OpenTelemetry',
        articleKeywords: [],
        workFallback: { name: 'Syniti', status: 'Observability' },
      },
      {
        id: 'prometheus',
        label: 'Prometheus',
        articleKeywords: [],
        workFallback: { name: 'Platform Monitoring', status: 'Metrics' },
      },
      {
        id: 'grafana',
        label: 'Grafana',
        articleKeywords: [],
        workFallback: { name: 'Platform Monitoring', status: 'Dashboards' },
      },
    ],
  },
  {
    id: 'testing',
    label: {
      en: 'Testing & CI/CD',
      pt: 'Testes & CI/CD',
      es: 'Testing y CI/CD',
    },
    items: [
      { id: 'github-actions', label: 'GitHub Actions', articleKeywords: ['vscode', 'snippets'] },
      {
        id: 'azure-devops',
        label: 'Azure DevOps',
        articleKeywords: [],
        workFallback: { name: 'Take Blip', status: 'CI/CD' },
      },
      {
        id: 'playwright',
        label: 'Playwright',
        articleKeywords: [],
        workFallback: { name: 'Essencial Gestão Pública', status: 'E2E Gates' },
      },
      {
        id: 'cypress',
        label: 'Cypress',
        articleKeywords: [],
        workFallback: { name: 'Frontend Testing', status: 'E2E' },
      },
      {
        id: 'testcontainers',
        label: 'Testcontainers',
        articleKeywords: [],
        workFallback: { name: 'Essencial Gestão Pública', status: 'Integration' },
      },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'Syniti',
    brandKind: 'syniti',
    location: {
      en: 'Remote',
      pt: 'Remoto',
      es: 'Remoto',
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
      en: 'Full-stack, backend, and platform engineer contributing across 35+ services in Go, C#/.NET, TypeScript/React, PostgreSQL, Redis, and AWS/Kubernetes; participates in company-wide architecture reviews and technical standards.',
      pt: 'Engenheiro full-stack, backend e de plataforma atuando em mais de 35 serviços com Go, C#/.NET, TypeScript/React, PostgreSQL, Redis e AWS/Kubernetes; participa de revisões de arquitetura e padrões técnicos da empresa.',
      es: 'Ingeniero full-stack, backend y de plataforma contribuyendo en más de 35 servicios con Go, C#/.NET, TypeScript/React, PostgreSQL, Redis y AWS/Kubernetes; participa en revisiones de arquitectura y estándares técnicos de la empresa.',
    },
    highlights: {
      en: [
        {
          title: 'Multi-Provider Change Data Capture (CDC)',
          detail:
            'Architected and built a Temporal-orchestrated CDC engine supporting 14+ relational, analytical, and streaming sources and targets, decoupling source capture from target delivery with durable S3 staging, automated recovery, and operator-facing diagnostics to eliminate third-party vendor lock-in.',
        },
        {
          title: 'Remote Execution & Edge Relay Platform',
          detail:
            'Designed and led a generic outbound-HTTPS remote task execution platform allowing enterprise customers to run workloads and custom plugins on-premises with zero inbound VPN ports, incorporating rotating key authentication, replay protection, and isolated plugin execution.',
        },
        {
          title: 'Event-Sourced Progress API & Reliable Orchestration',
          detail:
            'Architected a Go, PostgreSQL, and Redis event-sourced progress API streaming real-time status via Server-Sent Events (sub-second latency, thousands of req/sec) across replication, scanning, and connection-testing services, backed by idempotent job orchestration to prevent duplicate runs and lost updates.',
        },
        {
          title: 'PR CI/CD Overhaul & Developer Velocity',
          detail:
            'Led a multi-wave GitHub Actions CI overhaul across core .NET services (build-once artifacts, weighted test sharding, merge queues), cutting PR feedback times by up to 64% (18-27 min down to 9-11 min) and unblocking faster merge loops for both engineers and coding agents.',
        },
        {
          title: 'AI-Assisted Engineering & Team Enablement',
          detail:
            'Standardized repeatable AI-assisted development practices across repositories (spec-driven agent rules, isolated parallel worktree environments, and strict automated test/CI guardrails), accelerating reliable feature delivery and mentoring teammates on agent workflows.',
        },
        {
          title: 'Unified Cloud Storage Platform',
          detail:
            'Core contributor to an S3-compatible storage facade spanning 13 cloud and enterprise providers; expanded provider integrations, large-file streaming, malware-scan security, and daily E2E contract tests, and shipped off-roadmap SFTP support now used by customers in production.',
        },
        {
          title: 'Connection Platform & Shared Connector Packages',
          detail:
            'Led a zero-downtime connection-service migration using backward-compatible proxy routes, built schema-driven dynamic form components in React/TypeScript, and extracted 35 shared connector packages consumed across backend services.',
        },
        {
          title: 'Cloud Infrastructure & Platform Standards',
          detail:
            'Built shared Terraform modules for reproducible AWS EKS, RDS, and Redis provisioning across 17+ services, contributed to ARM64/Graviton migrations and Istio service-mesh policies, and drove shared .NET framework, OpenTelemetry observability, and security remediation improvements across teams.',
        },
      ],
      pt: [
        {
          title: 'Change Data Capture (CDC) Multi-Provedor',
          detail:
            'Arquitetou e construiu um motor de CDC orquestrado por Temporal com suporte a 14+ origens e destinos relacionais, analíticos e de streaming, desacoplando captura e entrega com staging durável em S3, recuperação automática e diagnósticos operacionais para eliminar vendor lock-in.',
        },
        {
          title: 'Plataforma de Execução Remota & Edge Relay',
          detail:
            'Projetou e liderou uma plataforma genérica de execução remota via HTTPS de saída permitindo que clientes corporativos executem workloads e plugins on-premises sem portas VPN de entrada, com rotação de chaves, proteção contra replay e isolamento de plugins.',
        },
        {
          title: 'API de Progresso Event-Sourced & Orquestração Confiável',
          detail:
            'Arquitetou uma API de progresso event-sourced em Go, PostgreSQL e Redis transmitindo status em tempo real via Server-Sent Events (latência sub-segundo, milhares de req/s) entre serviços de replicação, varredura e teste de conexão, com orquestração idempotente contra execuções duplicadas e perda de atualizações.',
        },
        {
          title: 'Reestruturação de CI/CD em PRs & Velocidade de Engenharia',
          detail:
            'Liderou uma reformulação em múltiplas ondas de CI no GitHub Actions para serviços .NET centrais (artefatos build-once, sharding ponderado de testes, merge queues), reduzindo o feedback de PRs em até 64% (de 18-27 min para 9-11 min) e acelerando o ciclo de merge para engenheiros e agentes de código.',
        },
        {
          title: 'Engenharia Assistida por IA & Capacitação de Times',
          detail:
            'Padronizou práticas repetíveis de desenvolvimento assistido por IA entre repositórios (regras de agentes guiadas por especificação, worktrees paralelos isolados e guardrails rígidos de testes/CI), acelerando entregas confiáveis e mentorando colegas em fluxos com agentes.',
        },
        {
          title: 'Plataforma Unificada de Cloud Storage',
          detail:
            'Contribuidor central em uma fachada de storage compatível com S3 abrangendo 13 provedores cloud e corporativos; expandiu integrações, streaming de arquivos grandes, varredura de malware e testes diários de contrato E2E, além de entregar suporte SFTP fora do roadmap hoje usado em produção.',
        },
        {
          title: 'Plataforma de Conexões & Pacotes Compartilhados',
          detail:
            'Liderou migração sem downtime do serviço de conexões com rotas proxy retrocompatíveis, construiu formulários dinâmicos orientados a schema em React/TypeScript e extraiu 35 pacotes compartilhados de conectores consumidos entre serviços backend.',
        },
        {
          title: 'Infraestrutura Cloud & Padrões de Plataforma',
          detail:
            'Criou módulos compartilhados de Terraform para provisionamento reproduzível de AWS EKS, RDS e Redis em 17+ serviços, contribuiu em migrações ARM64/Graviton e políticas de Istio, e conduziu melhorias compartilhadas em .NET, observabilidade OpenTelemetry e remediação de segurança.',
        },
      ],
      es: [
        {
          title: 'Change Data Capture (CDC) Multiproveedor',
          detail:
            'Arquitectó y construyó un motor CDC orquestado con Temporal compatible con 14+ orígenes y destinos relacionales, analíticos y de streaming, desacoplando captura y entrega con staging duradero en S3, recuperación automática y diagnósticos para eliminar vendor lock-in.',
        },
        {
          title: 'Plataforma de Ejecución Remota y Edge Relay',
          detail:
            'Diseñó y lideró una plataforma genérica de ejecución remota por HTTPS saliente para que clientes empresariales ejecuten cargas y plugins on-premises sin puertos VPN entrantes, con rotación de claves, protección contra replay y aislamiento de plugins.',
        },
        {
          title: 'API de Progreso Event-Sourced y Orquestación Confiable',
          detail:
            'Arquitectó una API de progreso event-sourced en Go, PostgreSQL y Redis que transmite estado en tiempo real vía Server-Sent Events (latencia inferior al segundo, miles de req/s) en servicios de replicación, escaneo y pruebas de conexión, con orquestación idempotente.',
        },
        {
          title: 'Renovación de CI/CD en PRs y Velocidad de Desarrollo',
          detail:
            'Lideró una reforma en varias fases de CI en GitHub Actions en servicios .NET centrales (artefactos build-once, sharding ponderado de pruebas, merge queues), reduciendo el tiempo de feedback hasta un 64% (18-27 min a 9-11 min) y agilizando los merges.',
        },
        {
          title: 'Ingeniería Asistida por IA y Habilitación de Equipos',
          detail:
            'Estandarizó prácticas repetibles de desarrollo asistido por IA en repositorios (reglas guiadas por especificación, worktrees paralelos aislados y guardrails automáticos de pruebas/CI), acelerando entregas confiables y mentorizando a compañeros.',
        },
        {
          title: 'Plataforma Unificada de Almacenamiento Cloud',
          detail:
            'Contribuidor principal en una fachada compatible con S3 para 13 proveedores cloud y empresariales; amplió integraciones, streaming de archivos grandes, escaneo de malware y pruebas diarias de contrato E2E, entregando además soporte SFTP hoy usado en producción.',
        },
        {
          title: 'Plataforma de Conexiones y Paquetes Compartidos',
          detail:
            'Lideró la migración sin interrupciones del servicio de conexiones mediante rutas proxy retrocompatibles, creó formularios dinámicos basados en esquemas en React/TypeScript y extrajo 35 paquetes compartidos de conectores.',
        },
        {
          title: 'Infraestructura Cloud y Estándares de Plataforma',
          detail:
            'Construyó módulos compartidos de Terraform para aprovisionamiento reproducible de AWS EKS, RDS y Redis en 17+ servicios, contribuyó en migraciones ARM64/Graviton y políticas de Istio, e impulsó mejoras en .NET, observabilidad OpenTelemetry y seguridad.',
        },
      ],
    },
    stack: [
      'Go',
      'C#',
      '.NET',
      'TypeScript',
      'React',
      'PostgreSQL',
      'Redis',
      'Temporal',
      'AWS',
      'Kubernetes',
      'Terraform',
      'Istio',
      'OpenTelemetry',
      'GitHub Actions',
    ],
  },
  {
    company: 'Take Blip',
    brandKind: 'take-blip',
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
      en: 'Enterprise integration and full-stack engineer building scalable products for Fortune 500 clients including Dell, Netflix, Nestlé, Vale, and Petrobrás using C#/.NET Core, Node.js, React, Docker, Kubernetes, and Azure DevOps.',
      pt: 'Engenheiro de integrações corporativas e full-stack construindo produtos escaláveis para clientes Fortune 500 como Dell, Netflix, Nestlé, Vale e Petrobrás com C#/.NET Core, Node.js, React, Docker, Kubernetes e Azure DevOps.',
      es: 'Ingeniero de integraciones empresariales y full-stack construyendo productos escalables para clientes Fortune 500 como Dell, Netflix, Nestlé, Vale y Petrobrás con C#/.NET Core, Node.js, React, Docker, Kubernetes y Azure DevOps.',
    },
    highlights: {
      en: [
        {
          title: 'High-Throughput APIs',
          detail:
            'Architected REST APIs handling thousands of requests per second in C#/.NET Core and Node.js, supporting major enterprise conversational-commerce launches.',
        },
        {
          title: 'Solution Architecture',
          detail:
            'Delivered 60+ production integrations and reusable solution patterns deployed across multiple enterprise clients and industries.',
        },
        {
          title: 'Platform & Developer Experience',
          detail:
            'Resolved critical CI/CD pipeline bottlenecks affecting all frontend services and created development tooling, patterns, and templates adopted by 20+ engineering teams.',
        },
        {
          title: 'Technical Mentorship',
          detail:
            'Mentored junior engineers in automated testing, system architecture, and programming fundamentals, and delivered internal technical talks on the React ecosystem.',
        },
      ],
      pt: [
        {
          title: 'APIs de Alta Vazão',
          detail:
            'Arquitetou APIs REST processando milhares de requisições por segundo em C#/.NET Core e Node.js para grandes lançamentos de comércio conversacional.',
        },
        {
          title: 'Arquitetura de Soluções',
          detail:
            'Entregou mais de 60 integrações em produção e padrões reutilizáveis implantados em diversos clientes e setores corporativos.',
        },
        {
          title: 'Plataforma & Developer Experience',
          detail:
            'Resolveu gargalos críticos de pipelines CI/CD que afetavam todos os serviços frontend e criou ferramentas, padrões e templates adotados por mais de 20 times.',
        },
        {
          title: 'Mentoria Técnica',
          detail:
            'Mentorou engenheiros juniores em testes automatizados, arquitetura de sistemas e fundamentos de programação, e conduziu palestras internas sobre o ecossistema React.',
        },
      ],
      es: [
        {
          title: 'APIs de Alto Rendimiento',
          detail:
            'Arquitectó APIs REST procesando miles de solicitudes por segundo en C#/.NET Core y Node.js para grandes lanzamientos de comercio conversacional.',
        },
        {
          title: 'Arquitectura de Soluciones',
          detail:
            'Entregó más de 60 integraciones en producción y patrones reutilizables desplegados en múltiples clientes y sectores empresariales.',
        },
        {
          title: 'Plataforma y Developer Experience',
          detail:
            'Resolvió cuellos de botella críticos en pipelines CI/CD que afectaban a todos los servicios frontend y creó herramientas y plantillas adoptadas por más de 20 equipos.',
        },
        {
          title: 'Mentoría Técnica',
          detail:
            'Mentorizó a ingenieros junior en pruebas automatizadas, arquitectura de sistemas y fundamentos de programación, y ofreció charlas internas sobre el ecosistema React.',
        },
      ],
    },
    stack: ['C#', '.NET', 'Node.js', 'TypeScript', 'React', 'Docker', 'Kubernetes', 'Azure DevOps'],
  },
  {
    company: 'Essencial Gestão Pública',
    brandKind: 'essencial',
    location: {
      en: 'Remote (Brazil) · Part-Time Technical Consultant',
      pt: 'Remoto (Brasil) · Consultoria Técnica Meio Período',
      es: 'Remoto (Brasil) · Consultoría Técnica Tiempo Parcial',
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
      en: 'Ongoing after-hours technical advisory covering full-stack modernization, governed AI assistants, and OCI + Cloudflare GitOps infrastructure.',
      pt: 'Consultoria técnica contínua fora do expediente cobrindo modernização full-stack, assistentes de IA governados e infraestrutura GitOps em OCI + Cloudflare.',
      es: 'Asesoría técnica continua fuera de horario cubriendo modernización full-stack, asistentes de IA gobernados e infraestructura GitOps en OCI + Cloudflare.',
    },
    highlights: {
      en: [
        {
          title: 'Platform Modernization',
          detail:
            'Led full-stack upgrades from Java 8 / Spring Boot 2.4 / Camunda 7.8 to Java 21 / Spring Boot 3.5 / Camunda 7.23 and React / Vite / TypeScript, removed a legacy embedded AngularJS app, decoupled document storage onto an S3/OCI-compatible port, and instituted Flyway, Testcontainers, ArchUnit, and Playwright E2E quality gates.',
        },
        {
          title: 'Governed AI Assistant',
          detail:
            'Built a production-grade AI assistant runtime combining Spring AI and the OpenAI Responses API (27+ read tools, human-in-the-loop typed action proposals, SSE UI streaming, multi-layer cost budgets, outbound privacy policies, and deterministic CI/prompt-injection eval harnesses).',
        },
        {
          title: 'Cloud Infrastructure & Admin Control Plane',
          detail:
            'Built a modular Terraform (OCI + Cloudflare) GitOps platform with Deploy PRs, OCI Vault secrets, self-hosted ARM64 CI runners, and a k3s/ARC runner pilot; built a multi-tenant licensing admin control plane from scratch (Spring Boot + React).',
        },
      ],
      pt: [
        {
          title: 'Modernização de Plataforma',
          detail:
            'Conduziu upgrades full-stack de Java 8 / Spring Boot 2.4 / Camunda 7.8 para Java 21 / Spring Boot 3.5 / Camunda 7.23 e React / Vite / TypeScript, removeu app AngularJS legado embutido, desacoplou storage de documentos em porta compatível com S3/OCI e instituiu gates de qualidade com Flyway, Testcontainers, ArchUnit e Playwright E2E.',
        },
        {
          title: 'Assistente de IA Governado',
          detail:
            'Construiu um runtime de assistente de IA em produção unindo Spring AI e OpenAI Responses API (27+ ferramentas de leitura, propostas tipadas de ação com revisão humana, streaming SSE, orçamentos de custo em camadas, políticas de privacidade de saída e baterias determinísticas de avaliação contra prompt injection).',
        },
        {
          title: 'Infraestrutura Cloud & Painel Administrativo',
          detail:
            'Construiu plataforma GitOps modular em Terraform (OCI + Cloudflare) com Deploy PRs, segredos no OCI Vault, runners ARM64 auto-hospedados e piloto k3s/ARC; desenvolveu do zero um painel administrativo multi-tenant de licenciamento (Spring Boot + React).',
        },
      ],
      es: [
        {
          title: 'Modernización de Plataforma',
          detail:
            'Lideró actualizaciones full-stack de Java 8 / Spring Boot 2.4 / Camunda 7.8 a Java 21 / Spring Boot 3.5 / Camunda 7.23 y React / Vite / TypeScript, retiró una app AngularJS heredada, desacopló el almacenamiento documental en un puerto compatible con S3/OCI e instituyó controles de calidad con Flyway, Testcontainers, ArchUnit y Playwright E2E.',
        },
        {
          title: 'Asistente de IA Gobernado',
          detail:
            'Construyó un runtime de asistente de IA en producción combinando Spring AI y la OpenAI Responses API (27+ herramientas de lectura, propuestas tipadas de acción con revisión humana, streaming SSE, presupuestos de costo en capas, políticas de privacidad y evaluaciones deterministas contra prompt injection).',
        },
        {
          title: 'Infraestructura Cloud y Plano de Control Admin',
          detail:
            'Construyó una plataforma GitOps modular en Terraform (OCI + Cloudflare) con Deploy PRs, secretos en OCI Vault, runners ARM64 propios y piloto k3s/ARC; creó desde cero un panel administrativo multi-tenant de licencias (Spring Boot + React).',
        },
      ],
    },
    stack: [
      'Java',
      'Spring Boot',
      'Spring AI',
      'OpenAI Responses API',
      'React',
      'Vite',
      'TypeScript',
      'Oracle Cloud (OCI)',
      'Terraform',
      'Playwright',
      'Testcontainers',
    ],
  },
  {
    company: 'Independent Freelance',
    brandKind: 'freelance',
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
      en: 'Built custom Node.js, Express, React, and Firebase web and desktop applications for local businesses, automating operational workflows and processing thousands of daily records.',
      pt: 'Desenvolveu aplicações web e desktop sob medida em Node.js, Express, React e Firebase para empresas locais, automatizando fluxos operacionais e processando milhares de registros diários.',
      es: 'Desarrolló aplicaciones web y de escritorio a medida con Node.js, Express, React y Firebase para negocios locales, automatizando flujos operativos y procesando miles de registros diarios.',
    },
    highlights: {
      en: [],
      pt: [],
      es: [],
    },
    stack: ['Node.js', 'Express', 'React', 'Firebase'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Universidade Presbiteriana Mackenzie',
    brandKind: 'mackenzie',
    degree: {
      en: 'BTech, System Analysis and Development',
      pt: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
      es: 'Grado Tecnológico en Análisis y Desarrollo de Sistemas',
    },
    period: '2023 — 2026',
  },
];
