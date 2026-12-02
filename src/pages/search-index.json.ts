// Static JSON index of all Sanity products, fetched by the navigation search and filtered in the browser.
import type { APIRoute } from "astro";
import { imageUrl } from "../sanity/image";
import { getSearchProducts } from "../sanity/queries";
import { productPath } from "../utils/routes";

export const GET: APIRoute = async () => {
	const products = await getSearchProducts();
	const index = products.map((product) => ({
		title: product.title,
		productType: product.productType ?? "",
		shortDescription: product.shortDescription ?? "",
		href: productPath(product),
		image: { src: imageUrl(product.image, 96), alt: product.image.alt || product.title },
	}));
	return new Response(JSON.stringify(index), {
		headers: { "Content-Type": "application/json; charset=utf-8" },
	});
};
