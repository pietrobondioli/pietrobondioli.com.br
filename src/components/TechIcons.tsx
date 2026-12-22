import type { SVGProps } from 'react';

export type TechIconId =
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

type IconProps = SVGProps<SVGSVGElement>;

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

export function TechGlyph({ id, className }: { id: TechIconId; className?: string }) {
  const cls = className ?? 'h-4 w-4 shrink-0';
  switch (id) {
    case 'go':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cls}
          aria-hidden="true"
        >
          <path d="M3 10h3M2 13h4M10.5 8.5a3.5 3.5 0 1 0 0 7h1.5v-3.5h-2" />
          <circle cx="17.5" cy="12" r="3.5" />
        </svg>
      );
    case 'typescript':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cls}
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M7.5 11h4M9.5 11v6.5" />
          <path d="M17.2 12.2a1.7 1.7 0 0 0-1.6-1.2c-1 0-1.7.6-1.7 1.4 0 2.1 3.5 1.1 3.5 3.4 0 1-.8 1.7-2 1.7a2.1 2.1 0 0 1-1.9-1.1" />
        </svg>
      );
    case 'csharp':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cls}
          aria-hidden="true"
        >
          <path d="M10.5 8.8a4 4 0 1 0 0 6.4" />
          <path d="M14.5 9v6M18 9v6M13.3 10.7h6M13.3 13.3h6" />
        </svg>
      );
    case 'java':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cls}
          aria-hidden="true"
        >
          <path d="M5 10h11v4a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5v-4Z" />
          <path d="M16 11h2a2 2 0 1 1 0 4h-2" />
          <path d="M8 6.5c0-1 1-1.5 1-2.5M12 6.5c0-1 1-1.5 1-2.5" />
        </svg>
      );
    case 'react':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          className={cls}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'astro':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cls}
          aria-hidden="true"
        >
          <path d="M8 17 12 5l4 12" />
          <path d="M9.6 13h4.8" />
          <path d="M10.5 18.5c0 1.2.8 2 1.5 2s1.5-.8 1.5-2" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cls}
          aria-hidden="true"
        >
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
          <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
        </svg>
      );
    case 'redis':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cls}
          aria-hidden="true"
        >
          <path d="m12 4 9 4.5-9 4.5-9-4.5L12 4Z" />
          <path d="m3 12 9 4.5 9-4.5" />
          <path d="m3 16 9 4.5 9-4.5" />
        </svg>
      );
    case 'sqlite':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cls}
          aria-hidden="true"
        >
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M8 9h8M8 13h5M15 15.5l2 2" />
        </svg>
      );
    case 'docker':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cls}
          aria-hidden="true"
        >
          <path d="M4 13h14c.8 0 1.7-.4 2.2-1-.6 3.7-3.4 6.5-8.2 6.5-4.7 0-7.5-2.2-8-5.5Z" />
          <path d="M6 10h2.5v2.5H6zM9 10h2.5v2.5H9zM12 10h2.5v2.5H12zM9 7h2.5v2.5H9zM12 7h2.5v2.5H12z" />
        </svg>
      );
    case 'kubernetes':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cls}
          aria-hidden="true"
        >
          <polygon points="12 3 19.5 6.8 21 15 15.5 20.5 8.5 20.5 3 15 4.5 6.8 12 3" />
          <circle cx="12" cy="12" r="2.5" />
          <path d="M12 5.5v4M17.5 9.2l-3.5 1.7M16 17l-2.5-3M8 17l2.5-3M6.5 9.2l3.5 1.7" />
        </svg>
      );
    case 'aws':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cls}
          aria-hidden="true"
        >
          <path d="M6 15c2.2 1.8 5 2.5 8.2 2.1 1.6-.2 3-.8 4.2-1.7" />
          <path d="m16.5 14.5 2.5.4-.7 2.4" />
          <path d="M7.5 12.5 10 6l2.5 6.5M8.4 10.6h3.2M14.5 12.5V6h2.2a2 2 0 0 1 0 4h-2.2" />
        </svg>
      );
    case 'oci':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          className={cls}
          aria-hidden="true"
        >
          <rect x="3" y="7" width="18" height="10" rx="5" />
        </svg>
      );
    case 'terraform':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
          className={cls}
          aria-hidden="true"
        >
          <polygon points="4 4 9.5 7.2 9.5 13.5 4 10.3" />
          <polygon points="10.8 7.9 16.3 11.1 16.3 17.4 10.8 14.2" />
          <polygon points="10.8 15.6 16.3 18.8 16.3 21.5 10.8 18.3" />
          <polygon points="17.6 7.9 21 5.9 21 12.2 17.6 14.2" />
        </svg>
      );
    case 'github-actions':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cls}
          aria-hidden="true"
        >
          <circle cx="6" cy="7" r="2.2" />
          <circle cx="18" cy="7" r="2.2" />
          <circle cx="12" cy="17.5" r="2.2" />
          <path d="M8.2 7h7.6M7.2 8.9l3.7 6.7M16.8 8.9l-3.7 6.7" />
        </svg>
      );
    case 'ai-mcp':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cls}
          aria-hidden="true"
        >
          <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
          <circle cx="19" cy="18" r="1.5" />
          <circle cx="5.5" cy="17.5" r="1" />
        </svg>
      );
  }
}
