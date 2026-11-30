// Builds optimized Sanity CDN image URLs (hotspot and crop aware) for images managed in the Studio.
import { createImageUrlBuilder } from "@sanity/image-url";
import { sanityClient } from "sanity:client";

const builder = createImageUrlBuilder(sanityClient);

export const imageUrl = (source: Parameters<typeof builder.image>[0], width: number) =>
	builder.image(source).width(width).auto("format").url();
