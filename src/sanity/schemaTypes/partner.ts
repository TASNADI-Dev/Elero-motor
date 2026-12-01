// Sanity document type for a featured partner company (name and logo) shown on the /rolunk page.
import { defineField, defineType } from 'sanity';
import { UsersIcon } from '@sanity/icons/Users';
import { altTextField } from './fields/alt-text';

export const partner = defineType({
	name: 'partner',
	title: 'Partner',
	type: 'document',
	icon: UsersIcon,
	fields: [
		defineField({
			name: 'name',
			title: 'Cégnév',
			type: 'string',
			description: 'A partnercég neve (pl. „Beck+Heun”).',
			validation: (rule) => rule.required().error('A cégnév kitöltése kötelező.'),
		}),
		defineField({
			name: 'image',
			title: 'Logó',
			type: 'image',
			description: 'A partnercég logója. Átlátszó hátterű, lehetőleg fekvő arányú kép legyen.',
			fields: [altTextField],
			validation: (rule) => rule.required().error('A logó feltöltése kötelező.'),
		}),
	],
	preview: {
		select: { title: 'name', media: 'image' },
	},
});
