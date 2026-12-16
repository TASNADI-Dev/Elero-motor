// Sanity document type for a product (motor or control) shown on the product list and its detail page.
import { defineArrayMember, defineField, defineType } from 'sanity';
import { PackageIcon } from '@sanity/icons/Package';
import { orderRankField } from '@sanity/orderable-document-list';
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
	fields: [
		orderRankField({ type: 'product' }),
		defineField({
			name: 'title',
			title: 'Terméknév',
			type: 'string',
			description: 'A termék pontos neve a listán és a részletoldalon (pl. „RolTop M10-868”).',
			validation: (rule) => rule.required().error('A terméknév kitöltése kötelező.'),
		}),
		defineField({
			name: 'slug',
			title: 'URL-cím',
			type: 'slug',
			description: 'A részletoldal webcímének utolsó szakasza (a mappát az adja, hogy a Motorok vagy a Vezérlések listában hoztad létre). A „Generálás” gomb a terméknévből készíti (ékezetek nélkül).',
			options: { source: 'title', maxLength: 96, slugify },
			validation: (rule) => rule.required().error('Az URL-cím kitöltése kötelező.'),
		}),
		defineField({
			name: 'category',
			title: 'Kategória',
			type: 'string',
			description: 'Ez dönti el, melyik oldalon jelenik meg a termék (Motorok vagy Vezérlések), és milyen mappában lesz a webcíme (pl. /motorok/terméknév).',
			// Hidden: set automatically by the "Motor" / "Vezérlés" templates (see productTemplates), so editors never choose it.
			options: {
				list: [
					{ title: 'Motorok', value: 'motors' },
					{ title: 'Vezérlések', value: 'controls' },
				],
				layout: 'radio',
			},
			hidden: true,
			validation: (rule) => rule.required().error('A kategória kiválasztása kötelező.'),
		}),
		defineField({
			name: 'productType',
			title: 'Terméktípus',
			type: 'string',
			description: 'Rövid típusmegnevezés a kártyán és a részletoldal fejlécében (pl. „Redőnymotor”, „Kézi távirányító”, „Rádióvevő”).',
			validation: (rule) => rule.required().error('A terméktípus kitöltése kötelező.'),
		}),
		defineField({
			name: 'image',
			title: 'Termékkép',
			type: 'image',
			description: 'Fehér hátterű termékfotó a kártyához és a részletoldal fejlécéhez.',
			options: { hotspot: true },
			fields: [altTextField],
			validation: (rule) => rule.required().error('A termékkép feltöltése kötelező.'),
		}),
		defineField({
			name: 'gallery',
			title: 'További képek',
			type: 'array',
			description: 'Több kép a termék részletoldalához (pl. különböző nézetek, szerelési helyzetek), a megjelenítés sorrendjében. A főkép külön, fent adható meg.',
			of: [
				defineArrayMember({
					type: 'image',
					name: 'galleryImage',
					title: 'Kép',
					options: { hotspot: true },
					fields: [altTextField],
				}),
			],
			options: { layout: 'grid' },
		}),
		defineField({
			name: 'shortDescription',
			title: 'Rövid leírás',
			type: 'text',
			rows: 3,
			description: 'Egy-két mondat a listakártyán és a részletoldal fejlécében (pl. „Rádióvevős redőnymotor 20 kg-os palástig, kétirányú akadályérzékeléssel.”).',
			validation: (rule) => rule.required().error('A rövid leírás kitöltése kötelező.'),
		}),
		defineField({
			name: 'description',
			title: 'Leírás',
			type: 'array',
			description: 'A termék részletes bemutatása bekezdésekkel, alcímekkel és felsorolásokkal.',
			of: [richTextBlock],
			validation: (rule) => rule.required().min(1).error('A leírás kitöltése kötelező.'),
		}),
		defineField({
			name: 'features',
			title: 'Főbb jellemzők',
			type: 'array',
			description: 'Rövid, kiemelt tulajdonságok (általában 6 db), pl. „Extra halk működés”.',
			of: [defineArrayMember({ type: 'string' })],
		}),
		defineField({
			name: 'specs',
			title: 'Műszaki adatok',
			type: 'array',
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
			validation: (rule) => rule.required().min(1).error('Legalább egy műszaki adat megadása kötelező.'),
		}),
		defineField({
			name: 'technicalDataFile',
			title: 'Műszaki adatlap (PDF)',
			type: 'file',
			description: 'A termék műszaki adatlapja PDF-ben. A „Műszaki adatok” legördülő alatt jelenik meg letölthető fájlként. Csak akkor töltsd fel, ha van a termékhez.',
			options: { accept: 'application/pdf' },
		}),
	],
	preview: {
		select: { title: 'title', productType: 'productType', media: 'image' },
		prepare: ({ title, productType, media }) => ({ title, subtitle: productType, media }),
	},
});
