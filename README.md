# Learning project: migrating a static site to Astro

**Learning project, not client work.** A fictional bike-workshop site (5 pages, HTML + jQuery + Bootstrap 3, heavy images) is migrated to Astro with the same look, and the result is measured with Lighthouse.

- `legacy/` — the "before" site (plain HTML)
- `astro/` — the "after" site (Astro 7, TypeScript, `astro:assets`)
- `results/` — raw Lighthouse numbers (median of 3 runs per page, mobile + desktop)
- `scripts/measure.mjs` — measurement script
- `docs/` — GitHub Pages: report (`index.html`), `before/`, `after/`

## Run
```
cd astro
npm install
npm run dev      # or: npm run build
```
Measure: serve both sites locally, then `node scripts/measure.mjs http://localhost:PORT out.json` (needs `lighthouse` and `chrome-launcher`).

Limits: lab data on a fictional site served without compression/CDN; the demo images were deliberately heavy; no CMS, backend or URL redirects. See the report for details.
