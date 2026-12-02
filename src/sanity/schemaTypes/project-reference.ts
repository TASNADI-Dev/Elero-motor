// Sanity document type for a reference (project case study) shown on /referenciak and its detail pages.
// Named projectReference because `reference` is a reserved Sanity type name.
import { defineArrayMember, defineField, defineType } from 'sanity';
import { PinIcon } from '@sanity/icons/Pin';
import { altTextField } from './fields/alt-text';
import { paragraphBlock } from './fields/paragraph-block';

const slugify = (input: string) =>
	input
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '')
		.slice(0, 96);

export const projectReference = defineType({
	name: 'projectReference',
	title: 'Referencia',
	type: 'document',
	icon: PinIcon,
	fields: [
		defineField({
			name: 'title',
			title: 'Projekt neve',
			type: 'string',
			description: 'A referencia címe a listán és a részletoldalon (pl. „Hotel Kameha Grand”).',
			validation: (rule) => rule.required().error('A projekt nevének kitöltése kötelező.'),
		}),
		defineField({
			name: 'slug',
			title: 'URL-cím',
			type: 'slug',
			description: 'A részletoldal webcíme. A „Generálás” gomb a projekt nevéből készíti (ékezetek nélkül).',
			options: { source: 'title', maxLength: 96, slugify },
			validation: (rule) => rule.required().error('Az URL-cím kitöltése kötelező.'),
		}),
		defineField({
			name: 'coverImage',
			title: 'Borítókép',
			type: 'image',
			description: 'A referencia kártyáján a listán és a részletoldal fejlécének háttereként jelenik meg.',
			options: { hotspot: true },
			fields: [altTextField],
			validation: (rule) => rule.required().error('A borítókép feltöltése kötelező.'),
		}),
		defineField({
			name: 'location',
			title: 'Helyszín',
			type: 'string',
			description: 'Város és ország (pl. „Bonn, Németország”).',
			validation: (rule) => rule.required().error('A helyszín kitöltése kötelező.'),
		}),
		defineField({
			name: 'building',
			title: 'Épület',
			type: 'string',
			description: 'Az épület megnevezése a részletoldal fejlécében és az adatsorban (pl. „Ötcsillagos szálloda”, „Iskola”).',
			validation: (rule) => rule.required().error('Az épület megnevezésének kitöltése kötelező.'),
		}),
		defineField({
			name: 'projectHeading',
			title: 'A projekt címsora',
			type: 'string',
			description: 'Az „A projekt” szekció főcíme a részletoldalon (pl. „Halk zsalúziák egy zöld épületben.”).',
		}),
		defineField({
			name: 'shading',
			title: 'Árnyékolás',
			type: 'string',
			description: 'Az árnyékolás típusa és gyártója (pl. „Alumínium zsalúzia, ABBA Protezioni Solari”).',
			validation: (rule) => rule.required().error('Az árnyékolás kitöltése kötelező.'),
		}),
		defineField({
			name: 'seoDescription',
			title: 'SEO leírás',
			type: 'text',
			rows: 3,
			description: 'A keresők találati listájában és a közösségi megosztásokban megjelenő rövid leírás (kb. 150 karakter). Ha üres, a rendszer a projekt adataiból készít egyet.',
			validation: (rule) => rule.max(160).warning('Az ajánlott hossz legfeljebb 160 karakter, a keresők a hosszabb szöveget levágják.'),
		}),
		defineField({
			name: 'description',
			title: 'A projekt leírása',
			type: 'array',
			description: 'A projekt bemutatása a részletoldalon, bekezdésekben.',
			of: [paragraphBlock],
		}),
		defineField({
			name: 'gallery',
			title: 'Képgaléria',
			type: 'array',
			description: 'Képek és YouTube videók a részletoldal galériájához, a megjelenítés sorrendjében.',
			of: [
				defineArrayMember({
					type: 'image',
					name: 'galleryImage',
					title: 'Kép',
					options: { hotspot: true },
					fields: [altTextField],
				}),
				defineArrayMember({
					type: 'object',
					name: 'galleryVideo',
					title: 'YouTube videó',
					fields: [
						defineField({
							name: 'url',
							title: 'YouTube webcím',
							type: 'url',
							validation: (rule) =>
								rule
									.required()
									.uri({ scheme: ['https'] })
									.error('Adjon meg érvényes YouTube webcímet.'),
						}),
						defineField({
							name: 'title',
							title: 'Videó címe',
							type: 'string',
							description: 'Az előnézeti kép alternatív szövegéhez és a lejátszó címkéjéhez.',
							validation: (rule) => rule.required().error('A videó címének kitöltése kötelező.'),
						}),
						defineField({
							name: 'poster',
							title: 'Előnézeti kép',
							type: 'image',
							options: { hotspot: true },
							fields: [altTextField],
						}),
					],
					preview: {
						select: { title: 'title', media: 'poster' },
						prepare: ({ title, media }) => ({ title, subtitle: 'YouTube videó', media }),
					},
				}),
			],
		}),
	],
	preview: {
		select: { title: 'title', location: 'location', building: 'building', media: 'coverImage' },
		prepare: ({ title, location, building, media }) => ({
			title,
			subtitle: [location, building].filter(Boolean).join(' · '),
			media,
		}),
	},
});
