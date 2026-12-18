// GROQ queries that load content from Sanity for the pages.
import { sanityClient } from "sanity:client";

export type ReferenceSummary = {
	_id: string;
	title: string;
	slug: string;
	summary: string | null;
	coverImage: { alt?: string; asset: { _ref: string; _type: "reference" } };
};

const referenceSummaryFields = `{
	_id,
	title,
	"slug": slug.current,
	"summary": pt::text(description[0]),
	coverImage
}`;

// Only a few references are needed on the home page; which ones does not matter yet, so the oldest are taken.
export const getHomeReferences = (limit = 3) =>
	sanityClient.fetch<ReferenceSummary[]>(
		`*[_type == "projectReference" && defined(slug.current) && defined(coverImage.asset)] | order(_createdAt asc)[0...$limit]${referenceSummaryFields}`,
		{ limit },
	);

// Every reference for the references page, in the same order as on the home page.
export const getAllReferences = () =>
	sanityClient.fetch<ReferenceSummary[]>(
		`*[_type == "projectReference" && defined(slug.current) && defined(coverImage.asset)] | order(_createdAt asc)${referenceSummaryFields}`,
	);

export type VideoSummary = {
	_id: string;
	title: string;
	url: string;
};

// The most recently created videos, newest first.
export const getLatestVideos = (limit = 3) =>
	sanityClient.fetch<VideoSummary[]>(
		`*[_type == "video" && defined(url)] | order(_createdAt desc)[0...$limit]{ _id, title, url }`,
		{ limit },
	);

// The video marked as featured ("Kiemelt videó") in the Studio; if several are marked, the most recently created one.
export const getFeaturedVideo = () =>
	sanityClient.fetch<VideoSummary | null>(
		`*[_type == "video" && featured == true && defined(url)] | order(_createdAt desc)[0]{ _id, title, url }`,
	);

// Every video that is not featured, newest first (the featured one has its own section on the videos page).
export const getRegularVideos = () =>
	sanityClient.fetch<VideoSummary[]>(
		`*[_type == "video" && featured != true && defined(url)] | order(_createdAt desc){ _id, title, url }`,
	);

export type PartnerSummary = {
	_id: string;
	name: string;
	image: { alt?: string; asset: { _ref: string; _type: "reference" } };
};

// Every featured partner with a logo, in the order they were added in the Studio.
export const getPartners = () =>
	sanityClient.fetch<PartnerSummary[]>(
		`*[_type == "partner" && defined(image.asset)] | order(_createdAt asc){ _id, name, image }`,
	);

export type ReferenceDetail = {
	title: string;
	slug: string;
	location: string;
	building: string;
	shading: string;
	projectHeading: string | null;
	seoDescription: string | null;
	description: RichTextBlock[] | null;
	coverImage: {
		alt?: string;
		asset: { _ref: string; _type: "reference" };
		hotspot?: { x: number; y: number };
	};
	gallery: {
		alt?: string;
		asset: { _ref: string; _type: "reference" };
		hotspot?: { x: number; y: number };
	}[] | null;
};

// Every reference with the fields the detail pages need, used to generate the static detail pages.
export const getReferenceDetails = () =>
	sanityClient.fetch<ReferenceDetail[]>(
		`*[_type == "projectReference" && defined(slug.current) && defined(coverImage.asset)]{
			title,
			"slug": slug.current,
			location,
			building,
			shading,
			projectHeading,
			seoDescription,
			description,
			coverImage,
			"gallery": gallery[_type == "galleryImage" && defined(asset)]
		}`,
	);

export type ProductSummary = {
	_id: string;
	title: string;
	slug: string;
	productType: string;
	shortDescription: string;
	image: { alt?: string; asset: { _ref: string; _type: "reference" } };
};

// Every product of one category ("Kategória" field); sorted by the manual drag-and-drop order from Studio.
export const getProductsByCategory = (category: "motors" | "controls") =>
	sanityClient.fetch<ProductSummary[]>(
		`*[_type == "product" && category == $category && defined(slug.current) && defined(image.asset)] | order(orderRank, _createdAt){
			_id,
			title,
			"slug": slug.current,
			productType,
			shortDescription,
			image
		}`,
		{ category },
	);

type SanityImage = { alt?: string; asset: { _ref: string; _type: "reference" } };

// A block of the shared rich text field: paragraph or subheading ("h3"), optionally a bullet list item, with bold and link spans.
export type RichTextBlock = {
	_key: string;
	_type: string;
	style?: string;
	listItem?: string;
	children?: { _key: string; text: string; marks?: string[] }[];
	markDefs?: { _key: string; _type: string; href?: string }[];
};

export type ProductSpec = { _key: string; label: string; value: string };

export type ProductDetail = {
	_id: string;
	title: string;
	slug: string;
	category: "motors" | "controls";
	productType: string;
	shortDescription: string;
	image: SanityImage;
	gallery: SanityImage[] | null;
	features: string[] | null;
	description: RichTextBlock[] | null;
	specs: ProductSpec[] | null;
	technicalDataUrl: string | null;
};

// Every product with the fields the detail pages need, used to generate the static detail pages.
export const getProductDetails = () =>
	sanityClient.fetch<ProductDetail[]>(
		`*[_type == "product" && defined(slug.current) && defined(image.asset)]{
			_id,
			title,
			"slug": slug.current,
			category,
			productType,
			shortDescription,
			image,
			"gallery": gallery[defined(asset)],
			features,
			description,
			specs,
			"technicalDataUrl": technicalDataFile.asset->url
		}`,
	);

export type SearchProduct = {
	title: string;
	slug: string;
	category: "motors" | "controls";
	productType: string;
	shortDescription: string;
	image: SanityImage;
};

// Every product with the fields the navigation search needs, used to build the static search index.
export const getSearchProducts = () =>
	sanityClient.fetch<SearchProduct[]>(
		`*[_type == "product" && defined(slug.current) && defined(image.asset) && defined(category)]{
			title,
			"slug": slug.current,
			category,
			productType,
			shortDescription,
			image
		}`,
	);

export type LegalDocument = {
	title: string;
	updatedAt: string | null;
	effectiveFrom: string | null;
	body: RichTextBlock[] | null;
};

// A single legal document (currently the privacy policy) from the "Jogi dokumentumok" folder in the Studio.
export const getLegalDocument = (type: "privacyPolicy") =>
	sanityClient.fetch<LegalDocument | null>(
		`*[_type == $type][0]{ title, updatedAt, effectiveFrom, body }`,
		{ type },
	);
