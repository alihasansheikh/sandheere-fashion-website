import { getCollection, type CollectionEntry } from 'astro:content';

// Two-letter range used in design codes like SF-FR-004.
const codePrefix: Record<string, string> = {
  fransawe: 'FR', hareer: 'HR', makhmal: 'MK', embroidery: 'MH', aroos: 'AR',
  gorgorad: 'GG', garbasaar: 'GB', baa: 'BA', malhees: 'ML',
};

type Category = CollectionEntry<'categories'>;
type Item = Category['data']['items'][number];

export interface Design {
  code: string;
  name: string;
  image: Item['image'];
  isNew: boolean;
  featured: boolean;
  hero: boolean;
  collection: string;
  collectionName: string;
}

const codeFor = (collection: string, item: Item) =>
  item.code ||
  `SF-${codePrefix[collection] ?? collection.slice(0, 2).toUpperCase()}-${(item.ref || item.name.replace(/[^a-z0-9]/gi, '')).slice(0, 4).toUpperCase()}`;

/** Every design in one collection, in the order the owner set on the admin page. */
export const designsOf = (c: Category): Design[] =>
  c.data.items.map((item) => ({
    code: codeFor(c.id, item),
    name: item.name,
    image: item.image,
    isNew: item.isNew,
    featured: item.featured,
    hero: item.hero,
    collection: c.id,
    collectionName: c.data.name,
  }));

/** Every design on the site, once each (the same photo can sit in two collections), in collection order. */
export async function getDesigns(): Promise<Design[]> {
  const cats = (await getCollection('categories')).sort((a, b) => a.data.order - b.data.order);
  const seen = new Set<string>();
  return cats.flatMap(designsOf).filter((d) => {
    const key = d.image.src;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
