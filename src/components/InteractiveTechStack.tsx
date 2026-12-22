import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import type { TechIconId } from '@/components/TechIcons';
import { TechGlyph } from '@/components/TechIcons';
import { unlockAchievement } from '@/lib/achievements';

export interface StackEntry {
  id: TechIconId;
  label: string;
  projects: Array<{ name: string; status: string; href: string; external?: boolean }>;
  articles: Array<{ title: string; href: string }>;
}

interface Props {
  entries: StackEntry[];
  projectsLabel: string;
  articlesLabel: string;
  emptyLabel: string;
  hint: string;
}

export default function InteractiveTechStack({
  entries,
  projectsLabel,
  articlesLabel,
  emptyLabel,
  hint,
}: Props) {
  const [selectedId, setSelectedId] = useState<TechIconId>(entries[0]?.id ?? 'go');
  const shouldReduceMotion = useReducedMotion();

  const active = entries.find((item) => item.id === selectedId) ?? entries[0];

  const handleSelect = (id: TechIconId) => {
    setSelectedId(id);
    unlockAchievement('explorer');
  };

  return (
    <div className="flex flex-col gap-5">
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Tech stack filter"
      >
        {entries.map((entry) => {
          const isSelected = entry.id === selectedId;
          return (
            <button
              key={entry.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onMouseEnter={() => setSelectedId(entry.id)}
              onFocus={() => setSelectedId(entry.id)}
              onClick={() => handleSelect(entry.id)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-xs transition-colors duration-150 ${
                isSelected
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-medium'
                  : 'border-[var(--border)] bg-[var(--bg)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
              }`}
            >
              <TechGlyph id={entry.id} className="h-3.5 w-3.5 shrink-0" />
              <span>{entry.label}</span>
            </button>
          );
        })}
      </div>

      <p className="font-mono text-[11px] text-[var(--muted)]">{hint}</p>

      <div className="min-h-[120px] rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-5">
        <AnimatePresence mode="wait">
          {active && (
            <motion.div
              key={active.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
              transition={
                shouldReduceMotion ? { duration: 0 } : { duration: 0.18, ease: [0.22, 1, 0.36, 1] }
              }
              className="grid gap-6 sm:grid-cols-2"
            >
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
                  {projectsLabel} · {active.label}
                </h3>
                {active.projects.length === 0 ? (
                  <p className="mt-2 text-xs text-[var(--muted)]">{emptyLabel}</p>
                ) : (
                  <ul className="mt-2.5 space-y-2">
                    {active.projects.map((proj) => (
                      <li key={proj.name}>
                        <a
                          href={proj.href}
                          target={proj.external ? '_blank' : undefined}
                          rel={proj.external ? 'noopener noreferrer' : undefined}
                          className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
                        >
                          <span>{proj.name}</span>
                          <span className="font-mono text-[11px] font-normal text-[var(--muted)]">
                            {proj.status}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
                  {articlesLabel} · {active.label}
                </h3>
                {active.articles.length === 0 ? (
                  <p className="mt-2 text-xs text-[var(--muted)]">{emptyLabel}</p>
                ) : (
                  <ul className="mt-2.5 space-y-2">
                    {active.articles.map((art) => (
                      <li key={art.href}>
                        <a
                          href={art.href}
                          className="group inline-flex items-start gap-1.5 text-sm text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent)]"
                        >
                          <span className="line-clamp-1">{art.title}</span>
                          <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--muted)] group-hover:text-[var(--accent)]" />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
