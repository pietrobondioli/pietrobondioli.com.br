export const LOCALES = ['en', 'pt', 'es'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_LABELS: Record<Locale, string> = {
  en: 'EN',
  pt: 'PT',
  es: 'ES',
};

export const LOCALE_NAMES: Record<Locale, string> = {
  en: 'English',
  pt: 'Português',
  es: 'Español',
};

export const HTML_LANG: Record<Locale, string> = {
  en: 'en',
  pt: 'pt-BR',
  es: 'es',
};

export const DATE_LOCALES: Record<Locale, string> = {
  en: 'en-US',
  pt: 'pt-BR',
  es: 'es-ES',
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function formatDate(iso: string, locale: Locale): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(DATE_LOCALES[locale], {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export interface SiteStrings {
  siteTitle: string;
  siteDescription: string;
  role: string;
  location: string;
  nav: {
    home: string;
    projects: string;
    about: string;
    articles: string;
  };
  theme: {
    light: string;
    dark: string;
    toggle: string;
  };
  footer: {
    tagline: string;
    email: string;
    rights: string;
  };
  home: {
    eyebrow: string;
    heroBefore: string;
    heroAfter: string;
    heroSub: string;
    ctaProjects: string;
    ctaArticles: string;
    directLinks: {
      linkedin: string;
      github: string;
      email: string;
      about: string;
    };
    keywordsHint: string;
    featuredHeading: string;
    viewAllProjects: string;
    latestHeading: string;
    viewAllArticles: string;
  };
  projects: {
    title: string;
    subtitle: string;
    archiveHeading: string;
    archiveSubtitle: string;
    visitRepo: string;
    privateBeta: string;
    wip: string;
    openSource: string;
    archived: string;
  };
  about: {
    title: string;
    subtitle: string;
    summaryHeading: string;
    stats: Array<{ label: string; value: string }>;
    experienceHeading: string;
    educationHeading: string;
    languagesHeading: string;
    languages: Array<{ name: string; level: string }>;
    skillsHeading: string;
    connectHeading: string;
  };
  articles: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    emptySearch: string;
    readingTime: (mins: number) => string;
    backToList: string;
    availableIn: string;
    publishedOn: string;
    updatedOn: string;
    commentsHeading: string;
    commentsPlaceholder: string;
    clapLabel: string;
    clapLimitReached: string;
    clapError: string;
    clapsCount: (n: number) => string;
    shareNote: string;
  };
}

export const STRINGS: Record<Locale, SiteStrings> = {
  en: {
    siteTitle: 'Pietro Bondioli — Senior Software Engineer',
    siteDescription:
      'Distributed systems, full-stack craft, and AI-native platforms. Projects, engineering timeline, and technical articles by Pietro Bondioli.',
    role: 'Senior Software Engineer',
    location: 'Brazil · Remote (US Time Zones)',
    nav: {
      home: 'Home',
      projects: 'Projects',
      about: 'About',
      articles: 'Articles',
    },
    theme: {
      light: 'Light',
      dark: 'Dark',
      toggle: 'Toggle color theme',
    },
    footer: {
      tagline: 'Built with Astro, React, Motion, and Cloudflare Pages.',
      email: 'dev@pietrobondioli.com.br',
      rights: 'Pietro Bondioli',
    },
    home: {
      eyebrow: 'Senior Software Engineer · Brazil (Remote — US Time Zones)',
      heroBefore: 'Engineering resilient ',
      heroAfter: ', full-stack products, and AI-native platforms.',
      heroSub:
        '6+ years shipping production software across distributed data movement, Go and TypeScript backends, React interfaces, and practical AI tooling. Trilingual in English, Portuguese, and Spanish.',
      ctaProjects: 'Explore projects',
      ctaArticles: 'Read articles',
      directLinks: {
        linkedin: 'LinkedIn',
        github: 'GitHub',
        email: 'Email',
        about: 'Timeline & Resume',
      },
      keywordsHint: 'Hover or click a highlighted term to inspect the architecture.',
      featuredHeading: 'Featured Projects',
      viewAllProjects: 'All projects',
      latestHeading: 'Latest Articles',
      viewAllArticles: 'Browse all 19 articles',
    },
    projects: {
      title: 'Projects',
      subtitle:
        'Active platforms, open-source developer tools, and earlier experiments spanning Go, TypeScript, React, SQLite, and AI agent protocols.',
      archiveHeading: 'Archive',
      archiveSubtitle: 'Older repositories and retired builds kept for reference.',
      visitRepo: 'Source on GitHub',
      privateBeta: 'Private Beta',
      wip: 'Work in Progress',
      openSource: 'Open Source',
      archived: 'Archived',
    },
    about: {
      title: 'About',
      subtitle:
        'Senior Software Engineer based in Brazil with 6+ years of production experience, 2+ years working remotely in English for a US company, and a bias toward simple, durable architecture.',
      summaryHeading: 'Snapshot',
      stats: [
        { label: 'Experience', value: '6+ years' },
        { label: 'US Remote', value: '2+ years' },
        { label: 'Languages', value: 'EN · PT · ES' },
        { label: 'Focus', value: 'Distributed & AI' },
      ],
      experienceHeading: 'Experience',
      educationHeading: 'Education',
      languagesHeading: 'Languages',
      languages: [
        { name: 'Portuguese', level: 'Native' },
        { name: 'English', level: 'Fluent (daily US remote)' },
        { name: 'Spanish', level: 'Fluent / Professional' },
      ],
      skillsHeading: 'Core Stack',
      connectHeading: 'Get in touch',
    },
    articles: {
      title: 'Articles',
      subtitle:
        'Technical guides, practical patterns, and engineering notes across React, TypeScript, Docker, CORS, and backend systems.',
      searchPlaceholder: 'Search articles by title, excerpt, or category…',
      allCategories: 'All',
      emptySearch: 'No articles matched your filter. Try clearing the search term.',
      readingTime: (mins) => `${mins} min read`,
      backToList: 'Back to articles',
      availableIn: 'Read in',
      publishedOn: 'Published',
      updatedOn: 'Updated',
      commentsHeading: 'Discussion',
      commentsPlaceholder:
        'Comments run via Giscus (GitHub Discussions) on pietrobondioli/pietrobondioli.com.br once PUBLIC_GISCUS_REPO_ID and PUBLIC_GISCUS_CATEGORY_ID are configured.',
      clapLabel: 'Clap for this article',
      clapLimitReached: 'Max 50 claps per article reached',
      clapError: 'Could not save clap right now. Please try again.',
      clapsCount: (n) => (n === 1 ? '1 clap' : `${n} claps`),
      shareNote: 'Written by',
    },
  },
  pt: {
    siteTitle: 'Pietro Bondioli — Engenheiro de Software Sênior',
    siteDescription:
      'Sistemas distribuídos, engenharia full-stack e plataformas nativas de IA. Projetos, trajetória e artigos técnicos de Pietro Bondioli.',
    role: 'Engenheiro de Software Sênior',
    location: 'Brasil · Remoto (Fusos dos EUA)',
    nav: {
      home: 'Início',
      projects: 'Projetos',
      about: 'Sobre',
      articles: 'Artigos',
    },
    theme: {
      light: 'Claro',
      dark: 'Escuro',
      toggle: 'Alternar tema de cores',
    },
    footer: {
      tagline: 'Feito com Astro, React, Motion e Cloudflare Pages.',
      email: 'dev@pietrobondioli.com.br',
      rights: 'Pietro Bondioli',
    },
    home: {
      eyebrow: 'Engenheiro de Software Sênior · Brasil (Remoto — Fusos dos EUA)',
      heroBefore: 'Construindo sistemas de ',
      heroAfter: ', produtos full-stack e plataformas nativas de IA.',
      heroSub:
        'Mais de 6 anos entregando software em produção: movimentação distribuída de dados, backends em Go e TypeScript, interfaces React e ferramentas práticas de IA. Trilíngue em inglês, português e espanhol.',
      ctaProjects: 'Ver projetos',
      ctaArticles: 'Ler artigos',
      directLinks: {
        linkedin: 'LinkedIn',
        github: 'GitHub',
        email: 'E-mail',
        about: 'Trajetória & Currículo',
      },
      keywordsHint: 'Passe o mouse ou clique em um termo destacado para ver a arquitetura.',
      featuredHeading: 'Projetos em Destaque',
      viewAllProjects: 'Todos os projetos',
      latestHeading: 'Artigos Recentes',
      viewAllArticles: 'Ver todos os 19 artigos',
    },
    projects: {
      title: 'Projetos',
      subtitle:
        'Plataformas ativas, ferramentas open-source e experimentos anteriores envolvendo Go, TypeScript, React, SQLite e protocolos de agentes de IA.',
      archiveHeading: 'Arquivo',
      archiveSubtitle: 'Repositórios antigos e versões aposentadas mantidos como referência.',
      visitRepo: 'Código no GitHub',
      privateBeta: 'Beta Privado',
      wip: 'Em Desenvolvimento',
      openSource: 'Open Source',
      archived: 'Arquivado',
    },
    about: {
      title: 'Sobre',
      subtitle:
        'Engenheiro de Software Sênior no Brasil com 6+ anos de experiência em produção, 2+ anos atuando remotamente em inglês para uma empresa dos EUA e foco em arquitetura simples e durável.',
      summaryHeading: 'Resumo',
      stats: [
        { label: 'Experiência', value: '6+ anos' },
        { label: 'Remoto EUA', value: '2+ anos' },
        { label: 'Idiomas', value: 'EN · PT · ES' },
        { label: 'Foco', value: 'Distribuídos & IA' },
      ],
      experienceHeading: 'Experiência',
      educationHeading: 'Formação',
      languagesHeading: 'Idiomas',
      languages: [
        { name: 'Português', level: 'Nativo' },
        { name: 'Inglês', level: 'Fluente (remoto diário com os EUA)' },
        { name: 'Espanhol', level: 'Fluente / Profissional' },
      ],
      skillsHeading: 'Stack Principal',
      connectHeading: 'Contato',
    },
    articles: {
      title: 'Artigos',
      subtitle:
        'Guias técnicos, padrões práticos e notas de engenharia sobre React, TypeScript, Docker, CORS e sistemas backend.',
      searchPlaceholder: 'Buscar artigos por título, resumo ou categoria…',
      allCategories: 'Todos',
      emptySearch: 'Nenhum artigo encontrado para este filtro. Tente limpar a busca.',
      readingTime: (mins) => `${mins} min de leitura`,
      backToList: 'Voltar para artigos',
      availableIn: 'Ler em',
      publishedOn: 'Publicado em',
      updatedOn: 'Atualizado em',
      commentsHeading: 'Discussão',
      commentsPlaceholder:
        'Os comentários usam Giscus (GitHub Discussions) em pietrobondioli/pietrobondioli.com.br assim que PUBLIC_GISCUS_REPO_ID e PUBLIC_GISCUS_CATEGORY_ID forem configurados.',
      clapLabel: 'Aplaudir este artigo',
      clapLimitReached: 'Limite de 50 aplausos por artigo atingido',
      clapError: 'Não foi possível salvar o aplauso agora. Tente novamente.',
      clapsCount: (n) => (n === 1 ? '1 aplauso' : `${n} aplausos`),
      shareNote: 'Escrito por',
    },
  },
  es: {
    siteTitle: 'Pietro Bondioli — Ingeniero de Software Sénior',
    siteDescription:
      'Sistemas distribuidos, ingeniería full-stack y plataformas nativas de IA. Proyectos, trayectoria y artículos técnicos de Pietro Bondioli.',
    role: 'Ingeniero de Software Sénior',
    location: 'Brasil · Remoto (Husos horarios de EE. UU.)',
    nav: {
      home: 'Inicio',
      projects: 'Proyectos',
      about: 'Sobre mí',
      articles: 'Artículos',
    },
    theme: {
      light: 'Claro',
      dark: 'Oscuro',
      toggle: 'Cambiar tema de color',
    },
    footer: {
      tagline: 'Construido con Astro, React, Motion y Cloudflare Pages.',
      email: 'dev@pietrobondioli.com.br',
      rights: 'Pietro Bondioli',
    },
    home: {
      eyebrow: 'Ingeniero de Software Sénior · Brasil (Remoto — Husos de EE. UU.)',
      heroBefore: 'Diseñando sistemas de ',
      heroAfter: ', productos full-stack y plataformas nativas de IA.',
      heroSub:
        'Más de 6 años enviando software a producción: movimiento distribuido de datos, backends en Go y TypeScript, interfaces React y herramientas prácticas de IA. Trilingüe en inglés, portugués y español.',
      ctaProjects: 'Ver proyectos',
      ctaArticles: 'Leer artículos',
      directLinks: {
        linkedin: 'LinkedIn',
        github: 'GitHub',
        email: 'Correo',
        about: 'Trayectoria & CV',
      },
      keywordsHint: 'Pasa el cursor o haz clic en un término resaltado para ver la arquitectura.',
      featuredHeading: 'Proyectos Destacados',
      viewAllProjects: 'Todos los proyectos',
      latestHeading: 'Últimos Artículos',
      viewAllArticles: 'Ver todos los artículos',
    },
    projects: {
      title: 'Proyectos',
      subtitle:
        'Plataformas activas, herramientas open-source y experimentos previos con Go, TypeScript, React, SQLite y protocolos de agentes de IA.',
      archiveHeading: 'Archivo',
      archiveSubtitle: 'Repositorios anteriores y versiones retiradas conservados como referencia.',
      visitRepo: 'Código en GitHub',
      privateBeta: 'Beta Privada',
      wip: 'En Desarrollo',
      openSource: 'Open Source',
      archived: 'Archivado',
    },
    about: {
      title: 'Sobre mí',
      subtitle:
        'Ingeniero de Software Sénior en Brasil con 6+ años de experiencia en producción, 2+ años trabajando de forma remota en inglés para una empresa de EE. UU. y enfoque en arquitectura simple y duradera.',
      summaryHeading: 'Resumen',
      stats: [
        { label: 'Experiencia', value: '6+ años' },
        { label: 'Remoto EE. UU.', value: '2+ años' },
        { label: 'Idiomas', value: 'EN · PT · ES' },
        { label: 'Enfoque', value: 'Distribuidos & IA' },
      ],
      experienceHeading: 'Experiencia',
      educationHeading: 'Educación',
      languagesHeading: 'Idiomas',
      languages: [
        { name: 'Portugués', level: 'Nativo' },
        { name: 'Inglés', level: 'Fluido (remoto diario con EE. UU.)' },
        { name: 'Español', level: 'Fluido / Profesional' },
      ],
      skillsHeading: 'Stack Principal',
      connectHeading: 'Contacto',
    },
    articles: {
      title: 'Artículos',
      subtitle:
        'Guías técnicas, patrones prácticos y notas de ingeniería sobre React, TypeScript, Docker, CORS y sistemas backend.',
      searchPlaceholder: 'Buscar artículos por título, resumen o categoría…',
      allCategories: 'Todos',
      emptySearch: 'No hay artículos que coincidan con tu filtro. Prueba limpiar la búsqueda.',
      readingTime: (mins) => `${mins} min de lectura`,
      backToList: 'Volver a artículos',
      availableIn: 'Leer en',
      publishedOn: 'Publicado el',
      updatedOn: 'Actualizado el',
      commentsHeading: 'Discusión',
      commentsPlaceholder:
        'Los comentarios usan Giscus (GitHub Discussions) en pietrobondioli/pietrobondioli.com.br cuando se configuren PUBLIC_GISCUS_REPO_ID y PUBLIC_GISCUS_CATEGORY_ID.',
      clapLabel: 'Aplaudir este artículo',
      clapLimitReached: 'Se alcanzó el límite de 50 aplausos por artículo',
      clapError: 'No se pudo guardar el aplauso ahora. Inténtalo de nuevo.',
      clapsCount: (n) => (n === 1 ? '1 aplauso' : `${n} aplausos`),
      shareNote: 'Escrito por',
    },
  },
};

export function translateCategory(category: string, locale: Locale): string {
  const map: Record<string, Record<Locale, string>> = {
    "How-to's": { en: "How-to's", pt: 'Tutoriais', es: 'Guías' },
    Tech: { en: 'Tech', pt: 'Tecnologia', es: 'Tecnología' },
    Cases: { en: 'Cases', pt: 'Casos', es: 'Casos' },
  };
  return map[category]?.[locale] ?? category;
}
