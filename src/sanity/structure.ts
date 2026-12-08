// Studio sidebar structure: drag-and-drop product lists per category, other types as usual.
import type { StructureResolver } from 'sanity/structure';
import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list';

export const structure: StructureResolver = (S, context) =>
	S.list()
		.title('Tartalom')
		.items([
			orderableDocumentListDeskItem({
				type: 'product',
				id: 'orderable-motors',
				title: 'Motorok',
				filter: 'category == $category',
				params: { category: 'motors' },
				S,
				context,
			}),
			orderableDocumentListDeskItem({
				type: 'product',
				id: 'orderable-controls',
				title: 'Vezérlések',
				filter: 'category == $category',
				params: { category: 'controls' },
				S,
				context,
			}),
			S.divider(),
			...S.documentTypeListItems().filter((item) => item.getId() !== 'product'),
		]);
