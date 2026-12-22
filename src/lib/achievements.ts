import type { Locale } from './i18n';

export type AchievementId =
  'polyglot' | 'night-owl' | 'keyboard-ninja' | 'appreciator' | 'explorer';

export interface AchievementDef {
  id: AchievementId;
  label: Record<Locale, string>;
  hint: Record<Locale, string>;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'polyglot',
    label: { en: 'Polyglot', pt: 'Poliglota', es: 'Políglota' },
    hint: {
      en: 'Visit EN, PT, and ES',
      pt: 'Visite EN, PT e ES',
      es: 'Visita EN, PT y ES',
    },
  },
  {
    id: 'night-owl',
    label: { en: 'Night Owl', pt: 'Coruja Noturna', es: 'Búho Nocturno' },
    hint: {
      en: 'Toggle Light / Dark theme',
      pt: 'Alterne entre Claro / Escuro',
      es: 'Cambia entre Claro / Oscuro',
    },
  },
  {
    id: 'keyboard-ninja',
    label: { en: 'Keyboard Ninja', pt: 'Atalho Mestre', es: 'Ninja del Teclado' },
    hint: {
      en: 'Open the Cmd/Ctrl+K palette',
      pt: 'Abra a paleta Cmd/Ctrl+K',
      es: 'Abre la paleta Cmd/Ctrl+K',
    },
  },
  {
    id: 'appreciator',
    label: { en: 'Appreciator', pt: 'Apreciador', es: 'Apreciador' },
    hint: {
      en: 'Clap 5+ times on an article',
      pt: 'Aplauda 5+ vezes em um artigo',
      es: 'Aplaude 5+ veces en un artículo',
    },
  },
  {
    id: 'explorer',
    label: { en: 'Explorer', pt: 'Explorador', es: 'Explorador' },
    hint: {
      en: 'Inspect a tech filter or open an article',
      pt: 'Use um filtro de tech ou abra um artigo',
      es: 'Usa un filtro tech o abre un artículo',
    },
  },
];

export const ACHIEVEMENT_STORAGE_KEY = 'pb_v2_achievements';
export const LOCALE_STORAGE_KEY = 'pb_v2_locales_seen';
export const ACHIEVEMENT_EVENT = 'pb:achievement';

export interface AchievementState {
  unlocked: AchievementId[];
  localesSeen: Locale[];
}

export function isAchievementId(value: string): value is AchievementId {
  return ACHIEVEMENTS.some((a) => a.id === value);
}

export function readUnlocked(): AchievementId[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(ACHIEVEMENT_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is AchievementId => typeof item === 'string' && isAchievementId(item)
    );
  } catch {
    return [];
  }
}

export function readLocalesSeen(): Locale[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is Locale => item === 'en' || item === 'pt' || item === 'es');
  } catch {
    return [];
  }
}

export function unlockAchievement(id: AchievementId): boolean {
  if (typeof window === 'undefined') return false;
  const current = readUnlocked();
  if (current.includes(id)) return false;
  const next = [...current, id];
  try {
    window.localStorage.setItem(ACHIEVEMENT_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota/privacy mode failures
  }
  window.dispatchEvent(new CustomEvent(ACHIEVEMENT_EVENT, { detail: { id, unlocked: next } }));
  return true;
}

export function recordLocaleVisit(locale: Locale): boolean {
  if (typeof window === 'undefined') return false;
  const seen = readLocalesSeen();
  const next = seen.includes(locale) ? seen : [...seen, locale];
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage failures
  }
  if (next.length >= 3) {
    return unlockAchievement('polyglot');
  }
  return false;
}
