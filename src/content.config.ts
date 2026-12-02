import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const pattern = z.enum(['floral', 'paisley', 'geometric', 'border', 'plain']);

const shopCollections = defineCollection({
  loader: file('src/content/collections.yaml'),
  schema: z.object({
    name: z.string(),
    order: z.number(),
    summary: z.string(),
    description: z.string(),
    fabric: z.string(),
    priceFrom: z.number(),
    palette: z.array(z.string()).length(3),
    pattern,
  }),
});

const designs = defineCollection({
  loader: file('src/content/designs.yaml'),
  schema: z.object({
    collection: z.enum(['fransawe', 'hareer', 'makhmal', 'aroos', 'baa', 'malhees', 'gorgorad', 'garbasaar', 'embroidery']),
    name: z.string(),
    image: z.string().optional(),
    colors: z.array(z.string()).length(3),
    pattern,
    isNew: z.boolean().default(false),
    sample: z.boolean().default(false),
  }),
});

export const collections = { categories: shopCollections, designs };
