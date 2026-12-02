// Generates robots.txt with the sitemap URL built from the configured site origin.
import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
	const sitemapUrl = new URL("sitemap-index.xml", site);
	return new Response(`User-agent: *\nAllow: /\nDisallow: /studio\n\nSitemap: ${sitemapUrl.href}\n`, {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
};
