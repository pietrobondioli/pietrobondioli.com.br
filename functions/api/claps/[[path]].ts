import clapsSeed from '../../../data/claps-seed.json';
import {
  computeClapUpdate,
  getClapStorageKey,
  getUserClapStorageKey,
  hashClientIp,
  MAX_CLAPS_PER_USER_PER_ARTICLE,
  validateClapIncrement,
  validateClapPath,
} from '../../../src/lib/claps';

interface KVNamespaceLike {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
}

interface Env {
  CLAPS_KV?: KVNamespaceLike;
  CLAPS_SALT?: string;
}

interface EventContext {
  request: Request;
  env: Env;
  params: {
    path?: string | string[];
  };
}

const seedRecord = clapsSeed as Record<string, number>;

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function parseParams(
  rawPath: string | string[] | undefined
): { lang: string; slug: string } | null {
  const parts = Array.isArray(rawPath)
    ? rawPath
    : typeof rawPath === 'string'
      ? rawPath.split('/').filter(Boolean)
      : [];
  if (parts.length !== 2) return null;
  const [lang, slug] = parts;
  if (!lang || !slug || !validateClapPath(lang, slug)) return null;
  return { lang, slug };
}

function getSeedClaps(lang: string, slug: string): number {
  const key = `${lang}/${slug}`;
  return typeof seedRecord[key] === 'number' ? seedRecord[key] : 0;
}

function getDailySalt(lang: string, slug: string, configuredSalt?: string): string {
  const day = new Date().toISOString().slice(0, 10);
  return `${configuredSalt ?? 'pietrobondioli-claps'}:${day}:${lang}/${slug}`;
}

export async function onRequestGet(context: EventContext): Promise<Response> {
  const parsed = parseParams(context.params.path);
  if (!parsed) {
    return json({ error: 'Expected /api/claps/{lang}/{slug}' }, 400);
  }

  const { lang, slug } = parsed;
  const fallbackClaps = getSeedClaps(lang, slug);

  if (!context.env.CLAPS_KV) {
    return json({ claps: fallbackClaps, userClaps: 0 });
  }

  const totalRaw = await context.env.CLAPS_KV.get(getClapStorageKey(lang, slug));
  const total =
    totalRaw !== null ? Math.max(fallbackClaps, parseInt(totalRaw, 10) || 0) : fallbackClaps;

  const clientIp = context.request.headers.get('CF-Connecting-IP') ?? 'unknown';
  const ipHash = await hashClientIp(clientIp, getDailySalt(lang, slug, context.env.CLAPS_SALT));
  const userRaw = await context.env.CLAPS_KV.get(getUserClapStorageKey(lang, slug, ipHash));
  const userClaps = userRaw !== null ? Math.max(0, parseInt(userRaw, 10) || 0) : 0;

  return json({ claps: total, userClaps });
}

export async function onRequestPost(context: EventContext): Promise<Response> {
  const parsed = parseParams(context.params.path);
  if (!parsed) {
    return json({ error: 'Expected /api/claps/{lang}/{slug}' }, 400);
  }

  let body: unknown;
  try {
    body = await context.request.json();
  } catch {
    return json({ error: 'Invalid JSON body' }, 400);
  }

  const rawCount = (body as { count?: unknown } | null)?.count;
  const validation = validateClapIncrement(rawCount);
  if (!validation.ok || validation.count === undefined) {
    return json({ error: validation.error }, 400);
  }

  const { lang, slug } = parsed;
  const fallbackClaps = getSeedClaps(lang, slug);

  if (!context.env.CLAPS_KV) {
    const update = computeClapUpdate(fallbackClaps, 0, validation.count);
    return json({ claps: update.nextTotal, userClaps: update.nextUserClaps });
  }

  const totalKey = getClapStorageKey(lang, slug);
  const clientIp = context.request.headers.get('CF-Connecting-IP') ?? 'unknown';
  const ipHash = await hashClientIp(clientIp, getDailySalt(lang, slug, context.env.CLAPS_SALT));
  const userKey = getUserClapStorageKey(lang, slug, ipHash);

  const [totalRaw, userRaw] = await Promise.all([
    context.env.CLAPS_KV.get(totalKey),
    context.env.CLAPS_KV.get(userKey),
  ]);

  const currentTotal =
    totalRaw !== null ? Math.max(fallbackClaps, parseInt(totalRaw, 10) || 0) : fallbackClaps;
  const currentUserClaps = userRaw !== null ? Math.max(0, parseInt(userRaw, 10) || 0) : 0;

  if (currentUserClaps >= MAX_CLAPS_PER_USER_PER_ARTICLE) {
    return json(
      {
        error: `Max ${MAX_CLAPS_PER_USER_PER_ARTICLE} claps per article reached`,
        claps: currentTotal,
        userClaps: currentUserClaps,
      },
      429
    );
  }

  const update = computeClapUpdate(currentTotal, currentUserClaps, validation.count);

  await Promise.all([
    context.env.CLAPS_KV.put(totalKey, String(update.nextTotal)),
    // Expire per-IP hash counter after 30 days to keep KV clean
    context.env.CLAPS_KV.put(userKey, String(update.nextUserClaps), {
      expirationTtl: 60 * 60 * 24 * 30,
    }),
  ]);

  return json({ claps: update.nextTotal, userClaps: update.nextUserClaps });
}
