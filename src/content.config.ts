import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One file per collection in src/content/collections/, each with its list of designs (`items`).
// The owner edits them from the admin page at /admin (Sveltia CMS, configured in public/admin/config.yml):
// open a collection, then add, remove or reorder its designs.
// Photos live in src/assets/designs/ and are resized to WebP at build time.

const pattern = z.enum(['floral', 'paisley', 'geometric', 'border', 'plain']);

const shopCollections = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/collections' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      order: z.number().nullish().transform((v) => v ?? 99),
      summary: z.string().nullish().transform((v) => v ?? ''),
      description: z.string().nullish().transform((v) => v ?? ''),
      fabric: z.string().nullish().transform((v) => v ?? ''),
      priceFrom: z.number().nullish(),
      cover: image().nullish(),
      // Placeholder colours and pattern, drawn when a collection has no photos yet.
      palette: z.array(z.string()).length(3).catch(['#8E1452', '#C2266E', '#E8C27A']),
      pattern: pattern.catch('floral'),
      items: z
        .array(
          z.object({
            image: image(),
            name: z.string(),
            isNew: z.boolean().default(false),
            featured: z.boolean().default(false),
            hero: z.boolean().default(false),
            // Older designs have a hand-typed code like SF-FR-004. Designs added from the admin page
            // get a random `ref` instead, and their code is made from it, for example SF-FR-7C2E.
            code: z.string().nullish(),
            ref: z.string().nullish(),
          }),
        )
        .nullish()
        .transform((v) => v ?? []),
    }),
});

export const collections = { categories: shopCollections };
