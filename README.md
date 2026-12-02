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

1. Save the photo in `public/designs/`, named by its code, for example `public/designs/SF-FR-005.jpg`.
   Portrait photos (3:4) look best. Keep each under about 300 KB.
2. Add a line to `src/content/designs.yaml`:

   ```yaml
   - { id: SF-FR-005, collection: fransawe, name: Gold and green floral, image: /designs/SF-FR-005.jpg, colors: ['#1F7A5C', '#5FB08F', '#E9A93A'], pattern: floral, isNew: true }
   ```

3. Commit and push. The host rebuilds the site automatically.

The current entries in `designs.yaml` are **samples** (`sample: true`) so the site can be previewed before real photos arrive. Delete or replace them once real photos are in.

Design codes follow `SF-<range>-<number>`: FR Fransawe, HR Hareer, MK Makhmal, AR Aroos, GG Gorgorad, GB Garbasaar, EM Handwork and embroidery.

## Search engines

- Every page has a title, description, canonical URL and social preview image (`public/og.png`).
- Business details are published as `ClothingStore` structured data on every page, plus `FAQPage` on the FAQ and breadcrumbs on collection pages.
- `sitemap-index.xml` is generated on build. `robots.txt` points to it.
- When the domain is connected, update `site` in `astro.config.mjs`, `url` in `src/data/site.ts`, and the sitemap line in `public/robots.txt`.

See [`docs/local-seo.md`](docs/local-seo.md) for setting up Google Business Profile and fixing other listings.
