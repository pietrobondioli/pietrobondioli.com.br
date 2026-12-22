import { HeartHandshake, Sparkles } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { unlockAchievement } from '@/lib/achievements';
import { MAX_CLAPS_PER_REQUEST, MAX_CLAPS_PER_USER_PER_ARTICLE } from '@/lib/claps';

interface Props {
  lang: string;
  slug: string;
  initialClaps: number;
  label: string;
  limitReachedText: string;
  errorText: string;
  clapsTemplateSingular: string;
  clapsTemplatePlural: string;
}

interface Burst {
  id: number;
  angle: number;
  distance: number;
  size: number;
}

export default function ClapButton({
  lang,
  slug,
  initialClaps,
  label,
  limitReachedText,
  errorText,
  clapsTemplateSingular,
  clapsTemplatePlural,
}: Props) {
  const shouldReduceMotion = useReducedMotion();
  const [totalClaps, setTotalClaps] = useState<number>(initialClaps);
  const [userClaps, setUserClaps] = useState<number>(0);
  const [bursts, setBursts] = useState<Burst[]>([]);
  const [floatingDelta, setFloatingDelta] = useState<number | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isPressed, setIsPressed] = useState(false);

  const pendingRef = useRef<number>(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const burstCounter = useRef<number>(0);

  const apiUrl = `/api/claps/${encodeURIComponent(lang)}/${encodeURIComponent(slug)}`;

  useEffect(() => {
    let active = true;
    fetch(apiUrl, { headers: { Accept: 'application/json' } })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (typeof data.claps === 'number') {
          setTotalClaps(Math.max(data.claps, initialClaps));
        }
        if (typeof data.userClaps === 'number') {
          setUserClaps(data.userClaps);
        }
      })
      .catch(() => {
        // Silently keep static initialClaps during local dev without Pages Functions
      });
    return () => {
      active = false;
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      while (pendingRef.current > 0) {
        const batch = Math.min(pendingRef.current, MAX_CLAPS_PER_REQUEST);
        pendingRef.current -= batch;
        void fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ count: batch }),
          keepalive: true,
        }).catch(() => {
          // Best-effort flush on unmount; ignore network errors
        });
      }
    };
  }, [apiUrl, initialClaps]);

  const flushPending = useCallback(async () => {
    const batch = Math.min(pendingRef.current, MAX_CLAPS_PER_REQUEST);
    if (batch <= 0) return;
    pendingRef.current -= batch;

    try {
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ count: batch }),
      });

      if (!res.ok) {
        if (res.status === 429) {
          setStatusMessage(limitReachedText);
        } else {
          setStatusMessage(errorText);
        }
        return;
      }

      const data = await res.json();
      if (typeof data.claps === 'number') {
        setTotalClaps(data.claps);
      }
      if (typeof data.userClaps === 'number') {
        setUserClaps(data.userClaps);
      }
      setStatusMessage(null);
    } catch {
      // Static local preview fallback: optimistic UI remains without noisy crash
      setStatusMessage(null);
    }

    if (pendingRef.current > 0) {
      timerRef.current = setTimeout(flushPending, 250);
    }
  }, [apiUrl, errorText, limitReachedText]);

  const handleClap = () => {
    if (userClaps >= MAX_CLAPS_PER_USER_PER_ARTICLE) {
      setStatusMessage(limitReachedText);
      return;
    }

    setTotalClaps((prev) => prev + 1);
    setUserClaps((prev) => {
      const next = prev + 1;
      if (next >= 5) {
        unlockAchievement('appreciator');
      }
      if (next >= MAX_CLAPS_PER_USER_PER_ARTICLE) {
        setStatusMessage(limitReachedText);
      }
      return next;
    });
    pendingRef.current += 1;

    setFloatingDelta((prev) => (prev ?? 0) + 1);
    setIsPressed(true);
    setTimeout(() => setIsPressed(false), 160);

    if (!shouldReduceMotion) {
      const batchId = ++burstCounter.current;
      const particles: Burst[] = Array.from({ length: 7 }, (_, i) => ({
        id: batchId * 100 + i,
        angle: (i * 360) / 7 + (batchId % 2) * 18,
        distance: 28 + (i % 3) * 10,
        size: i % 2 === 0 ? 5 : 4,
      }));
      setBursts((prev) => [...prev.slice(-14), ...particles]);
      setTimeout(() => {
        setBursts((prev) => prev.filter((p) => !particles.some((np) => np.id === p.id)));
      }, 620);
    }

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setFloatingDelta(null);
      void flushPending();
    }, 350);
  };

  const countLabel =
    totalClaps === 1
      ? clapsTemplateSingular
      : clapsTemplatePlural.replace('{n}', String(totalClaps));
  const atLimit = userClaps >= MAX_CLAPS_PER_USER_PER_ARTICLE;

  return (
    <div className="inline-flex flex-col items-start gap-2">
      <div className="relative inline-flex items-center gap-3">
        <div className="relative inline-flex items-center justify-center">
          {/* Particle burst */}
          <AnimatePresence>
            {bursts.map((p) => {
              const rad = (p.angle * Math.PI) / 180;
              const x = Math.cos(rad) * p.distance;
              const y = Math.sin(rad) * p.distance;
              return (
                <motion.span
                  key={p.id}
                  aria-hidden="true"
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0.6 }}
                  animate={{ x, y, opacity: 0, scale: 1.15 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute rounded-full bg-[var(--accent)]"
                  style={{ width: p.size, height: p.size }}
                />
              );
            })}
          </AnimatePresence>

          {/* Floating +N delta */}
          <AnimatePresence>
            {floatingDelta !== null && (
              <motion.span
                key={floatingDelta}
                aria-hidden="true"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 0, scale: 0.8 }}
                animate={{ opacity: 1, y: -32, scale: 1 }}
                exit={{ opacity: 0, y: -42 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-[var(--accent)] px-2 py-0.5 font-mono text-[11px] font-medium text-[#06211b] tabular-nums shadow-sm"
              >
                +{floatingDelta}
              </motion.span>
            )}
          </AnimatePresence>

          <motion.button
            type="button"
            onClick={handleClap}
            disabled={atLimit}
            aria-label={atLimit ? limitReachedText : label}
            whileHover={shouldReduceMotion || atLimit ? { scale: 1 } : { scale: 1.04 }}
            whileTap={shouldReduceMotion || atLimit ? { scale: 1 } : { scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 520, damping: 24 }}
            className={`relative inline-flex h-12 items-center gap-2.5 rounded-full border px-5 font-heading text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-65 ${
              isPressed || userClaps > 0
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--border-strong)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
            }`}
          >
            {userClaps > 0 ? (
              <Sparkles className="h-4 w-4 shrink-0" />
            ) : (
              <HeartHandshake className="h-4 w-4 shrink-0" />
            )}
            <span className="font-mono tabular-nums">{totalClaps}</span>
          </motion.button>
        </div>

        <span className="text-sm text-[var(--muted)]" aria-live="polite">
          {countLabel}
          {userClaps > 0 && (
            <span className="ml-2 font-mono text-xs text-[var(--accent)] tabular-nums">
              ({userClaps}/{MAX_CLAPS_PER_USER_PER_ARTICLE})
            </span>
          )}
        </span>
      </div>

      {statusMessage && (
        <p className="font-mono text-xs text-[var(--muted)]" role="status">
          {statusMessage}
        </p>
      )}
    </div>
  );
}
