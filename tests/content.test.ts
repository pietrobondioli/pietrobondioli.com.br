import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { z } from 'astro/zod';
import { describe, expect, it } from 'vitest';
import { buildTranslationMap, estimateReadingTime, getArticleUrl } from '../src/lib/articles';
import type { Locale } from '../src/lib/i18n';

const articleSchema = z.object({
  lang: z.enum(['en', 'pt', 'es']),
  translationKey: z.string().min(1),
  containerName: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
  category: z.string().min(1),
  title: z.string().min(1),
  publishedAt: z.string().refine((v) => !Number.isNaN(Date.parse(v))),
  lastModified: z.string().refine((v) => !Number.isNaN(Date.parse(v))),
  authorName: z.string().min(1),
  excerpt: z.string().min(1),
  imageUrl: z.string().startsWith('/assets/articles/'),
  imageAlt: z.string(),
  legacyClaps: z.number().int().min(0),
});

interface ParsedArticle {
  data: z.infer<typeof articleSchema>;
  body: string;
}

function parseFrontmatter(content: string): { rawData: Record<string, unknown>; body: string } {
  const match = content.match(/^---\n([\s\S]*?)\n---\n\n?([\s\S]*)$/);
  if (!match) {
    throw new Error('Missing YAML frontmatter');
  }
  const fm = match[1];
  const body = match[2];
  if (fm === undefined || body === undefined) {
    throw new Error('Malformed YAML frontmatter');
  }
  const rawData: Record<string, unknown> = {};
  for (const line of fm.split('\n')) {
    if (!line.trim()) continue;
    const colonIdx = line.indexOf(':');
    const key = line.slice(0, colonIdx).trim();
    const rawVal = line.slice(colonIdx + 1).trim();
    rawData[key] = JSON.parse(rawVal);
  }
  return { rawData, body };
}

function loadAllArticles(): ParsedArticle[] {
  const root = resolve(process.cwd(), 'src/content/articles');
  const langs: Locale[] = ['en', 'pt', 'es'];
  const loaded: ParsedArticle[] = [];

  for (const lang of langs) {
    const dir = resolve(root, lang);
    for (const file of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
      const content = readFileSync(resolve(dir, file), 'utf8');
      const { rawData, body } = parseFrontmatter(content);
      const parsed = articleSchema.parse(rawData);
      expect(parsed.lang).toBe(lang);
      expect(`${parsed.slug}.md`).toBe(file);
      loaded.push({ data: parsed, body });
    }
  }
  return loaded;
}

describe('exported articles collection', () => {
  const articles = loadAllArticles();
  const seed = JSON.parse(
    readFileSync(resolve(process.cwd(), 'data/claps-seed.json'), 'utf8')
  ) as Record<string, number>;

  it('contains all 56 published articles across en (19), pt (19), and es (18)', () => {
    expect(articles).toHaveLength(56);
    expect(articles.filter((a) => a.data.lang === 'en')).toHaveLength(19);
    expect(articles.filter((a) => a.data.lang === 'pt')).toHaveLength(19);
    expect(articles.filter((a) => a.data.lang === 'es')).toHaveLength(18);
  });

  it('has unique (lang, slug) pairs and valid existing cover images', () => {
    const seen = new Set<string>();
    const publicDir = resolve(process.cwd(), 'public');

    for (const article of articles) {
      const key = `${article.data.lang}/${article.data.slug}`;
      expect(seen.has(key)).toBe(false);
      seen.add(key);

      const imagePath = resolve(publicDir, article.data.imageUrl.replace(/^\//, ''));
      expect(existsSync(imagePath), `Missing image: ${article.data.imageUrl}`).toBe(true);
      expect(seed[key]).toBe(article.data.legacyClaps);
    }

    const totalClaps = Object.values(seed).reduce((acc, n) => acc + n, 0);
    expect(totalClaps).toBe(12);
  });

  it('links translations accurately via translationKey across 19 containers', () => {
    const map = buildTranslationMap(articles);
    expect(map.size).toBe(19);

    let fullTriplets = 0;
    let partialGroups = 0;

    for (const group of map.values()) {
      const keys = Object.keys(group);
      if (keys.length === 3) {
        fullTriplets += 1;
      } else {
        partialGroups += 1;
        expect(keys.sort()).toEqual(['en', 'pt']);
      }
    }

    expect(fullTriplets).toBe(18);
    expect(partialGroups).toBe(1);

    const corsEn = articles.find((a) => a.data.slug === 'cors-illustrated-guide');
    expect(corsEn).toBeDefined();
    if (!corsEn) return;
    const corsGroup = map.get(corsEn.data.translationKey);
    expect(corsGroup?.en?.slug).toBe('cors-illustrated-guide');
    expect(corsGroup?.pt?.slug).toBeTruthy();
    expect(corsGroup?.es).toBeUndefined();
    const enSlug = corsGroup?.en?.slug ?? '';
    expect(getArticleUrl('en', enSlug)).toBe('/en/articles/cors-illustrated-guide');
  });

  it('estimates positive reading time', () => {
    expect(estimateReadingTime('short note')).toBe(1);
    const longText = Array(600).fill('distributed').join(' ');
    expect(estimateReadingTime(longText)).toBe(3);
  });
});
