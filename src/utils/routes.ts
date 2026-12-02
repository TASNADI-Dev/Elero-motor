// Single source of truth for public URLs (Hungarian slugs) and their short nav-style page names.
export const routes = {
	home: { path: "/", title: "Főoldal" },
	motors: { path: "/motorok", title: "Motorok" },
	controls: { path: "/vezerlesek", title: "Vezérlések" },
	about: { path: "/rolunk", title: "Rólunk" },
	videos: { path: "/videok", title: "Videók" },
	references: { path: "/referenciak", title: "Referenciák" },
	contact: { path: "/kapcsolat", title: "Kapcsolat" },
	privacy: { path: "/adatvedelmi-tajekoztato", title: "Adatvédelmi tájékoztató" },
	imprint: { path: "/impresszum", title: "Impresszum" },
	notFound: { path: "/404", title: "Az oldal nem található" },
} as const;

// Product detail pages live under their category page (e.g. /motorok/roltop-m10-868), so the folder follows the "category" field in Sanity.
export const productCategoryRoutes = {
	motors: routes.motors,
	controls: routes.controls,
} as const;

export const productPath = (product: { category: keyof typeof productCategoryRoutes; slug: string }) =>
	`${productCategoryRoutes[product.category].path}/${product.slug}`;
