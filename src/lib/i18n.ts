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
    search: string;
  };
  theme: {
    light: string;
    dark: string;
    toggle: string;
  };
  palette: {
    placeholder: string;
    empty: string;
    pages: string;
    articles: string;
    actions: string;
    toggleTheme: string;
    copyEmail: string;
    copiedEmail: string;
    switchLang: string;
  };
  footer: {
    tagline: string;
    email: string;
    rights: string;
  };
  home: {
    eyebrow: string;
    heroTitle: string;
    heroLead: string;
    heroSub: string;
    ctaProjects: string;
    ctaArticles: string;
    directLinks: {
      linkedin: string;
      github: string;
      email: string;
      about: string;
    };
    stackHeading: string;
    stackHint: string;
    stackProjectsLabel: string;
    stackArticlesLabel: string;
    stackEmptyLabel: string;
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
    visitSite: string;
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
      'Reliable backend and distributed systems, full-stack web products, and practical AI software. Projects, timeline, and technical articles by Pietro Bondioli.',
    role: 'Senior Software Engineer',
    location: 'Brazil · Remote',
    nav: {
      home: 'Home',
      projects: 'Projects',
      about: 'About',
      articles: 'Articles',
      search: 'Search',
    },
    theme: {
      light: 'Light',
      dark: 'Dark',
      toggle: 'Toggle color theme',
    },
    palette: {
      placeholder: 'Search articles, jump to a page, or run an action…',
      empty: 'No matches found.',
      pages: 'Pages',
      articles: 'Articles',
      actions: 'Actions',
      toggleTheme: 'Toggle Light / Dark theme',
      copyEmail: 'Copy email address',
      copiedEmail: 'Email copied',
      switchLang: 'Switch language',
    },
    footer: {
      tagline: 'Built with Astro, React, Motion, and Cloudflare Pages.',
      email: 'dev@pietrobondioli.com.br',
      rights: 'Pietro Bondioli',
    },
    home: {
      eyebrow: 'Senior Software Engineer · Brazil (Remote)',
      heroTitle: 'Pietro Bondioli',
      heroLead:
        'I build reliable backend and distributed systems, full-stack web products, and practical AI software.',
      heroSub:
        'Six years shipping software in production, working across Go, TypeScript, React, cloud infrastructure, and everyday developer tooling. Trilingual in English, Portuguese, and Spanish.',
      ctaProjects: 'Browse projects',
      ctaArticles: 'Read articles',
      directLinks: {
        linkedin: 'LinkedIn',
        github: 'GitHub',
        email: 'Email',
        about: 'Timeline & Resume',
      },
      stackHeading: 'Stack & Work',
      stackHint: 'Select a technology to see where it shows up in projects and writing.',
      stackProjectsLabel: 'Projects',
      stackArticlesLabel: 'Articles',
      stackEmptyLabel: 'No tagged entries in this view yet.',
      featuredHeading: 'Selected Projects',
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
      visitSite: 'Visit site',
      privateBeta: 'Private Beta',
      wip: 'Work in Progress',
      openSource: 'Open Source',
      archived: 'Archived',
    },
    about: {
      title: 'About',
      subtitle:
        'Senior Software Engineer based in Brazil with 6+ years of production experience, 2+ years working remotely in English for a US company, and a preference for simple, durable architecture.',
      summaryHeading: 'Snapshot',
      stats: [
        { label: 'Experience', value: '6+ years' },
        { label: 'Remote', value: 'Global' },
        { label: 'Languages', value: 'EN · PT · ES' },
        { label: 'Focus', value: 'Backend & Full-Stack' },
      ],
      experienceHeading: 'Experience',
      educationHeading: 'Education',
      languagesHeading: 'Languages',
      languages: [
        { name: 'English', level: 'Full Professional' },
        { name: 'Portuguese', level: 'Native' },
        { name: 'Spanish', level: 'Professional Working' },
        { name: 'Mandarin', level: 'Next (planned)' },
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
      'Sistemas backend e distribuídos confiáveis, produtos web full-stack e software prático com IA. Projetos, trajetória e artigos técnicos de Pietro Bondioli.',
    role: 'Engenheiro de Software Sênior',
    location: 'Brasil · Remoto',
    nav: {
      home: 'Início',
      projects: 'Projetos',
      about: 'Sobre',
      articles: 'Artigos',
      search: 'Buscar',
    },
    theme: {
      light: 'Claro',
      dark: 'Escuro',
      toggle: 'Alternar tema de cores',
    },
    palette: {
      placeholder: 'Busque artigos, navegue entre páginas ou execute ações…',
      empty: 'Nenhum resultado encontrado.',
      pages: 'Páginas',
      articles: 'Artigos',
      actions: 'Ações',
      toggleTheme: 'Alternar tema Claro / Escuro',
      copyEmail: 'Copiar endereço de e-mail',
      copiedEmail: 'E-mail copiado',
      switchLang: 'Trocar idioma',
    },
    footer: {
      tagline: 'Feito com Astro, React, Motion e Cloudflare Pages.',
      email: 'dev@pietrobondioli.com.br',
      rights: 'Pietro Bondioli',
    },
    home: {
      eyebrow: 'Engenheiro de Software Sênior · Brasil (Remoto)',
      heroTitle: 'Pietro Bondioli',
      heroLead:
        'Construo sistemas backend e distribuídos confiáveis, produtos web full-stack e software prático com IA.',
      heroSub:
        'Seis anos entregando software em produção com Go, TypeScript, React, infraestrutura em nuvem e ferramentas de engenharia. Trilíngue em inglês, português e espanhol.',
      ctaProjects: 'Ver projetos',
      ctaArticles: 'Ler artigos',
      directLinks: {
        linkedin: 'LinkedIn',
        github: 'GitHub',
        email: 'E-mail',
        about: 'Trajetória & Currículo',
      },
      stackHeading: 'Stack & Trabalho',
      stackHint: 'Selecione uma tecnologia para ver onde ela aparece nos projetos e artigos.',
      stackProjectsLabel: 'Projetos',
      stackArticlesLabel: 'Artigos',
      stackEmptyLabel: 'Nenhum item marcado nesta visão ainda.',
      featuredHeading: 'Projetos Selecionados',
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
      visitSite: 'Visitar site',
      privateBeta: 'Beta Privado',
      wip: 'Em Desenvolvimento',
      openSource: 'Open Source',
      archived: 'Arquivado',
    },
    about: {
      title: 'Sobre',
      subtitle:
        'Engenheiro de Software Sênior no Brasil com 6+ anos de experiência em produção, 2+ anos atuando remotamente em inglês para uma empresa dos EUA e preferência por arquitetura simples e durável.',
      summaryHeading: 'Resumo',
      stats: [
        { label: 'Experiência', value: '6+ anos' },
        { label: 'Remoto', value: 'Global' },
        { label: 'Idiomas', value: 'EN · PT · ES' },
        { label: 'Foco', value: 'Backend & Full-Stack' },
      ],
      experienceHeading: 'Experiência',
      educationHeading: 'Formação',
      languagesHeading: 'Idiomas',
      languages: [
        { name: 'Inglês', level: 'Profissional Completo' },
        { name: 'Português', level: 'Nativo' },
        { name: 'Espanhol', level: 'Profissional' },
        { name: 'Mandarim', level: 'Próximo (planejado)' },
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
      'Sistemas backend y distribuidos confiables, productos web full-stack y software práctico con IA. Proyectos, trayectoria y artículos técnicos de Pietro Bondioli.',
    role: 'Ingeniero de Software Sénior',
    location: 'Brasil · Remoto',
    nav: {
      home: 'Inicio',
      projects: 'Proyectos',
      about: 'Sobre mí',
      articles: 'Artículos',
      search: 'Buscar',
    },
    theme: {
      light: 'Claro',
      dark: 'Oscuro',
      toggle: 'Cambiar tema de color',
    },
    palette: {
      placeholder: 'Busca artículos, ve a una página o ejecuta una acción…',
      empty: 'Sin resultados.',
      pages: 'Páginas',
      articles: 'Artículos',
      actions: 'Acciones',
      toggleTheme: 'Cambiar tema Claro / Oscuro',
      copyEmail: 'Copiar correo electrónico',
      copiedEmail: 'Correo copiado',
      switchLang: 'Cambiar idioma',
    },
    footer: {
      tagline: 'Construido con Astro, React, Motion y Cloudflare Pages.',
      email: 'dev@pietrobondioli.com.br',
      rights: 'Pietro Bondioli',
    },
    home: {
      eyebrow: 'Ingeniero de Software Sénior · Brasil (Remoto)',
      heroTitle: 'Pietro Bondioli',
      heroLead:
        'Construyo sistemas backend y distribuidos confiables, productos web full-stack y software práctico con IA.',
      heroSub:
        'Seis años enviando software a producción con Go, TypeScript, React, infraestructura en la nube y herramientas de ingeniería. Trilingüe en inglés, portugués y español.',
      ctaProjects: 'Ver proyectos',
      ctaArticles: 'Leer artículos',
      directLinks: {
        linkedin: 'LinkedIn',
        github: 'GitHub',
        email: 'Correo',
        about: 'Trayectoria & CV',
      },
      stackHeading: 'Stack & Trabajo',
      stackHint: 'Selecciona una tecnología para ver dónde aparece en proyectos y artículos.',
      stackProjectsLabel: 'Proyectos',
      stackArticlesLabel: 'Artículos',
      stackEmptyLabel: 'Sin entradas etiquetadas en esta vista todavía.',
      featuredHeading: 'Proyectos Seleccionados',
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
      visitSite: 'Visitar sitio',
      privateBeta: 'Beta Privada',
      wip: 'En Desarrollo',
      openSource: 'Open Source',
      archived: 'Archivado',
    },
    about: {
      title: 'Sobre mí',
      subtitle:
        'Ingeniero de Software Sénior en Brasil con 6+ años de experiencia en producción, 2+ años trabajando de forma remota en inglés para una empresa de EE. UU. y preferencia por arquitectura simple y duradera.',
      summaryHeading: 'Resumen',
      stats: [
        { label: 'Experiencia', value: '6+ años' },
        { label: 'Remoto', value: 'Global' },
        { label: 'Idiomas', value: 'EN · PT · ES' },
        { label: 'Enfoque', value: 'Backend & Full-Stack' },
      ],
      experienceHeading: 'Experiencia',
      educationHeading: 'Educación',
      languagesHeading: 'Idiomas',
      languages: [
        { name: 'Inglés', level: 'Profesional Completo' },
        { name: 'Portugués', level: 'Nativo' },
        { name: 'Español', level: 'Profesional' },
        { name: 'Mandarín', level: 'Próximo (planificado)' },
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
