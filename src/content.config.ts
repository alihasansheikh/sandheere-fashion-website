import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const pattern = z.enum(['floral', 'paisley', 'geometric', 'border', 'plain']);
const collectionId = z.enum(['fransawe', 'hareer', 'makhmal', 'aroos', 'baa', 'malhees', 'gorgorad', 'garbasaar', 'embroidery']);

const shopCollections = defineCollection({
  loader: file('src/content/collections.yaml'),
  schema: z.object({
    name: z.string(),
    order: z.number(),
    summary: z.string(),
    description: z.string(),
    fabric: z.string(),
    priceFrom: z.number(),
    cover: z.string().optional(),
    palette: z.array(z.string()).length(3),
    pattern,
  }),
});

const designs = defineCollection({
  loader: file('src/content/designs.yaml'),
  schema: z.object({
    collection: collectionId,
    alsoIn: z.array(collectionId).default([]),
    name: z.string(),
    image: z.string().optional(),
    // Used to draw a fabric-style placeholder when there is no photo.
    colors: z.array(z.string()).length(3).default(['#8E1452', '#C2266E', '#E8C27A']),
    pattern: pattern.default('floral'),
    isNew: z.boolean().default(false),
    featured: z.boolean().default(false),
    sample: z.boolean().default(false),
  }),
});

export const collections = { categories: shopCollections, designs };
