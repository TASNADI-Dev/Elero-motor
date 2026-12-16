// Sanity document types for the legal pages (currently the privacy policy), a single document in the Studio.
import { defineField, defineType } from 'sanity';
import { DocumentTextIcon } from '@sanity/icons/DocumentText';
import { legalTextBlock } from './fields/legal-text-block';

const legalDocumentFields = (titleExample: string) => [
	defineField({
		name: 'title',
		title: 'Cím',
		type: 'string',
		description: `Az oldal fő címe (pl. „${titleExample}”).`,
		validation: (rule) => rule.required().error('A cím kitöltése kötelező.'),
	}),
	defineField({
		name: 'updatedAt',
		title: 'Utolsó frissítés',
		type: 'date',
		description: 'A dokumentum utolsó módosításának dátuma. Az oldal tetején jelenik meg.',
		options: { dateFormat: 'YYYY. MM. DD.' },
	}),
	defineField({
		name: 'effectiveFrom',
		title: 'Hatályba lépés dátuma',
		type: 'date',
		description: 'Nem kötelező. Ha kitölti, az oldal tetején az utolsó frissítés mellett jelenik meg.',
		options: { dateFormat: 'YYYY. MM. DD.' },
	}),
	defineField({
		name: 'body',
		title: 'Szöveg',
		type: 'array',
		description: 'A dokumentum teljes szövege. A fejezetcímeket a „Címsor” stílussal formázza.',
		of: [legalTextBlock],
		validation: (rule) => rule.required().min(1).error('A szöveg kitöltése kötelező.'),
	}),
];

export const privacyPolicy = defineType({
	name: 'privacyPolicy',
	title: 'Adatvédelmi tájékoztató',
	type: 'document',
	icon: DocumentTextIcon,
	fields: legalDocumentFields('Adatvédelmi tájékoztató'),
	preview: { select: { title: 'title' } },
});
