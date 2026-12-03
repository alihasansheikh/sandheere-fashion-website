# Sandheere Fashion website

Business website for **Sandheere Fashion**, a Somali dirac shop in Souk Somali, Al Ras, Deira, Dubai (since 2003).
It is a showcase site: no cart or online payment. Every "buy" action opens WhatsApp with a pre-written message.

Built with [Astro](https://astro.build) as a static site. Theme: "Habeen Aroos" (plum, gold and magenta, Bodoni Moda + Figtree, henna linework). Colours live in `src/styles/global.css`. No database and no server: it can be hosted free on Vercel, Netlify or Cloudflare Pages.

## Pages

| Page | Path | What it's for |
| --- | --- | --- |
| Home | `/` | First impression, collections, wholesale summary, how to order, visit info |
| Collections | `/collections/` | All product ranges |
| Collection | `/collections/<id>/` | Designs in one range, each with an "Ask about this design" WhatsApp button |
| Wholesale | `/wholesale/` | Terms, ordering steps, countries, and an enquiry form that opens WhatsApp |
| Our story | `/about/` | History since 2003 and what makes the shop different |
| Visit the shop | `/visit/` | Address, hours, metro directions, map |
| FAQ | `/faq/` | Ordering, shipping, payment, sizes, returns, wholesale |

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs the static site to dist/
```

## Everyday edits

| To change | Edit this file |
| --- | --- |
| Phone, WhatsApp, address, hours, map pin, countries | `src/data/site.ts` |
| Collections (names, descriptions, starting prices) | `src/content/collections.yaml` |
| Designs shown on collection pages | `src/content/designs.yaml` |
| FAQ questions and answers | `src/data/faq.ts` |

### Add a new design

1. Save the photo in `public/designs/` twice, named by its code: `SF-FR-005.jpg` about 800px wide and
   `SF-FR-005-sm.jpg` about 440px wide. Tall portrait photos (like the shop's display-stand photos) look best.
2. Add a line to `src/content/designs.yaml`:

   ```yaml
   - { id: SF-FR-005, collection: fransawe, alsoIn: [baa], name: Gold and green floral, image: /designs/SF-FR-005.jpg, isNew: true }
   ```

3. Commit and push. The host rebuilds the site automatically.


Design codes follow `SF-<range>-<number>`: FR Fransawe, HR Hareer, MK Makhmal, MH Makhmal with handwork, AR Aroos, GG Gorgorad, GB Garbasaar.
A design can appear in more than one collection with `alsoIn` (all current photos are full baa, so they also show under Half baa and full baa).

## Search engines

- Every page has a title, description, canonical URL and social preview image (`public/og.png`).
- Business details are published as `ClothingStore` structured data on every page, plus `FAQPage` on the FAQ and breadcrumbs on collection pages.
- `sitemap-index.xml` is generated on build. `robots.txt` points to it.
- When the domain is connected, update `site` in `astro.config.mjs`, `url` in `src/data/site.ts`, and the sitemap line in `public/robots.txt`.

See [`docs/local-seo.md`](docs/local-seo.md) for setting up Google Business Profile and fixing other listings.

## Hosting on Cloudflare

The site deploys as a static Cloudflare Worker (config in `wrangler.jsonc`).

1. In the Cloudflare dashboard go to **Workers & Pages > Create > Import a repository** and pick this repo.
2. Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
3. Every push to `main` then rebuilds and redeploys the site automatically.

To use a custom domain, open the Worker's **Settings > Domains & Routes** and add it.

## Logo

The owner's logo lives in `public/brand/`. `logo-mark.webp`, `logo-word.webp` and `logo-full.webp` are cut from the original with a transparent background, in its original magenta. `logo.png` is the logo Google sees. The favicons in `public/` use the SF monogram.

## Look and animations

The site uses a light theme built from the logo: magenta (`--brand`) on white, with blush pink bands. Colours and type sizes are set once in `src/styles/global.css`. Headings use Kalnia, body text uses Figtree.

Animations come from [React Bits](https://reactbits.dev) (MIT + Commons Clause). The original component sources are in `src/components/reactbits/`, and the small wrappers that set them up for this site are in `src/components/islands/`:

- `HeroStack`: the stack of dirac photos on the home page that swap by themselves (CardSwap). Change which photos appear in `src/components/Hero.astro`.
- `HeroHeadline`: "Somali dirac for the aroos / Eid / every day / your shop" (RotatingText).
- `ThreadWaves`: the fine flowing lines behind the hero (Waves).
- `MagnetButton`: the WhatsApp button that leans toward the pointer (Magnet).

Product rows also rise into place as they scroll into view (`data-reveal`). Every animation is switched off for visitors whose phone or computer is set to reduce motion.
