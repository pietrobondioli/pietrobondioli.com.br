import type { SVGProps } from 'react';

export type TechIconId =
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

type IconProps = SVGProps<SVGSVGElement>;

/** Authentic brand colors tuned for clean contrast in both light and dark modes */
export const TECH_BRAND_COLORS: Record<TechIconId, string> = {
  csharp: 'text-[#68217A] dark:text-[#b47fe0]',
  go: 'text-[#0086a8] dark:text-[#00ADD8]',
  typescript: 'text-[#3178C6] dark:text-[#5da0ea]',
  javascript: 'text-[#b58900] dark:text-[#F7DF1E]',
  java: 'text-[#d97706] dark:text-[#f59e0b]',
  sql: 'text-[#0284c7] dark:text-[#38bdf8]',
  python: 'text-[#3776AB] dark:text-[#60a5fa]',
  dotnet: 'text-[#512BD4] dark:text-[#9f80ff]',
  nodejs: 'text-[#2b812b] dark:text-[#52c452]',
  'spring-boot': 'text-[#4e8f29] dark:text-[#6DB33F]',
  cdc: 'text-[#0f766e] dark:text-[#34d399]',
  'event-sourcing': 'text-[#0d9488] dark:text-[#2dd4bf]',
  microservices: 'text-[#4f46e5] dark:text-[#818cf8]',
  'rest-apis': 'text-[#0369a1] dark:text-[#38bdf8]',
  graphql: 'text-[#E10098] dark:text-[#f472b6]',
  sse: 'text-[#059669] dark:text-[#34d399]',
  temporal: 'text-[#1e293b] dark:text-[#e2e8f0]',
  kafka: 'text-[#18181b] dark:text-[#e4e4e7]',
  rabbitmq: 'text-[#e05500] dark:text-[#FF7824]',
  redis: 'text-[#DC382D] dark:text-[#f87171]',
  mcp: 'text-[#0f766e] dark:text-[#34d399]',
  langchain: 'text-[#1C3C3C] dark:text-[#5eead4]',
  langgraph: 'text-[#0f766e] dark:text-[#6ee7b7]',
  'spring-ai': 'text-[#4e8f29] dark:text-[#6DB33F]',
  openai: 'text-[#10a37f] dark:text-[#34d399]',
  react: 'text-[#0284c7] dark:text-[#61DAFB]',
  nextjs: 'text-[#0f172a] dark:text-[#f8fafc]',
  astro: 'text-[#e04f00] dark:text-[#FF5D01]',
  vite: 'text-[#646CFF] dark:text-[#8c92ff]',
  tailwindcss: 'text-[#0891b2] dark:text-[#22d3ee]',
  postgresql: 'text-[#336791] dark:text-[#6b9cd9]',
  'sql-server': 'text-[#CC2927] dark:text-[#f87171]',
  mysql: 'text-[#00758F] dark:text-[#4ea5bd]',
  mongodb: 'text-[#3d8c3f] dark:text-[#55c758]',
  dynamodb: 'text-[#4053D6] dark:text-[#7c8cff]',
  sqlite: 'text-[#0284C7] dark:text-[#38bdf8]',
  's3-storage': 'text-[#569A31] dark:text-[#7ec958]',
  aws: 'text-[#d97706] dark:text-[#FF9900]',
  oci: 'text-[#d60000] dark:text-[#ff4d4d]',
  kubernetes: 'text-[#326CE5] dark:text-[#6695ff]',
  docker: 'text-[#2496ED] dark:text-[#54b0f7]',
  terraform: 'text-[#7B42BC] dark:text-[#a875e8]',
  istio: 'text-[#466BB0] dark:text-[#7a9ee0]',
  opentelemetry: 'text-[#b87300] dark:text-[#F5A800]',
  prometheus: 'text-[#E6522C] dark:text-[#ff7854]',
  grafana: 'text-[#d95b00] dark:text-[#F46800]',
  'github-actions': 'text-[#2088FF] dark:text-[#5aa6ff]',
  'azure-devops': 'text-[#0078D7] dark:text-[#4ba9f5]',
  playwright: 'text-[#2EAD33] dark:text-[#52c956]',
  cypress: 'text-[#334155] dark:text-[#cbd5e1]',
  testcontainers: 'text-[#6d28d9] dark:text-[#a78bfa]',
};

export function GitHubIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function TechGlyph({
  id,
  className,
  colored = true,
}: {
  id: TechIconId;
  className?: string;
  colored?: boolean;
}) {
  const colorCls = colored ? TECH_BRAND_COLORS[id] : '';
  const cls = `${className ?? 'h-3.5 w-3.5 shrink-0'} ${colorCls}`.trim();
  const baseProps = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.85',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: cls,
    'aria-hidden': true as const,
  };

  switch (id) {
    case 'csharp':
      return (
        <svg {...baseProps} aria-hidden="true">
          <path d="M10.5 8.8a4 4 0 1 0 0 6.4" />
          <path d="M14.5 9v6M18 9v6M13.3 10.7h6M13.3 13.3h6" />
        </svg>
      );
    case 'go':
      return (
        <svg {...baseProps} aria-hidden="true">
          <path d="M3 10h3M2 13h4M10.5 8.5a3.5 3.5 0 1 0 0 7h1.5v-3.5h-2" />
          <circle cx="17.5" cy="12" r="3.5" />
        </svg>
      );
    case 'typescript':
      return (
        <svg {...baseProps} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M7.5 11h4M9.5 11v6.5" />
          <path d="M17.2 12.2a1.7 1.7 0 0 0-1.6-1.2c-1 0-1.7.6-1.7 1.4 0 2.1 3.5 1.1 3.5 3.4 0 1-.8 1.7-2 1.7a2.1 2.1 0 0 1-1.9-1.1" />
        </svg>
      );
    case 'javascript':
      return (
        <svg {...baseProps} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M10 11v4.2a1.8 1.8 0 0 1-1.8 1.8c-.6 0-1.1-.2-1.4-.6" />
          <path d="M16.8 12.1a1.5 1.5 0 0 0-1.4-1.1c-.9 0-1.5.5-1.5 1.2 0 1.9 3.1 1 3.1 3.1 0 .9-.7 1.6-1.8 1.6a1.9 1.9 0 0 1-1.7-1" />
        </svg>
      );
    case 'java':
      return (
        <svg {...baseProps} aria-hidden="true">
          <path d="M5 10h11v4a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5v-4Z" />
          <path d="M16 11h2a2 2 0 1 1 0 4h-2" />
          <path d="M8 6.5c0-1 1-1.5 1-2.5M12 6.5c0-1 1-1.5 1-2.5" />
        </svg>
      );
    case 'sql':
      return (
        <svg {...baseProps} aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="2.8" />
          <path d="M5 6v6c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8V6" />
          <path d="M5 12v6c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-6" />
        </svg>
      );
    case 'python':
      return (
        <svg {...baseProps} aria-hidden="true">
          <path d="M9 6a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3v4a2 2 0 0 1-2 2H9a2 2 0 0 0-2 2v4" />
          <path d="M15 18a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3v-4" />
          <circle cx="11" cy="6.5" r="0.7" fill="currentColor" stroke="none" />
          <circle cx="13" cy="17.5" r="0.7" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'dotnet':
      return (
        <svg {...baseProps} aria-hidden="true">
          <circle cx="5.5" cy="16.5" r="1.2" fill="currentColor" stroke="none" />
          <path d="M9 17V7l5.5 10V7" />
          <path d="M17.5 17V7h3M17.5 12h2.5M17.5 17h3" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg {...baseProps} aria-hidden="true">
          <polygon points="12 3 20 7.5 20 16.5 12 21 4 16.5 4 7.5" />
          <path d="M12 8v8" />
          <path d="M8.5 10.5 12 8.5l3.5 2" />
        </svg>
      );
    case 'spring-boot':
    case 'spring-ai':
      return (
        <svg {...baseProps} aria-hidden="true">
          <path d="M20 4c-5 0-12 2-14 9a7 7 0 0 0 7 7c7-2 7-11 7-16Z" />
          <path d="M6 19c2-4 5-7 9-9" />
        </svg>
      );
    case 'cdc':
      return (
        <svg {...baseProps} aria-hidden="true">
          <path d="M4 8h11l-3-3" />
          <path d="M20 16H9l3 3" />
          <circle cx="18" cy="8" r="2" />
          <circle cx="6" cy="16" r="2" />
        </svg>
      );
    case 'event-sourcing':
      return (
        <svg {...baseProps} aria-hidden="true">
          <circle cx="5" cy="6" r="2" />
          <circle cx="12" cy="12" r="2" />
          <circle cx="19" cy="18" r="2" />
          <path d="M6.5 7.5 10.5 10.5M13.5 13.5 17.5 16.5" />
        </svg>
      );
    case 'microservices':
      return (
        <svg {...baseProps} aria-hidden="true">
          <rect x="3" y="3" width="6" height="6" rx="1.5" />
          <rect x="15" y="3" width="6" height="6" rx="1.5" />
          <rect x="9" y="15" width="6" height="6" rx="1.5" />
          <path d="M9 6h6M6 9l4 6M18 9l-4 6" />
        </svg>
      );
    case 'rest-apis':
      return (
        <svg {...baseProps} aria-hidden="true">
          <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12" />
        </svg>
      );
    case 'graphql':
      return (
        <svg {...baseProps} aria-hidden="true">
          <polygon points="12 3 19.8 7.5 19.8 16.5 12 21 4.2 16.5 4.2 7.5" />
          <polygon points="12 3 19.8 16.5 4.2 16.5" strokeWidth="1.3" />
        </svg>
      );
    case 'sse':
      return (
        <svg {...baseProps} aria-hidden="true">
          <circle cx="6" cy="18" r="1.5" fill="currentColor" stroke="none" />
          <path d="M6 12a6 6 0 0 1 6 6" />
          <path d="M6 7a11 11 0 0 1 11 11" />
        </svg>
      );
    case 'temporal':
      return (
        <svg {...baseProps} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7.5V12l3.5 2" />
        </svg>
      );
    case 'kafka':
      return (
        <svg {...baseProps} aria-hidden="true">
          <circle cx="8" cy="12" r="2.6" />
          <circle cx="17" cy="6.5" r="2" />
          <circle cx="17" cy="12" r="2" />
          <circle cx="17" cy="17.5" r="2" />
          <path d="M10.4 10.7 15.2 7.6M10.6 12H15M10.4 13.3l4.8 3.1" />
        </svg>
      );
    case 'rabbitmq':
      return (
        <svg {...baseProps} aria-hidden="true">
          <rect x="4" y="10" width="16" height="10" rx="2" />
          <path d="M8 10V5M13 10V6" />
          <rect x="13" y="14" width="3" height="2.5" rx="0.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'redis':
      return (
        <svg {...baseProps} aria-hidden="true">
          <path d="m12 4 9 4.5-9 4.5-9-4.5L12 4Z" />
          <path d="m3 12 9 4.5 9-4.5" />
          <path d="m3 16 9 4.5 9-4.5" />
        </svg>
      );
    case 'mcp':
      return (
        <svg {...baseProps} aria-hidden="true">
          <circle cx="6" cy="12" r="2.2" />
          <circle cx="18" cy="7" r="2.2" />
          <circle cx="18" cy="17" r="2.2" />
          <path d="M8.1 11.2 15.9 7.8M8.1 12.8l7.8 3.4" />
        </svg>
      );
    case 'langchain':
    case 'langgraph':
      return (
        <svg {...baseProps} aria-hidden="true">
          <path d="M10 13a4 4 0 0 0 5.6.2l2.6-2.6a4 4 0 0 0-5.6-5.6l-1.4 1.4" />
          <path d="M14 11a4 4 0 0 0-5.6-.2l-2.6 2.6a4 4 0 0 0 5.6 5.6l1.4-1.4" />
        </svg>
      );
    case 'openai':
      return (
        <svg {...baseProps} aria-hidden="true">
          <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
          <circle cx="19" cy="18" r="1.4" />
        </svg>
      );
    case 'react':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.65"
          className={cls}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="1.9" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg {...baseProps} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M9 15.5V8.5l7.5 9.5" />
          <path d="M15 8.5v4" />
        </svg>
      );
    case 'astro':
      return (
        <svg {...baseProps} aria-hidden="true">
          <path d="M8 17 12 5l4 12" />
          <path d="M9.6 13h4.8" />
          <path d="M10.5 18.5c0 1.2.8 2 1.5 2s1.5-.8 1.5-2" />
        </svg>
      );
    case 'vite':
      return (
        <svg {...baseProps} aria-hidden="true">
          <path d="M4 5.5 12 19l8-13.5-8 2.2-8-2.2Z" />
          <path d="M12.5 4 10 11h3.5l-1.5 5" />
        </svg>
      );
    case 'tailwindcss':
      return (
        <svg {...baseProps} aria-hidden="true">
          <path d="M4 11c1-3 3-4.5 5.5-4.5 3.5 0 4 2.5 6.5 2.5 1.8 0 3-.8 4-2.5" />
          <path d="M4 17c1-3 3-4.5 5.5-4.5 3.5 0 4 2.5 6.5 2.5 1.8 0 3-.8 4-2.5" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg {...baseProps} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="6.5" ry="2.8" />
          <path d="M5.5 6.5v5.5c0 1.6 2.9 2.8 6.5 2.8s6.5-1.2 6.5-2.8V6.5" />
          <path d="M5.5 12v5.5c0 1.6 2.9 2.8 6.5 2.8s6.5-1.2 6.5-2.8V12" />
        </svg>
      );
    case 'sql-server':
      return (
        <svg {...baseProps} aria-hidden="true">
          <rect x="4" y="4" width="16" height="6" rx="1.5" />
          <rect x="4" y="14" width="16" height="6" rx="1.5" />
          <path d="M8 7h.01M8 17h.01M12 10v4" />
        </svg>
      );
    case 'mysql':
      return (
        <svg {...baseProps} aria-hidden="true">
          <path d="M4 17c3-1 5-4 6-8 1.5-2.5 4.5-3.5 7-2 1.5 1 2 2.5 3 3-2 0-3 1-3.5 2.5-1 3-4.5 5.5-8.5 5.5" />
          <circle cx="15" cy="9.5" r="0.6" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg {...baseProps} aria-hidden="true">
          <path d="M12 3c3.5 4 5 7.2 5 10.5A5 5 0 0 1 12 19a5 5 0 0 1-5-5.5C7 10.2 8.5 7 12 3Z" />
          <path d="M12 19v2.5M12 8v9" />
        </svg>
      );
    case 'dynamodb':
      return (
        <svg {...baseProps} aria-hidden="true">
          <ellipse cx="12" cy="6" rx="6.5" ry="2.5" />
          <path d="M5.5 6v12c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5V6" />
          <path d="M13 10.5 10 14h4l-2 3.5" />
        </svg>
      );
    case 'sqlite':
      return (
        <svg {...baseProps} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M8 9h8M8 13h5M15 15.5l2 2" />
        </svg>
      );
    case 's3-storage':
      return (
        <svg {...baseProps} aria-hidden="true">
          <path d="M5 7h14l-1.5 11.5a2 2 0 0 1-2 1.5H8.5a2 2 0 0 1-2-1.5L5 7Z" />
          <path d="M7.5 7a4.5 4.5 0 0 1 9 0" />
        </svg>
      );
    case 'aws':
      return (
        <svg {...baseProps} aria-hidden="true">
          <path d="M6 15.5c2.2 1.8 5 2.5 8.2 2.1 1.6-.2 3-.8 4.2-1.7" />
          <path d="m16.5 15 2.5.4-.7 2.4" />
          <path d="M7.5 12.5 10 6l2.5 6.5M8.4 10.6h3.2M14.5 12.5V6h2.2a2 2 0 0 1 0 4h-2.2" />
        </svg>
      );
    case 'oci':
      return (
        <svg {...baseProps} aria-hidden="true">
          <rect x="3" y="7" width="18" height="10" rx="5" />
        </svg>
      );
    case 'kubernetes':
      return (
        <svg {...baseProps} aria-hidden="true">
          <polygon points="12 3 19.5 6.8 21 15 15.5 20.5 8.5 20.5 3 15 4.5 6.8 12 3" />
          <circle cx="12" cy="12" r="2.5" />
          <path d="M12 5.5v4M17.5 9.2l-3.5 1.7M16 17l-2.5-3M8 17l2.5-3M6.5 9.2l3.5 1.7" />
        </svg>
      );
    case 'docker':
      return (
        <svg {...baseProps} aria-hidden="true">
          <path d="M4 13h14c.8 0 1.7-.4 2.2-1-.6 3.7-3.4 6.5-8.2 6.5-4.7 0-7.5-2.2-8-5.5Z" />
          <path d="M6 10h2.5v2.5H6zM9 10h2.5v2.5H9zM12 10h2.5v2.5H12zM9 7h2.5v2.5H9zM12 7h2.5v2.5H12z" />
        </svg>
      );
    case 'terraform':
      return (
        <svg {...baseProps} aria-hidden="true">
          <polygon points="4 4 9.5 7.2 9.5 13.5 4 10.3" />
          <polygon points="10.8 7.9 16.3 11.1 16.3 17.4 10.8 14.2" />
          <polygon points="10.8 15.6 16.3 18.8 16.3 21.5 10.8 18.3" />
          <polygon points="17.6 7.9 21 5.9 21 12.2 17.6 14.2" />
        </svg>
      );
    case 'istio':
      return (
        <svg {...baseProps} aria-hidden="true">
          <path d="M6 18h12L12 3 6 18Z" />
          <path d="M12 3v15" />
          <path d="M5 20.5h14" />
        </svg>
      );
    case 'opentelemetry':
      return (
        <svg {...baseProps} aria-hidden="true">
          <circle cx="12" cy="12" r="8" />
          <path d="m12 12 4.5-4.5" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'prometheus':
      return (
        <svg {...baseProps} aria-hidden="true">
          <path d="M12 3c2 3 4 5.2 4 8a4 4 0 0 1-8 0c0-2.8 2-5 4-8Z" />
          <path d="M7 18h10M8.5 20.5h7" />
        </svg>
      );
    case 'grafana':
      return (
        <svg {...baseProps} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7a5 5 0 1 1-4.5 7.2" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case 'github-actions':
      return (
        <svg {...baseProps} aria-hidden="true">
          <circle cx="6" cy="7" r="2.2" />
          <circle cx="18" cy="7" r="2.2" />
          <circle cx="12" cy="17.5" r="2.2" />
          <path d="M8.2 7h7.6M7.2 8.9l3.7 6.7M16.8 8.9l-3.7 6.7" />
        </svg>
      );
    case 'azure-devops':
      return (
        <svg {...baseProps} aria-hidden="true">
          <path d="M4 15V9l8-4 8 4v6l-5 4v-8l-3-2-3 2v8l-5-4Z" />
        </svg>
      );
    case 'playwright':
      return (
        <svg {...baseProps} aria-hidden="true">
          <path d="M4 8c0-1.5 3.5-3 8-3s8 1.5 8 3v4a8 8 0 0 1-16 0V8Z" />
          <path d="M9 11h.01M15 11h.01M9.5 15c1.5 1 3.5 1 5 0" />
        </svg>
      );
    case 'cypress':
      return (
        <svg {...baseProps} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M10.5 9.5a3 3 0 1 0 0 5M14.5 9.5l1.5 4.5 1.5-4.5M15.8 14.5c-.4 1.2-1 1.8-1.8 2" />
        </svg>
      );
    case 'testcontainers':
      return (
        <svg {...baseProps} aria-hidden="true">
          <rect x="3" y="7" width="18" height="11" rx="2" />
          <path d="M8 7v11M12 7v11M16 7v11" />
        </svg>
      );
  }
}
