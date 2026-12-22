import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { KeywordPreview } from '@/lib/profile';

interface Props {
  before: string;
  after: string;
  hint: string;
  keywords: KeywordPreview[];
}

export default function KineticHero({ before, after, hint, keywords }: Props) {
  const [activeId, setActiveId] = useState<string>(keywords[0]?.id ?? '');
  const shouldReduceMotion = useReducedMotion();

  const active = keywords.find((k) => k.id === activeId) ?? keywords[0];

  const transition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <div>
      <motion.h1
        initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={transition}
        className="font-display text-[clamp(2.25rem,5vw,3.9rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[var(--ink)]"
      >
        {before}
        {keywords.map((kw, idx) => {
          const isSelected = kw.id === activeId;
          const sep = idx === keywords.length - 1 ? '' : ', ';
          return (
            <span key={kw.id}>
              <button
                type="button"
                onMouseEnter={() => setActiveId(kw.id)}
                onFocus={() => setActiveId(kw.id)}
                onClick={() => setActiveId(kw.id)}
                aria-pressed={isSelected}
                aria-controls="keyword-preview-panel"
                className={`inline cursor-pointer rounded-sm border-b-2 px-0.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ring)] ${
                  isSelected
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'border-[var(--border-strong)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                }`}
              >
                {kw.label}
              </button>
              {sep}
            </span>
          );
        })}
        {after}
      </motion.h1>

      <div className="mt-6">
        <p className="font-mono text-xs text-[var(--muted)]">{hint}</p>

        <div
          id="keyword-preview-panel"
          role="region"
          aria-live="polite"
          className="mt-3 min-h-[116px] rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-4 sm:p-5"
        >
          <AnimatePresence mode="wait">
            {active && (
              <motion.div
                key={active.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }
                }
                className="flex flex-col gap-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                    <span className="font-heading text-sm font-semibold text-[var(--ink)]">
                      {active.label}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
                      {active.tag}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5" role="tablist" aria-label="Architecture keywords">
                    {keywords.map((kw) => (
                      <button
                        key={kw.id}
                        type="button"
                        role="tab"
                        aria-selected={kw.id === active.id}
                        onClick={() => setActiveId(kw.id)}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          kw.id === active.id
                            ? 'w-6 bg-[var(--accent)]'
                            : 'w-2 bg-[var(--border-strong)] hover:bg-[var(--muted)]'
                        }`}
                        aria-label={kw.label}
                      />
                    ))}
                  </div>
                </div>

                <p className="max-w-[66ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {active.summary}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {active.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[11px] text-[var(--muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
