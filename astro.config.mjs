// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import sanity from '@sanity/astro';
import sitemap from '@astrojs/sitemap';

const { PUBLIC_SANITY_PROJECT_ID, PUBLIC_SANITY_DATASET, PUBLIC_SITE_URL } = loadEnv(
	process.env.NODE_ENV ?? 'development',
	process.cwd(),
	'',
);

// https://astro.build/config
export default defineConfig({
	// The sitemap needs the public origin; PUBLIC_SITE_URL can override the production domain.
	site: PUBLIC_SITE_URL || 'https://elero-motor.hu',
	// A short, memorable address for the generated XML sitemap.
	redirects: {
		'/sitemap': '/sitemap-index.xml',
	},
	integrations: [
		sanity({
			projectId: PUBLIC_SANITY_PROJECT_ID,
			dataset: PUBLIC_SANITY_DATASET || 'production',
			apiVersion: '2026-03-01',
			useCdn: false,
			studioBasePath: '/studio',
			studioRouterHistory: 'hash',
			injectTypes: true,
		}),
		react(),
		sitemap({
			// Internal pages that must not be indexed.
			filter: (page) => !/\/(studio|style-guide|sitemap)\/?$/.test(new URL(page).pathname),
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
});
