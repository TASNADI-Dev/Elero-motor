// Studio sidebar structure: drag-and-drop product lists per category, the single privacy policy document, other types as usual.
import type { ListItem, StructureResolver } from 'sanity/structure';
import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list';
import { DocumentTextIcon } from '@sanity/icons/DocumentText';

// Single-document types: opened directly instead of listed, and hidden from the default type list.
export const legalDocumentTypes = ['privacyPolicy'];

// Plural sidebar labels for the remaining document types (schema titles stay singular).
const pluralTitles: Record<string, string> = { projectReference: 'Referenciák', video: 'Videók', partner: 'Partnerek' };

// The plugin's list pane falls back to the singular schema title, so set the plural pane title explicitly.
const withPaneTitle = (listItem: ReturnType<typeof orderableDocumentListDeskItem>, title: string): ListItem =>
	({ ...listItem, child: { ...(listItem as { child: object }).child, title } }) as ListItem;

export const structure: StructureResolver = (S, context) =>
	S.list()
		.title('Tartalom')
		.items([
			withPaneTitle(orderableDocumentListDeskItem({
				type: 'product',
				id: 'orderable-motors',
				title: 'Motorok',
				filter: 'category == $category',
				params: { category: 'motors' },
				S,
				context,
			}), 'Motorok'),
			withPaneTitle(orderableDocumentListDeskItem({
				type: 'product',
				id: 'orderable-controls',
				title: 'Vezérlések',
				filter: 'category == $category',
				params: { category: 'controls' },
				S,
				context,
			}), 'Vezérlések'),
			S.divider(),
			S.listItem()
				.title('Adatvédelmi tájékoztató')
				.icon(DocumentTextIcon)
				.child(S.document().schemaType('privacyPolicy').documentId('privacyPolicy').title('Adatvédelmi tájékoztató')),
			S.divider(),
			...S.documentTypeListItems()
				.filter((item) => item.getId() !== 'product' && !legalDocumentTypes.includes(item.getId() ?? ''))
				.map((item) => {
					const title = pluralTitles[item.getId() ?? ''];
					return title ? item.title(title) : item;
				}),
		]);
