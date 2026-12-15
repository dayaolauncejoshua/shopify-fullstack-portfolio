# Launce Dayao — portfolio

An independent Astro portfolio with a React Three Fiber experience. The old clone
and source references remain outside this application.

## Portfolio stack

- Astro supplies static pages, routing and optimized images.
- React and TypeScript power the interactive experience.
- Three.js, React Three Fiber and Drei render the 3D stack field.
- GSAP coordinates scroll and interaction motion.
- Custom CSS supplies the visual system; Vite is used through Astro's build.

The shared footer identifies the main portfolio technologies. This differs from
the broader professional skills shown in the homepage field and About toolkit.

## Hosting

The build generates a static `dist/` directory; it needs no Node server or
database in production. Cloudflare Workers Static Assets is the recommended
free hosting option for this project. Static-file requests are free/unlimited
under Cloudflare's current pricing, and a workers.dev address is available.
The repository is prepared for automatic GitHub deployments with Workers Builds.
The first deployment is at:
https://portfolio.launce-dayao.workers.dev
GitHub integration is connected for `main`; Cloudflare's Workers Builds check
reports deployment results on the corresponding GitHub commit.

`wrangler.jsonc` serves `dist/` as static assets, enforces trailing slashes and
returns the custom 404 page for missing routes. No SSR adapter or paid backend
is needed. `.node-version` selects Node 24.22.1; Wrangler is pinned in the lockfile.

### Connect GitHub to Cloudflare

1. In Cloudflare, open **Workers & Pages** and connect GitHub. If a Worker was
   already deployed from the CLI, open it, then **Settings > Builds > Connect**.
2. Authorize Cloudflare for **only** `dayaolauncejoshua/shopify-fullstack-portfolio`.
3. Use Worker name `portfolio`, matching `wrangler.jsonc`.
4. Set production branch `main`, root directory `/`, build command
   `npm run build:cloudflare` and deploy command `npm run deploy`.
5. Enable automatic production deployments. Non-production previews are optional.

The build command runs type checks, the static build and tests before deployment.
Dependencies install from the lockfile. A push to `main` then triggers a new
build and deployment. The checked-in Wrangler config avoids automatic framework
configuration pull requests. This connects GitHub to Cloudflare, not to ChatGPT.
Git provider authorization must be completed in your own browser; committing
configuration alone does not enable automatic deployments.

### Local validation and manual deployment

```sh
npm run build:cloudflare
npx wrangler deploy --dry-run
npm run preview:cloudflare
```

After signing into Cloudflare, `npm run deploy` publishes the existing `dist/`
build. It does not rebuild; run the build command first. Never commit Cloudflare
tokens, `.dev.vars` or `.wrangler` state. The existing ignore rules exclude them.

GitHub Pages is another free option with the public repository, but the current
root-relative routes/assets need a suitable domain or path configuration first.
Free plans and service terms can change; permanent free hosting is not guaranteed.
Sources reviewed on 2026-12-15:

- https://developers.cloudflare.com/workers/platform/pricing/
- https://developers.cloudflare.com/workers/static-assets/get-started/
- https://developers.cloudflare.com/workers/ci-cd/builds/
- https://developers.cloudflare.com/workers/ci-cd/builds/configuration/
- https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits

## Local development

Use Node.js 22.23.4+ (required by the locked Astro version; checked with Node 26.13.0).

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro. Commands:

- `npm run check` — Astro and TypeScript diagnostics.
- `npm run build` — generate the static site in `dist/`.
- `npm run build:cloudflare` — type-check, build and test before deployment.
- `npm run preview:cloudflare` — check routing and assets with Cloudflare's local runtime.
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
