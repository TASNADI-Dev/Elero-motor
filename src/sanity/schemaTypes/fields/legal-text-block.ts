// Shared rich text block for legal documents: paragraphs, headings, bullet and numbered lists, and bold text.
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
		annotations: [],
	},
});
