import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One file per collection in src/content/collections/ and one per design in src/content/designs/.
// The owner edits both from the admin page at /admin (Sveltia CMS, configured in public/admin/config.yml).
// Photos live in src/assets/designs/ and are resized to WebP at build time.

const pattern = z.enum(['floral', 'paisley', 'geometric', 'border', 'plain']);

const shopCollections = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/collections' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      order: z.number(),
      summary: z.string(),
      description: z.string(),
      fabric: z.string(),
      priceFrom: z.number(),
      cover: image().optional(),
      // Placeholder colours and pattern, drawn when a collection has no cover photo yet.
      palette: z.array(z.string()).length(3).default(['#8E1452', '#C2266E', '#E8C27A']),
      pattern: pattern.default('floral'),
    }),
});

const designs = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/designs' }),
  schema: ({ image }) =>
    z.object({
      code: z.string(),
      name: z.string(),
      collection: z.string(),
      alsoIn: z.array(z.string()).nullish().transform((v) => v ?? []),
      image: image(),
      featured: z.boolean().default(false),
      hero: z.boolean().default(false),
      isNew: z.boolean().default(false),
    }),
});

export const collections = { categories: shopCollections, designs };
