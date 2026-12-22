import { describe, expect, it, vi } from 'vitest';
import { onRequestGet, onRequestPost } from '../functions/api/claps/[[path]]';
import {
  computeClapUpdate,
  hashClientIp,
  MAX_CLAPS_PER_USER_PER_ARTICLE,
  validateClapIncrement,
  validateClapPath,
} from '../src/lib/claps';

function createMockKV() {
  const store = new Map<string, string>();
  return {
    store,
    async get(key: string) {
      return store.get(key) ?? null;
    },
    async put(key: string, value: string) {
      store.set(key, value);
    },
  };
}

describe('claps validation and rate-limiting helpers', () => {
  it('validates language and slug paths strictly', () => {
    expect(validateClapPath('en', 'cors-illustrated-guide')).toBe(true);
    expect(validateClapPath('pt', 'como-usar-debounce-em-pesquisas-no-react')).toBe(true);
    expect(validateClapPath('fr', 'cors-illustrated-guide')).toBe(false);
    expect(validateClapPath('en', '../etc/passwd')).toBe(false);
    expect(validateClapPath('en', 'UPPERCASE')).toBe(false);
  });

  it('validates request increment bounds (1..10 integers)', () => {
    expect(validateClapIncrement(1)).toEqual({ ok: true, count: 1 });
    expect(validateClapIncrement(10)).toEqual({ ok: true, count: 10 });
    expect(validateClapIncrement(0).ok).toBe(false);
    expect(validateClapIncrement(11).ok).toBe(false);
    expect(validateClapIncrement(2.5).ok).toBe(false);
    expect(validateClapIncrement('3').ok).toBe(false);
  });

  it('caps per-user claps at MAX_CLAPS_PER_USER_PER_ARTICLE (50)', () => {
    expect(computeClapUpdate(10, 0, 5)).toEqual({
      nextTotal: 15,
      nextUserClaps: 5,
      applied: 5,
    });
    expect(computeClapUpdate(100, 46, 10)).toEqual({
      nextTotal: 104,
      nextUserClaps: 50,
      applied: 4,
    });
    expect(computeClapUpdate(100, MAX_CLAPS_PER_USER_PER_ARTICLE, 5)).toEqual({
      nextTotal: 100,
      nextUserClaps: 50,
      applied: 0,
    });
  });

  it('hashes client IPs deterministically with salt without leaking raw IP', async () => {
    const h1 = await hashClientIp('203.0.113.10', 'salt-a');
    const h2 = await hashClientIp('203.0.113.10', 'salt-a');
    const h3 = await hashClientIp('203.0.113.10', 'salt-b');
    expect(h1).toBe(h2);
    expect(h1).not.toBe(h3);
    expect(h1).toHaveLength(64);
    expect(h1).not.toContain('203.0.113.10');
  });
});

describe('Cloudflare Pages Function /api/claps/[[path]]', () => {
  it('returns seeded legacy claps on GET and enforces per-IP 50 cap on POST', async () => {
    const kv = createMockKV();
    const path = ['en', 'how-to-keep-zustand-sync-with-storage'];

    const getRes = await onRequestGet({
      request: new Request(
        'https://pietrobondioli.com.br/api/claps/en/how-to-keep-zustand-sync-with-storage',
        {
          headers: { 'CF-Connecting-IP': '198.51.100.42' },
        }
      ),
      env: { CLAPS_KV: kv, CLAPS_SALT: 'test-salt' },
      params: { path },
    });
    expect(getRes.status).toBe(200);
    // Seeded value from legacy DB is 3
    expect(await getRes.json()).toEqual({ claps: 3, userClaps: 0 });

    // Send 5 requests of 10 claps each -> hits cap of 50
    for (let i = 0; i < 5; i += 1) {
      const postRes = await onRequestPost({
        request: new Request(
          'https://pietrobondioli.com.br/api/claps/en/how-to-keep-zustand-sync-with-storage',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'CF-Connecting-IP': '198.51.100.42',
            },
            body: JSON.stringify({ count: 10 }),
          }
        ),
        env: { CLAPS_KV: kv, CLAPS_SALT: 'test-salt' },
        params: { path },
      });
      expect(postRes.status).toBe(200);
    }

    // Never stores raw IP in KV keys
    for (const key of kv.store.keys()) {
      expect(key).not.toContain('198.51.100.42');
    }

    // 6th request returns 429
    const cappedRes = await onRequestPost({
      request: new Request(
        'https://pietrobondioli.com.br/api/claps/en/how-to-keep-zustand-sync-with-storage',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'CF-Connecting-IP': '198.51.100.42',
          },
          body: JSON.stringify({ count: 1 }),
        }
      ),
      env: { CLAPS_KV: kv, CLAPS_SALT: 'test-salt' },
      params: { path },
    });
    expect(cappedRes.status).toBe(429);
    expect(await cappedRes.json()).toMatchObject({ claps: 53, userClaps: 50 });
  });

  it('keeps an IP capped at 429 across UTC midnight for the full KV TTL', async () => {
    vi.useFakeTimers();
    try {
      vi.setSystemTime(new Date('2026-12-21T23:59:00Z'));
      const kv = createMockKV();
      const path = ['en', 'cors-illustrated-guide'];
      const url = 'https://pietrobondioli.com.br/api/claps/en/cors-illustrated-guide';

      for (let i = 0; i < 5; i += 1) {
        const res = await onRequestPost({
          request: new Request(url, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'CF-Connecting-IP': '198.51.100.99',
            },
            body: JSON.stringify({ count: 10 }),
          }),
          env: { CLAPS_KV: kv, CLAPS_SALT: 'test-salt' },
          params: { path },
        });
        expect(res.status).toBe(200);
      }

      // Advance past UTC midnight into the next day
      vi.setSystemTime(new Date('2026-12-22T00:05:00Z'));

      const nextDayRes = await onRequestPost({
        request: new Request(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'CF-Connecting-IP': '198.51.100.99',
          },
          body: JSON.stringify({ count: 1 }),
        }),
        env: { CLAPS_KV: kv, CLAPS_SALT: 'test-salt' },
        params: { path },
      });
      expect(nextDayRes.status).toBe(429);
      expect(await nextDayRes.json()).toMatchObject({ claps: 50, userClaps: 50 });
    } finally {
      vi.useRealTimers();
    }
  });

  it('rejects invalid clap counts and paths with 400', async () => {
    const badPath = await onRequestGet({
      request: new Request('https://pietrobondioli.com.br/api/claps/only-one'),
      env: {},
      params: { path: ['only-one'] },
    });
    expect(badPath.status).toBe(400);

    const badCount = await onRequestPost({
      request: new Request('https://pietrobondioli.com.br/api/claps/en/cors-illustrated-guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ count: 99 }),
      }),
      env: {},
      params: { path: ['en', 'cors-illustrated-guide'] },
    });
    expect(badCount.status).toBe(400);
  });
});
