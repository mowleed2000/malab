# Malab Somali Restaurant

Static website for Malab Somali Restaurant, 157 Uxbridge Road, West Ealing, London W13 9AU.

Built with [Astro](https://astro.build/) as a static site: no server, no database. Menu copy and prices live in `src/data/menu.ts`. Restaurant facts live in `src/data/restaurant.ts`. Where each fact came from, and what could not be verified, is in `SOURCES.md`.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:4321

Production build:

```bash
npm run build
npm run preview
```

The build writes `dist/`. Any static host can serve that folder.

## Deploy

Set `SITE_URL` to the real origin before building so the canonical URL, Open Graph tags, JSON-LD and sitemap use it. Without `SITE_URL`, those absolute URLs are omitted rather than pointed at a placeholder domain.

```bash
SITE_URL=https://example.com npm run build
```

**Netlify.** `netlify.toml` is included. Set `SITE_URL` in the site environment, then publish `dist`.

**Cloudflare Pages.** Build command `npm run build`, output directory `dist`, environment variable `SITE_URL`.

**Any other static host** (S3, GitHub Pages, nginx). Upload `dist/` after the same build.

Node 22 is what this project was built with.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` builds with `GITHUB_PAGES=true`, which sets the site to `https://mowleed2000.github.io` and the base path to `/malab`. The live site is `https://mowleed2000.github.io/malab/`. Push to `main` on `mowleed2000/malab`, with Pages set to deploy from GitHub Actions.

Local development stays at `/`:

```bash
npm run dev
```

## Photographs

The files in `src/assets/photos/` are photographs of the restaurant, graded for the site. Origins are listed in `SOURCES.md`. Replace a file and rebuild to swap one.

## Update the menu

Edit `src/data/menu.ts`. Prices are numbers (`19` prints as £19, `5.99` as £5.99). Set `popular: true` only when the delivery listing marks the dish popular. The page says the menu was read from Deliveroo on 15 December 2026 — change `menuAsOf` in `src/data/restaurant.ts` when you refresh it.

## What the pages do

- `/` — hero, story, signature dishes, a short menu, ratings, gallery, hours, map, order links
- `/menu` — the full menu, with search and category filters
- Phone buttons call `020 8922 3277`. There is no booking form, because no public reservation page or email address was found.
