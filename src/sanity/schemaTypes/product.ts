// Sanity document type for a product (motor or control) shown on the product list and its detail page.
import { defineArrayMember, defineField, defineType } from 'sanity';
import { PackageIcon } from '@sanity/icons/Package';
import { altTextField } from './fields/alt-text';
import { richTextBlock } from './fields/rich-text-block';

const slugify = (input: string) =>
	input
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '')
		.slice(0, 96);

export const product = defineType({
	name: 'product',
	title: 'Termék',
	type: 'document',
	icon: PackageIcon,
	groups: [
		{ name: 'basics', title: 'Alapadatok', default: true },
		{ name: 'content', title: 'Tartalom' },
		{ name: 'media', title: 'Videó' },
	],
	fields: [
		defineField({
			name: 'title',
			title: 'Terméknév',
			type: 'string',
			group: 'basics',
			description: 'A termék pontos neve a listán és a részletoldalon (pl. „RolTop M10-868”).',
			validation: (rule) => rule.required().error('A terméknév kitöltése kötelező.'),
		}),
		defineField({
			name: 'slug',
			title: 'URL-cím',
			type: 'slug',
			group: 'basics',
			description: 'A részletoldal webcíme. A „Generálás” gomb a terméknévből készíti (ékezetek nélkül).',
			options: { source: 'title', maxLength: 96, slugify },
			validation: (rule) => rule.required().error('Az URL-cím kitöltése kötelező.'),
		}),
		defineField({
			name: 'category',
			title: 'Kategória',
			type: 'string',
			group: 'basics',
			description: 'Ez dönti el, melyik csoportban jelenik meg a termék a Termékek oldalon.',
			options: {
				list: [
					{ title: 'Motorok', value: 'motors' },
					{ title: 'Vezérlések és távirányítók', value: 'controls' },
				],
				layout: 'radio',
			},
			validation: (rule) => rule.required().error('A kategória kiválasztása kötelező.'),
		}),
		defineField({
			name: 'productType',
			title: 'Terméktípus',
			type: 'string',
			group: 'basics',
			description: 'Rövid típusmegnevezés a kártyán és a részletoldal fejlécében (pl. „Redőnymotor”, „Kézi távirányító”, „Rádióvevő”).',
			validation: (rule) => rule.required().error('A terméktípus kitöltése kötelező.'),
		}),
		defineField({
			name: 'image',
			title: 'Termékkép',
			type: 'image',
			group: 'basics',
			description: 'Fehér hátterű termékfotó a kártyához és a részletoldal fejlécéhez.',
			options: { hotspot: true },
			fields: [altTextField],
			validation: (rule) => rule.required().error('A termékkép feltöltése kötelező.'),
		}),
		defineField({
			name: 'shortDescription',
			title: 'Rövid leírás',
			type: 'text',
			rows: 3,
			group: 'basics',
			description: 'Egy-két mondat a listakártyán (pl. „Rádióvevős redőnymotor 20 kg-os palástig, kétirányú akadályérzékeléssel.”).',
			validation: (rule) => rule.required().error('A rövid leírás kitöltése kötelező.'),
		}),
		defineField({
			name: 'order',
			title: 'Sorrend',
			type: 'number',
			group: 'basics',
			description: 'A termék helye a listában a kategóriáján belül. A kisebb szám előrébb jelenik meg.',
			validation: (rule) => rule.integer().min(1).error('Adjon meg 1 vagy nagyobb egész számot.'),
		}),
		defineField({
			name: 'intro',
			title: 'Bevezető szöveg',
			type: 'text',
			rows: 3,
			group: 'content',
			description: 'A részletoldal fejlécében a terméknév alatt jelenik meg.',
		}),
		defineField({
			name: 'featuresHeading',
			title: 'Főbb jellemzők címsora',
			type: 'string',
			group: 'content',
			description: 'A „Főbb jellemzők” szekció főcíme (pl. „Csendes, okos, tartós.”).',
		}),
		defineField({
			name: 'features',
			title: 'Főbb jellemzők',
			type: 'array',
			group: 'content',
			description: 'Kártyák ikonnal, címmel és rövid leírással (általában 6 db).',
			of: [
				defineArrayMember({
					type: 'object',
					name: 'feature',
					title: 'Jellemző',
					fields: [
						defineField({
							name: 'icon',
							title: 'Ikon',
							type: 'string',
							options: {
								list: [
									{ title: 'Hang (halk működés)', value: 'sound' },
									{ title: 'Védelem', value: 'protection' },
									{ title: 'Kommunikáció', value: 'communication' },
									{ title: 'Rádiójel', value: 'radio' },
									{ title: 'Beállítások', value: 'settings' },
									{ title: 'Méret', value: 'size' },
								],
							},
						}),
						defineField({
							name: 'title',
							title: 'Cím',
							type: 'string',
							validation: (rule) => rule.required().error('A cím kitöltése kötelező.'),
						}),
						defineField({
							name: 'description',
							title: 'Leírás',
							type: 'text',
							rows: 2,
						}),
					],
					preview: {
						select: { title: 'title', subtitle: 'description' },
					},
				}),
			],
		}),
		defineField({
			name: 'detailHeading',
			title: 'Részletes leírás címsora',
			type: 'string',
			group: 'content',
			description: 'A „Részletes leírás” szekció főcíme (pl. „Több, mint egy redőnymotor.”).',
		}),
		defineField({
			name: 'detailDescription',
			title: 'Részletes leírás',
			type: 'array',
			group: 'content',
			description: 'A termék bemutatása bekezdésekkel, alcímekkel és felsorolásokkal.',
			of: [richTextBlock],
		}),
		defineField({
			name: 'specs',
			title: 'Műszaki adatok',
			type: 'array',
			group: 'content',
			description: 'A műszaki adatok táblázatának sorai, a megjelenítés sorrendjében.',
			of: [
				defineArrayMember({
					type: 'object',
					name: 'spec',
					title: 'Adat',
					fields: [
						defineField({
							name: 'label',
							title: 'Tulajdonság',
							type: 'string',
							description: 'Pl. „Max. palástömeg”.',
							validation: (rule) => rule.required().error('A tulajdonság kitöltése kötelező.'),
						}),
						defineField({
							name: 'value',
							title: 'Érték',
							type: 'string',
							description: 'Pl. „20 kg”.',
							validation: (rule) => rule.required().error('Az érték kitöltése kötelező.'),
						}),
					],
					preview: {
						select: { title: 'label', subtitle: 'value' },
					},
				}),
			],
		}),
		defineField({
			name: 'video',
			title: 'Kapcsolódó videó',
			type: 'object',
			group: 'media',
			description: 'Ha nincs kitöltve, a szekció nem jelenik meg a részletoldalon.',
			fields: [
				defineField({
					name: 'url',
					title: 'YouTube webcím',
					type: 'url',
					validation: (rule) => rule.uri({ scheme: ['https'] }).error('Adjon meg érvényes YouTube webcímet.'),
				}),
				defineField({
					name: 'heading',
					title: 'Címsor',
					type: 'string',
					description: 'Pl. „A RolTop működés közben.”.',
				}),
				defineField({
					name: 'description',
					title: 'Leírás',
					type: 'text',
					rows: 2,
				}),
				defineField({
					name: 'poster',
					title: 'Előnézeti kép',
					type: 'image',
					options: { hotspot: true },
					fields: [altTextField],
				}),
			],
		}),
	],
	orderings: [
		{
			title: 'Sorrend szerint',
			name: 'orderAsc',
			by: [
				{ field: 'category', direction: 'asc' },
				{ field: 'order', direction: 'asc' },
			],
		},
	],
	preview: {
		select: { title: 'title', productType: 'productType', media: 'image' },
		prepare: ({ title, productType, media }) => ({ title, subtitle: productType, media }),
	},
});
