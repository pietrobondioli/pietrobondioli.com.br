import {
  BookOpen,
  Compass,
  Copy,
  FileText,
  FolderGit2,
  Home,
  Languages,
  Moon,
  Search,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { unlockAchievement } from '@/lib/achievements';
import type { Locale } from '@/lib/i18n';

export interface PaletteArticle {
  title: string;
  excerpt: string;
  category: string;
  url: string;
}

interface Props {
  locale: Locale;
  email: string;
  articles: PaletteArticle[];
  labels: {
    placeholder: string;
    empty: string;
    pages: string;
    articles: string;
    actions: string;
    home: string;
    projects: string;
    about: string;
    articlesPage: string;
    toggleTheme: string;
    copyEmail: string;
    copiedEmail: string;
    switchLang: string;
  };
  langUrls: Record<Locale, string>;
}

interface PaletteItem {
  id: string;
  group: 'pages' | 'articles' | 'actions';
  label: string;
  sub?: string;
  keywords: string;
  icon: 'home' | 'projects' | 'about' | 'articles' | 'article' | 'theme' | 'copy' | 'lang';
  action: () => void;
}

export default function CommandPalette({ locale, email, articles, labels, langUrls }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((prev) => {
          const next = !prev;
          if (next) {
            unlockAchievement('keyboard-ninja');
          }
          return next;
        });
      } else if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    const onOpenEvent = () => {
      unlockAchievement('keyboard-ninja');
      setOpen(true);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pb:open-palette', onOpenEvent);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pb:open-palette', onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const allItems = useMemo<PaletteItem[]>(() => {
    const navigate = (url: string) => {
      setOpen(false);
      window.location.href = url;
    };

    const pages: PaletteItem[] = [
      {
        id: 'nav-home',
        group: 'pages',
        label: labels.home,
        sub: `/${locale}/`,
        keywords: 'home start index',
        icon: 'home',
        action: () => navigate(`/${locale}/`),
      },
      {
        id: 'nav-projects',
        group: 'pages',
        label: labels.projects,
        sub: `/${locale}/projects`,
        keywords: 'projects quati tanoshi randonamer brasil interface',
        icon: 'projects',
        action: () => navigate(`/${locale}/projects`),
      },
      {
        id: 'nav-about',
        group: 'pages',
        label: labels.about,
        sub: `/${locale}/about`,
        keywords: 'about timeline resume experience education',
        icon: 'about',
        action: () => navigate(`/${locale}/about`),
      },
      {
        id: 'nav-articles',
        group: 'pages',
        label: labels.articlesPage,
        sub: `/${locale}/articles`,
        keywords: 'articles blog writing guides',
        icon: 'articles',
        action: () => navigate(`/${locale}/articles`),
      },
    ];

    const actions: PaletteItem[] = [
      {
        id: 'act-theme',
        group: 'actions',
        label: labels.toggleTheme,
        keywords: 'theme dark light mode night owl',
        icon: 'theme',
        action: () => {
          const isDark = document.documentElement.classList.contains('dark');
          const next = isDark ? 'light' : 'dark';
          document.documentElement.classList.toggle('dark', next === 'dark');
          document.documentElement.dataset.theme = next;
          try {
            window.localStorage.setItem('theme', next);
          } catch {
            // Ignore storage errors
          }
          unlockAchievement('night-owl');
          window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: next } }));
          setOpen(false);
        },
      },
      {
        id: 'act-email',
        group: 'actions',
        label: copied ? labels.copiedEmail : labels.copyEmail,
        sub: email,
        keywords: 'email copy contact mail',
        icon: 'copy',
        action: () => {
          void navigator.clipboard?.writeText(email);
          setCopied(true);
          setTimeout(() => {
            setCopied(false);
            setOpen(false);
          }, 700);
        },
      },
      ...(['en', 'pt', 'es'] as const)
        .filter((loc) => loc !== locale)
        .map<PaletteItem>((loc) => ({
          id: `lang-${loc}`,
          group: 'actions',
          label: `${labels.switchLang}: ${loc.toUpperCase()}`,
          sub: langUrls[loc],
          keywords: `language locale ${loc}`,
          icon: 'lang',
          action: () => navigate(langUrls[loc]),
        })),
    ];

    const articleItems: PaletteItem[] = articles.map((art) => ({
      id: `art-${art.url}`,
      group: 'articles',
      label: art.title,
      sub: art.category,
      keywords: `${art.title} ${art.excerpt} ${art.category}`,
      icon: 'article',
      action: () => navigate(art.url),
    }));

    return [...pages, ...actions, ...articleItems];
  }, [articles, copied, email, labels, langUrls, locale]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return allItems.slice(0, 14);
    }
    const tokens = q.split(/\s+/).filter(Boolean);
    return allItems.filter((item) => {
      const hay = `${item.label} ${item.sub ?? ''} ${item.keywords}`.toLowerCase();
      return tokens.every((tok) => hay.includes(tok));
    });
  }, [allItems, query]);

  const renderIcon = (kind: PaletteItem['icon']) => {
    const cls = 'h-4 w-4 shrink-0 text-[var(--muted)]';
    switch (kind) {
      case 'home':
        return <Home className={cls} />;
      case 'projects':
        return <FolderGit2 className={cls} />;
      case 'about':
        return <Compass className={cls} />;
      case 'articles':
        return <BookOpen className={cls} />;
      case 'article':
        return <FileText className={cls} />;
      case 'theme':
        return <Moon className={cls} />;
      case 'copy':
        return <Copy className={cls} />;
      case 'lang':
        return <Languages className={cls} />;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#061813]/60 px-4 pt-[14vh] backdrop-blur-[2px]"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98, y: -4 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--muted)]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setActiveIndex((prev) =>
                      filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
                    );
                  } else if (e.key === 'Enter' && filtered[activeIndex]) {
                    e.preventDefault();
                    filtered[activeIndex].action();
                  }
                }}
                placeholder={labels.placeholder}
                className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none"
              />
              <kbd className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted)]">
                ESC
              </kbd>
            </div>

            <div className="max-h-[340px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-[var(--muted)]">{labels.empty}</p>
              ) : (
                <ul className="space-y-0.5">
                  {filtered.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={item.action}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                            isActive
                              ? 'bg-[var(--accent-soft)] text-[var(--ink)]'
                              : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]'
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            {renderIcon(item.icon)}
                            <span className="truncate text-sm font-medium">{item.label}</span>
                          </div>
                          {item.sub && (
                            <span className="shrink-0 font-mono text-[11px] text-[var(--muted)]">
                              {item.sub}
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
