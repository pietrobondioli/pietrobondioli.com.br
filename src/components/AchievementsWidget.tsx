import { Award, Check } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import {
  ACHIEVEMENT_EVENT,
  ACHIEVEMENTS,
  type AchievementId,
  readUnlocked,
  recordLocaleVisit,
  unlockAchievement,
} from '@/lib/achievements';
import type { Locale } from '@/lib/i18n';

interface Props {
  locale: Locale;
  isArticlePage?: boolean;
}

export default function AchievementsWidget({ locale, isArticlePage = false }: Props) {
  const [unlocked, setUnlocked] = useState<AchievementId[]>([]);
  const [open, setOpen] = useState(false);
  const [toastId, setToastId] = useState<AchievementId | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setUnlocked(readUnlocked());
    recordLocaleVisit(locale);
    if (isArticlePage) {
      unlockAchievement('explorer');
    }

    // One-time subtle browser console greeting
    const flag = '__pb_console_greeted__';
    if (!(window as unknown as Record<string, boolean>)[flag]) {
      (window as unknown as Record<string, boolean>)[flag] = true;
      console.info(
        '%cPietro Bondioli %c· pietrobondioli.com.br\n%cSource: https://github.com/pietrobondioli/pietrobondioli.com.br\nContact: dev@pietrobondioli.com.br',
        'color:#34d399;font-weight:700;font-size:13px;',
        'color:#94a3b8;font-size:12px;',
        'color:#cbd5e1;font-size:11px;'
      );
    }

    let toastTimer: ReturnType<typeof setTimeout> | null = null;
    const onAchievement = (event: Event) => {
      const custom = event as CustomEvent<{ id: AchievementId; unlocked: AchievementId[] }>;
      setUnlocked(custom.detail.unlocked);
      setToastId(custom.detail.id);
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => setToastId(null), 3200);
    };

    window.addEventListener(ACHIEVEMENT_EVENT, onAchievement);
    return () => {
      window.removeEventListener(ACHIEVEMENT_EVENT, onAchievement);
      if (toastTimer) clearTimeout(toastTimer);
    };
  }, [locale, isArticlePage]);

  const toastDef = toastId ? ACHIEVEMENTS.find((a) => a.id === toastId) : null;

  return (
    <>
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded px-1.5 py-0.5 font-mono text-[11px] text-[var(--color-spine-muted)]/80 transition-colors hover:bg-[var(--color-spine-elevated)] hover:text-[var(--color-spine-highlight)]"
          title="Exploration notes"
        >
          <Award className="h-3.5 w-3.5 text-[var(--color-spine-accent)]" aria-hidden="true" />
          <span className="tabular-nums">
            {unlocked.length}/{ACHIEVEMENTS.length}
          </span>
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-9 left-0 z-50 w-60 rounded-lg border border-[var(--color-spine-border)] bg-[var(--color-spine-elevated)] p-3 text-[var(--color-spine-text)] shadow-xl"
            >
              <ul className="space-y-2">
                {ACHIEVEMENTS.map((item) => {
                  const done = unlocked.includes(item.id);
                  return (
                    <li key={item.id} className="flex items-start gap-2 text-xs">
                      <span
                        className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                          done
                            ? 'border-[var(--color-spine-accent)] bg-[var(--color-spine-accent)] text-[#06211b]'
                            : 'border-[var(--color-spine-border)] text-transparent'
                        }`}
                      >
                        <Check className="h-2.5 w-2.5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p
                          className={
                            done
                              ? 'font-medium text-[var(--color-spine-text)]'
                              : 'text-[var(--color-spine-muted)]'
                          }
                        >
                          {item.label[locale]}
                        </p>
                        <p className="text-[11px] leading-snug text-[var(--color-spine-muted)]/75">
                          {item.hint[locale]}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Subtle unlock toast */}
      <AnimatePresence>
        {toastDef && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-lg border border-[var(--color-spine-border)] bg-[var(--color-spine)] px-4 py-2.5 text-xs text-[var(--color-spine-text)] shadow-lg"
          >
            <Award
              className="h-4 w-4 shrink-0 text-[var(--color-spine-accent)]"
              aria-hidden="true"
            />
            <span className="font-heading font-semibold">{toastDef.label[locale]}</span>
            <span className="text-[var(--color-spine-muted)]">· {toastDef.hint[locale]}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
