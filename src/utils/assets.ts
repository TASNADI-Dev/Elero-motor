// Builds absolute URLs for static files (images, icons, fonts) stored in the Cloudflare R2 bucket.
const DEFAULT_ASSETS_URL = "https://pub-6584aca4d1ef47a6ad68b8b8f6ffece1.r2.dev";

const assetsUrl = (import.meta.env.PUBLIC_ASSETS_URL || DEFAULT_ASSETS_URL).replace(/\/+$/, "");

// Takes the bucket path starting with a slash, e.g. asset("/global/logo-elero.svg").
export function asset(path: string): string {
	return `${assetsUrl}${path}`;
}
