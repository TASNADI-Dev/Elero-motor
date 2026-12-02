# Elero motor

The Hungarian website of elero: motors, controls, references and videos in one place. Content is managed in Sanity Studio and the site is built with Astro.

## Tech stack

- [Astro](https://astro.build) – site framework (server-first rendering, TypeScript)
- [Tailwind CSS](https://tailwindcss.com) v4 – styling, theme defined in `src/styles/global.css`
- [Sanity](https://www.sanity.io) – CMS, Studio embedded at `/studio`
- [Swiper](https://swiperjs.com) – sliders and galleries
- React – only for the embedded Sanity Studio
- [Static Forms](https://www.staticforms.dev) – sends the contact form submissions by e-mail
- [YouTube](https://www.youtube.com) – video embeds (privacy-enhanced `youtube-nocookie.com`) and thumbnails
- [Cloudflare](https://www.cloudflare.com) – hosting, plus R2 object storage for images, icons and fonts

## Getting started

Requires Node.js 22.23.4 or newer.

```sh
npm install
cp .env.example .env   # then fill in PUBLIC_SANITY_PROJECT_ID
npm run dev            # http://localhost:4321
```

| Command           | Action                                   |
| :---------------- | :--------------------------------------- |
| `npm run dev`     | Start the local dev server               |
| `npm run build`   | Build the production site into `dist/`   |
| `npm run preview` | Preview the production build locally     |
| `npm run deploy`  | Build and deploy to Cloudflare           |

### Environment variables

| Variable                  | Purpose                                            |
| :------------------------ | :------------------------------------------------- |
| `PUBLIC_SANITY_PROJECT_ID` | Sanity project ID                                 |
| `PUBLIC_SANITY_DATASET`   | Sanity dataset (default: `production`)             |
| `PUBLIC_SITE_URL`         | Public origin, used for the sitemap and canonicals |
| `PUBLIC_ASSETS_URL`       | Base URL of the R2 bucket holding the static assets (optional, defaults to the dev URL in `src/utils/assets.ts`) |

## Deployment (Cloudflare)

The site is fully static: `npm run build` renders every page into `dist/`, and `wrangler.jsonc` tells Cloudflare to serve that folder as static assets. Sanity is only queried at build time, so no adapter is needed.

One-time setup in the Cloudflare dashboard (Workers & Pages → Create → Import a repository):

1. Connect the GitHub repository and choose the `main` branch.
2. Build command: `npm run build`. Deploy command: `npx wrangler deploy` (the default).
3. Under Build → Variables and secrets, add the build variables `PUBLIC_SANITY_PROJECT_ID`, `PUBLIC_SANITY_DATASET` and `PUBLIC_SITE_URL`. The `.env` file is not in Git, so the build fails without them.
4. Under Settings → Domains & routes, add the custom domain (e.g. `elero-motor.hu`).

Every push to `main` then builds and deploys the site. `npm run deploy` does the same from a local machine (after `npx wrangler login`).

Since content is baked in at build time, publishing in Sanity needs a rebuild: create a Deploy Hook in the Cloudflare build settings and call it from a Sanity webhook (published, updated and deleted documents).

Add the production origin (e.g. `https://elero-motor.hu`) as a CORS origin in the Sanity project settings so `/studio` can sign in.

## Sanity admin (Studio)

The Studio is embedded in the site at `/studio`:

- Locally: http://localhost:4321/studio (with `npm run dev` running)
- Production: https://elero-motor.hu/studio

## Good to know

- The site is **Hungarian only**: all visible content and Sanity Studio text is Hungarian, while code, file names and identifiers stay English.
- Public URLs are Hungarian slugs and are built from `src/utils/routes.ts`, never hardcoded.
- Static assets (images, icons, fonts) live in the Cloudflare R2 bucket, not in the repo. Reference them with `asset("/global/logo-elero.svg")` from `src/utils/assets.ts`, never with a local path. The bucket needs a CORS rule allowing the site origin for the fonts.
- Only the theme colors and the Satoshi font from `src/styles/global.css` are used.
- `/style-guide` lists the colors and UI components (not linked anywhere, not indexed). Update it when a component or color changes.
- The full conventions live in [AGENTS.md](AGENTS.md).
