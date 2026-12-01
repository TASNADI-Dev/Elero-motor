// Sanity document type for a YouTube video shown on the /videok page.
import { defineField, defineType } from 'sanity';
import { PlayIcon } from '@sanity/icons/Play';

export const video = defineType({
	name: 'video',
	title: 'Videó',
	type: 'document',
	icon: PlayIcon,
	fields: [
		defineField({
			name: 'title',
			title: 'Videó címe',
			type: 'string',
			description: 'A videó megjelenő címe (pl. „Az új elero Son kézi távirányító generáció”).',
			validation: (rule) => rule.required().error('A videó címének kitöltése kötelező.'),
		}),
		defineField({
			name: 'url',
			title: 'YouTube webcím',
			type: 'url',
			description: 'A videó webcíme a YouTube-on (pl. https://www.youtube.com/watch?v=T2MXXW-a-3Y).',
			validation: (rule) =>
				rule
					.required()
					.uri({ scheme: ['https'] })
					.error('Adjon meg érvényes YouTube webcímet.'),
		}),
		defineField({
			name: 'featured',
			title: 'Kiemelt videó',
			type: 'boolean',
			description:
				'Bekapcsolva a videó a Videók oldalon nagyban, kiemelten jelenik meg. Egyszerre csak egy videó lehet kiemelt: ha többet is bekapcsol, csak a legutóbb létrehozott jelenik meg kiemeltként.',
			initialValue: false,
		}),
	],
	preview: {
		select: { title: 'title', featured: 'featured' },
		prepare: ({ title, featured }) => ({
			title,
			subtitle: featured ? 'Kiemelt videó' : 'YouTube videó',
		}),
	},
});
