import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string().max(70),
    description: z.string().max(160),
    locale: z.enum(['ms', 'en']),
    category: z.enum(['cost', 'dapur', 'bilik-air', 'loan', 'hidden-costs']),
    pillar: z.boolean().default(false),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    faqs: z
      .array(z.object({ q: z.string(), a: z.string() }))
      .default([]),
    includeBenchmark: z.boolean().default(true),
    translationOf: z.string().optional(),
    draft: z.boolean().default(false),
    // Unsplash photo ID (e.g. 'photo-1556909114-...') OR full image URL
    heroUrl: z.string().optional(),
    heroAlt: z.string().optional(),
    heroCredit: z.string().optional(),
  }),
});

export const collections = { articles };
