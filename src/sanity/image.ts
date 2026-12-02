// Builds optimized Sanity CDN image URLs (hotspot and crop aware) for images managed in the Studio.
import { createImageUrlBuilder } from "@sanity/image-url";
import { sanityClient } from "sanity:client";

const builder = createImageUrlBuilder(sanityClient);

export const imageUrl = (source: Parameters<typeof builder.image>[0], width: number) =>
	builder.image(source).width(width).auto("format").url();

// 1200x630 JPEG for Open Graph / Twitter cards (social crawlers do not all read WebP/AVIF).
// "crop" fills the card using the Studio hotspot; "contain" keeps the whole picture on a white background (product photos).
export const shareImageUrl = (source: Parameters<typeof builder.image>[0], mode: "crop" | "contain" = "crop") => {
	const image = builder.image(source).width(1200).height(630).format("jpg").quality(85);
	return (mode === "contain" ? image.fit("fill").bg("ffffff") : image.fit("crop")).url();
};
