// Shared rich text block for legal documents: paragraphs, headings, bullet and numbered lists, bold text and links.
import { defineArrayMember } from 'sanity';

export const legalTextBlock = defineArrayMember({
	type: 'block',
	styles: [
		{ title: 'Bekezdés', value: 'normal' },
		{ title: 'Címsor', value: 'h2' },
		{ title: 'Alcím', value: 'h3' },
	],
	lists: [
		{ title: 'Felsorolás', value: 'bullet' },
		{ title: 'Számozott lista', value: 'number' },
	],
	marks: {
		decorators: [{ title: 'Félkövér', value: 'strong' }],
		annotations: [
			{
				name: 'link',
				type: 'object',
				title: 'Hivatkozás',
				fields: [
					{
						name: 'href',
						type: 'url',
						title: 'Webcím',
						description: 'A hivatkozás célja (pl. https://…, mailto:… vagy tel:…).',
						validation: (rule) =>
							rule
								.required()
								.uri({ scheme: ['http', 'https', 'mailto', 'tel'] })
								.error('Adjon meg érvényes webcímet (https://…, mailto:… vagy tel:…).'),
					},
				],
			},
		],
	},
});
