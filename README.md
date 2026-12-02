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
- [Cloudflare](https://www.cloudflare.com) – hosting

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

### Environment variables

| Variable                  | Purpose                                            |
| :------------------------ | :------------------------------------------------- |
| `PUBLIC_SANITY_PROJECT_ID` | Sanity project ID                                 |
| `PUBLIC_SANITY_DATASET`   | Sanity dataset (default: `production`)             |
| `PUBLIC_SITE_URL`         | Public origin, used for the sitemap and canonicals |

## Sanity admin (Studio)

The Studio is embedded in the site at `/studio`:

- Locally: http://localhost:4321/studio (with `npm run dev` running)
- Production: https://elero-motor.hu/studio

## Good to know

- The site is **Hungarian only**: all visible content and Sanity Studio text is Hungarian, while code, file names and identifiers stay English.
- Public URLs are Hungarian slugs and are built from `src/utils/routes.ts`, never hardcoded.
- Only the theme colors and the Satoshi font from `src/styles/global.css` are used.
- `/style-guide` lists the colors and UI components (not linked anywhere, not indexed). Update it when a component or color changes.
- The full conventions live in [AGENTS.md](AGENTS.md).
