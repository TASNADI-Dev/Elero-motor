// Studio sidebar structure: drag-and-drop product lists per category, the single privacy policy document, other types as usual.
import type { ListItem, StructureResolver } from 'sanity/structure';
import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list';
import { DocumentTextIcon } from '@sanity/icons/DocumentText';
import { AddIcon } from '@sanity/icons/Add';

// Product templates that prefill the hidden "category" field, so editors never choose it by hand.
export const productTemplates = [
	{ id: 'product-motors', title: 'Motor', schemaType: 'product', value: { category: 'motors' } },
	{ id: 'product-controls', title: 'Vezérlés', schemaType: 'product', value: { category: 'controls' } },
];

// "Create" menu item of a product list: opens a new product from the list's own template.
const createFromTemplate = (S: Parameters<StructureResolver>[0], title: string, templateId: string) =>
	S.menuItem()
		.title(title)
		.icon(AddIcon)
		.showAsAction(true)
		.intent({ type: 'create', params: { type: 'product', template: templateId } })
		.serialize();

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
				createIntent: false,
				menuItems: [createFromTemplate(S, 'Új motor', 'product-motors')],
				S,
				context,
			}), 'Motorok'),
			withPaneTitle(orderableDocumentListDeskItem({
				type: 'product',
				id: 'orderable-controls',
				title: 'Vezérlések',
				filter: 'category == $category',
				params: { category: 'controls' },
				createIntent: false,
				menuItems: [createFromTemplate(S, 'Új vezérlés', 'product-controls')],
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
