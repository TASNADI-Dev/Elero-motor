// Shared rich text block for long product descriptions: paragraphs, subheadings, bullet lists and bold text.
import { defineArrayMember } from 'sanity';

export const richTextBlock = defineArrayMember({
	type: 'block',
	styles: [
		{ title: 'Bekezdés', value: 'normal' },
		{ title: 'Alcím', value: 'h3' },
	],
	lists: [{ title: 'Felsorolás', value: 'bullet' }],
	marks: {
		decorators: [{ title: 'Félkövér', value: 'strong' }],
		annotations: [],
	},
});
