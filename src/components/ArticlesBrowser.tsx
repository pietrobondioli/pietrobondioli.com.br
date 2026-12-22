import { ArrowUpRight, Search, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useMemo, useState } from 'react';

export interface ArticleCardItem {
  slug: string;
  url: string;
  title: string;
  excerpt: string;
  category: string;
  categoryLabel: string;
  publishedAt: string;
  formattedDate: string;
  readingTimeLabel: string;
  imageUrl: string;
  imageAlt: string;
  legacyClaps: number;
}

interface Props {
  articles: ArticleCardItem[];
  categories: Array<{ value: string; label: string }>;
  allLabel: string;
  searchPlaceholder: string;
  emptyText: string;
}

export default function ArticlesBrowser({
  articles,
  categories,
  allLabel,
  searchPlaceholder,
  emptyText,
}: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>('__all__');
  const [query, setQuery] = useState<string>('');
  const shouldReduceMotion = useReducedMotion();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((item) => {
      if (selectedCategory !== '__all__' && item.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [articles, selectedCategory, query]);

  return (
    <div className="flex flex-col gap-8">
      {/* Filter bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <fieldset
          className="flex flex-wrap items-center gap-1.5 border-0 p-0 m-0"
          aria-label="Filter by category"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory('__all__')}
            aria-pressed={selectedCategory === '__all__'}
            className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
              selectedCategory === '__all__'
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-medium'
                : 'border-[var(--border)] text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
            }`}
          >
            {allLabel}
            <span className="ml-1.5 tabular-nums opacity-75">{articles.length}</span>
          </button>

          {categories.map((cat) => {
            const count = articles.filter((a) => a.category === cat.value).length;
            const active = selectedCategory === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => setSelectedCategory(cat.value)}
                aria-pressed={active}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-medium'
                    : 'border-[var(--border)] text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                }`}
              >
                {cat.label}
                <span className="ml-1.5 tabular-nums opacity-75">{count}</span>
              </button>
            );
          })}
        </fieldset>

        <label className="relative block w-full sm:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] py-2 pl-9 pr-8 text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </label>
      </div>

      {/* Results list */}
      {filtered.length === 0 ? (
        <div className="rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)] px-6 py-12 text-center">
          <p className="text-sm text-[var(--muted)]">{emptyText}</p>
        </div>
      ) : (
        <ul className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {filtered.map((item, idx) => (
            <motion.li
              key={item.slug}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.25,
                      delay: Math.min(idx * 0.025, 0.2),
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
            >
              <a
                href={item.url}
                className="group flex flex-col gap-4 py-6 transition-transform duration-200 hover:translate-x-1 sm:flex-row sm:items-center sm:gap-6"
              >
                <div className="aspect-[16/10] w-full shrink-0 overflow-hidden rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] sm:w-40">
                  <img
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[var(--muted)] tabular-nums">
                    <span className="text-[var(--accent)] font-medium">{item.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={item.publishedAt}>{item.formattedDate}</time>
                    <span aria-hidden="true">·</span>
                    <span>{item.readingTimeLabel}</span>
                  </div>

                  <h2
                    style={{ viewTransitionName: `article-title-${item.slug}` }}
                    className="font-heading text-lg font-bold tracking-tight text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]"
                  >
                    {item.title}
                  </h2>

                  <p className="line-clamp-2 max-w-[68ch] text-sm leading-relaxed text-[var(--muted)]">
                    {item.excerpt}
                  </p>
                </div>

                <ArrowUpRight
                  className="hidden h-5 w-5 shrink-0 text-[var(--muted)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)] sm:block"
                  aria-hidden="true"
                />
              </a>
            </motion.li>
          ))}
        </ul>
      )}
    </div>
  );
}
