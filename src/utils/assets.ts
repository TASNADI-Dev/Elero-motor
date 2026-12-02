// Builds absolute URLs for static files (images, icons, fonts) stored in the Cloudflare R2 bucket.
const DEFAULT_ASSETS_URL = "https://pub-68d194fe3a1f4296b680378b7b649ef0.r2.dev";

const assetsUrl = (import.meta.env.PUBLIC_ASSETS_URL || DEFAULT_ASSETS_URL).replace(/\/+$/, "");

// Takes the bucket path starting with a slash, e.g. asset("/global/logo-elero.svg").
export function asset(path: string): string {
	return `${assetsUrl}${path}`;
}
