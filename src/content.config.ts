import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const articleSchema = z.object({
  lang: z.enum(['en', 'pt', 'es']),
  translationKey: z.string().min(1),
  containerName: z.string().min(1),
  slug: z.string().min(1),
  category: z.string().min(1),
  title: z.string().min(1),
  publishedAt: z.string().refine((v) => !Number.isNaN(Date.parse(v)), {
    message: 'publishedAt must be a valid ISO date string',
  }),
  lastModified: z.string().refine((v) => !Number.isNaN(Date.parse(v)), {
    message: 'lastModified must be a valid ISO date string',
  }),
  authorName: z.string().min(1),
  excerpt: z.string().min(1),
  imageUrl: z.string().startsWith('/assets/articles/'),
  imageAlt: z.string(),
  legacyClaps: z.number().int().min(0).default(0),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: articleSchema,
});

export const collections = { articles };
