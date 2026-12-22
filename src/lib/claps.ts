export const MAX_CLAPS_PER_REQUEST = 10;
export const MAX_CLAPS_PER_USER_PER_ARTICLE = 50;
export const ALLOWED_CLAP_LANGS = ['en', 'pt', 'es'] as const;

export interface ClapValidationResult {
  ok: boolean;
  count?: number;
  error?: string;
}

export function validateClapPath(lang: string, slug: string): boolean {
  if (!(ALLOWED_CLAP_LANGS as readonly string[]).includes(lang)) return false;
  return /^[a-z0-9][a-z0-9-]{0,180}$/.test(slug);
}

export function validateClapIncrement(rawCount: unknown): ClapValidationResult {
  if (typeof rawCount !== 'number' || !Number.isInteger(rawCount)) {
    return { ok: false, error: 'count must be an integer between 1 and 10' };
  }
  if (rawCount < 1 || rawCount > MAX_CLAPS_PER_REQUEST) {
    return { ok: false, error: `count must be between 1 and ${MAX_CLAPS_PER_REQUEST}` };
  }
  return { ok: true, count: rawCount };
}

export function computeClapUpdate(
  currentTotal: number,
  currentUserClaps: number,
  requestedIncrement: number
): { nextTotal: number; nextUserClaps: number; applied: number } {
  const safeTotal = Math.max(0, Math.floor(currentTotal));
  const safeUser = Math.max(0, Math.floor(currentUserClaps));
  const remaining = Math.max(0, MAX_CLAPS_PER_USER_PER_ARTICLE - safeUser);
  const applied = Math.min(Math.max(0, requestedIncrement), remaining);
  return {
    nextTotal: safeTotal + applied,
    nextUserClaps: safeUser + applied,
    applied,
  };
}

export function getClapStorageKey(lang: string, slug: string): string {
  return `claps:${lang}/${slug}`;
}

export function getUserClapStorageKey(lang: string, slug: string, ipHash: string): string {
  return `userclaps:${lang}/${slug}:${ipHash}`;
}

export async function hashClientIp(ip: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(`${salt}::${ip}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}
