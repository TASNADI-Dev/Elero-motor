// Shared rich text block limited to plain paragraphs with bold text, used for long descriptions.
import { defineArrayMember } from 'sanity';

export const paragraphBlock = defineArrayMember({
	type: 'block',
	styles: [{ title: 'Bekezdés', value: 'normal' }],
	lists: [],
	marks: {
		decorators: [{ title: 'Félkövér', value: 'strong' }],
		annotations: [],
	},
});
