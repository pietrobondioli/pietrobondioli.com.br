import type { Locale } from './i18n';

export interface ArticleMeta {
  lang: Locale;
  translationKey: string;
  slug: string;
  category: string;
  title: string;
  publishedAt: string;
  lastModified: string;
  authorName: string;
  excerpt: string;
  imageUrl: string;
  imageAlt: string;
  legacyClaps: number;
}

export function estimateReadingTime(markdownBody: string): number {
  const withoutCode = markdownBody.replace(/```[\s\S]*?```/g, ' ');
  const plain = withoutCode
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#*_`>[\]()!-]/g, ' ')
    .trim();
  const words = plain ? plain.split(/\s+/).length : 0;
  return Math.max(1, Math.round(words / 200));
}

export function sortArticlesDesc<T extends { data: { publishedAt: string; slug: string } }>(
  items: T[]
): T[] {
  return [...items].sort((a, b) => {
    const diff = Date.parse(b.data.publishedAt) - Date.parse(a.data.publishedAt);
    if (diff !== 0) return diff;
    return a.data.slug.localeCompare(b.data.slug);
  });
}

export function buildTranslationMap<
  T extends { data: { translationKey: string; lang: Locale; slug: string; title: string } },
>(allArticles: T[]): Map<string, Partial<Record<Locale, { slug: string; title: string }>>> {
  const map = new Map<string, Partial<Record<Locale, { slug: string; title: string }>>>();
  for (const item of allArticles) {
    const { translationKey, lang, slug, title } = item.data;
    const entry = map.get(translationKey) ?? {};
    entry[lang] = { slug, title };
    map.set(translationKey, entry);
  }
  return map;
}

export function getArticleUrl(lang: Locale, slug: string): string {
  return `/${lang}/articles/${slug}`;
}

export function getCategories(items: Array<{ data: { category: string } }>): string[] {
  return Array.from(new Set(items.map((item) => item.data.category))).sort((a, b) =>
    a.localeCompare(b)
  );
}
