# Launce Dayao — portfolio

An independent Astro portfolio with a React Three Fiber experience. The old clone
and source references remain outside this application.

## Local development

Use Node.js 22.23.4+ (required by the locked Astro version; checked with Node 26.13.0).

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro. Commands:

- `npm run check` — Astro and TypeScript diagnostics.
- `npm run build` — generate the static site in `dist/`.
- `npm test` — verify generated routes, content boundaries, and internal links;
  run after building.
- `npm run preview` — serve the production build locally.
- `npm run test:browser` — browser checks using Chrome/Edge DevTools on port 9241
  and the local preview on port 4321; see `tests/browser.mjs`.

Set `ASTRO_TELEMETRY_DISABLED=1` to opt out of Astro CLI telemetry.

## Content and assets

Edit `src/data/projects.ts` to add projects or media. All entries use
`src/pages/work/[slug].astro`; there are no copied per-project implementations.
Supplied storefront screenshots use responsive, optimized images. Project cards
show consistent 16:10 homepage previews; cases show selected screenshots at their
authored proportions. App projects without captures retain clearly labeled
typographic studies. Source manifests record image provenance and privacy masks.

`public/resume.pdf` is a copy of the supplied resume, not a rewritten document.
Replace it when the source resume is updated. No tracking, form service, or
remote asset service is configured.

The resume integrity test uses the original's recorded SHA-256, so a checkout
does not require the private sibling `references/` directory. Media preparation
scripts are optional authoring tools that need the original supplied captures;
the optimized assets required to build the portfolio are included here.

Git excludes dependencies, build output, local review artifacts, environment
files and Astro's generated cache. Only this application belongs in its repository;
the old clone and private source references stay outside it.

`public/working-form.jpg` is an export of this project's procedural 3D sculpture.
With preview and the review browser running, `node scripts/capture-poster.mjs`
explicitly regenerates it. This is an authoring step, separate from tests.

Read PROJECT_STATUS.md for verified progress and remaining limitations.
