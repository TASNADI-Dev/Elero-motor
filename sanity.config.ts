// Sanity Studio configuration (embedded at /studio).
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './src/sanity/schemaTypes';
import { legalDocumentTypes, productTemplates, structure } from './src/sanity/structure';

export default defineConfig({
	name: 'default',
	title: 'elero',
	projectId: import.meta.env.PUBLIC_SANITY_PROJECT_ID,
	dataset: import.meta.env.PUBLIC_SANITY_DATASET || 'production',
	plugins: [structureTool({ structure })],
	schema: {
		types: schemaTypes,
		// The legal documents are single documents that already exist, so they cannot be created from the "+" menu.
		// The generic product template is replaced by the Motor / Vezérlés ones, which prefill the hidden category.
		templates: (templates) => [
			...templates.filter((template) => !legalDocumentTypes.includes(template.schemaType) && template.schemaType !== 'product'),
			...productTemplates,
		],
	},
	document: {
		newDocumentOptions: (prev) => prev.filter((option) => !legalDocumentTypes.includes(option.templateId)),
		actions: (prev, { schemaType }) =>
			legalDocumentTypes.includes(schemaType) ? prev.filter(({ action }) => action !== 'duplicate' && action !== 'delete') : prev,
	},
});
