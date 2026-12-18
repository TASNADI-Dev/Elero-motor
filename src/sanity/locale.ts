// Hungarian translations for Studio texts that the @sanity/locale-hu-hu package leaves in English,
// plus the wording override that calls a draft "vázlat" instead of "piszkozat".
import { defineLocaleResourceBundle } from 'sanity';

const locale = 'hu-HU';

const structure = defineLocaleResourceBundle({
	locale,
	namespace: 'structure',
	resources: {
		'banners.published.see-draft.action': 'Vázlat megtekintése',
		'banners.published.see-draft.text': 'Ez egy közzétett dokumentum. A szerkesztéshez váltson a vázlatokra.',
		'document.singleton.details': 'Ez egy egyedi dokumentum, azonosítója: "{{documentGroupId}}"',
		'document.singleton.label': 'Egyedi dokumentum',
		'panes.resolving.finding-document-message': 'A dokumentum keresése a struktúrában…',
		'banners.live-edit-draft-banner.discard.tooltip': 'Vázlat elvetése',
		'banners.live-edit-draft-banner.text': 'A(z) <strong>{{schemaType}}</strong> típusnál engedélyezve van a <code>liveEdit</code>, de ennek a dokumentumnak létezik egy vázlat változata. A valós idejű szerkesztés folytatásához közzé kell tenni vagy el kell vetni a vázlatot.',
		'banners.obsolete-draft.actions.compare-draft.tooltip': 'A közzétett dokumentum nem létezik, ezért ez a vázlat nem hasonlítható össze.',
		'events.open.draft': 'A <VersionBadge>vázlat</VersionBadge> dokumentum megnyitása',
	},
});

const studio = defineLocaleResourceBundle({
	locale,
	namespace: 'studio',
	resources: {
		'asset-source.dialog.default-title_image': 'Kép kiválasztása',
		'asset-sources.common.warning.file-already-exist.title': 'A(z) "{{filename}}" fájl már létezik',
		'asset-sources.common.warning.file-already-exist.description': 'A forrásban található meglévő fájlt használjuk.',
		'inputs.array.action.show-all-items_one': '1 elem megjelenítése',
		'inputs.array.action.show-all-items_other': 'Mind a(z) {{count}} elem megjelenítése',
		'inputs.array.action.show-fewer-items': 'Kevesebb elem megjelenítése',
		'inputs.array.error.cannot-resolve-initial-value-description': 'A kezdőérték nem határozható meg a(z) {{schemaTypeTitle}} típushoz: {{errorMessage}}.',
		'document-group.delete.confirm-button.text': 'Törlés',
		'document-group.deselect-all': 'Kijelölés megszüntetése',
		'document-group.flyout.audience.detail.edited': 'szerkesztve: {{date}}',
		'document-group.flyout.audience.detail.no-date-set': 'nincs dátum megadva',
		'document-group.flyout.audience.detail.unpublished-edits': 'nem közzétett módosítások',
		'document-group.flyout.audience.lead.not-published-yet': 'Még nincs közzétéve',
		'document-group.flyout.audience.lead.published': 'Közzétéve: {{date}}',
		'document-group.flyout.audience.lead.unpublished-edits': 'Nem közzétett módosítások',
		'document-group.flyout.audience.lead.updated': 'Frissítve: {{date}}',
		'document-group.flyout.avatars.one': '{{displayName}} szerkeszti',
		'document-group.flyout.avatars.other_one': '{{displayName}} és még {{count}} felhasználó szerkeszti',
		'document-group.flyout.avatars.other_other': '{{displayName}} és még {{count}} felhasználó szerkeszti',
		'document-group.flyout.footer.hidden-count.aria-label_one': 'még {{count}}',
		'document-group.flyout.footer.hidden-count.aria-label_other': 'még {{count}}',
		'document-group.flyout.manage-all-versions': 'Összes verzió kezelése',
		'document-group.flyout.title': 'Verziók',
		'document-group.marks.label_one': '{{count}} verzió',
		'document-group.marks.label_other': '{{count}} verzió',
		'document-group.status.more_one': 'és még {{count}} verzió',
		'document-group.status.more_other': 'és még {{count}} verzió',
		'document-group.version.served': 'Kiszolgálva',
		'document-group.version.served-instead': 'Helyette kiszolgálva',
		'document-group.version.served.tooltip': 'A kiválasztott nézetnek megfelelő látogató ezt a verziót látja.',
		'relative-time.compact.days-ago_one': '{{count}} napja',
		'relative-time.compact.days-ago_other': '{{count}} napja',
		'navbar.filter.no-matches': 'Nincs találat erre: "{{filter}}"',
		'incoming-references.close-button-aria-label': 'Bejövő hivatkozások bezárása',
		'common.reconnecting.toast.description': 'A dokumentumok csak olvashatók, amíg a kapcsolat helyre nem áll.',
		'changes.from-reference.reference': 'Hivatkozás',
		'perspective.action.clear': 'Kijelölés törlése',
		'release.chip.global.drafts': 'Vázlatok',
		'release.chip.tooltip.draft-disabled.live-edit': 'Ez a dokumentum élő szerkesztési módban van, a vázlatok le vannak tiltva',
		'release.navbar.drafts': 'Vázlatok',
		'timeline.operation.draft-discarded': 'Vázlat elvetve',
		'timeline.operation.draft-discarded_timestamp': 'Vázlat elvetve: {{timestamp, datetime}}',
	},
});

const validation = defineLocaleResourceBundle({
	locale,
	namespace: 'validation',
	resources: {
		'object.asset-not-accepted': 'A(z) "{{mimeType}}" fájltípus nem elfogadott',
		'object.asset-not-accepted_file': 'A(z) "{{mimeType}}" fájltípus nem elfogadott',
		'object.asset-not-accepted_image': 'A(z) "{{mimeType}}" képtípus nem elfogadott',
		'object.reference-target-type-mismatch': 'A hivatkozott dokumentum típusa "{{actualType}}", az elfogadott típusok: {{allowedTypes}}',
	},
});

const comments = defineLocaleResourceBundle({
	locale,
	namespace: 'comments',
	resources: {
		'list-item.origin.draft': 'Vázlatból',
	},
});

const releases = defineLocaleResourceBundle({
	locale,
	namespace: 'releases',
	resources: {
		'action.drafts': 'Ütemezett vázlatok',
		'discard-version-dialog.header-draft': 'Elveti a vázlatot?',
		'discard-version-dialog.title-draft': 'Vázlat elvetése',
		'no-paused-release': 'Nincsenek szüneteltetett ütemezett vázlatok',
		'no-scheduled-drafts': 'Nincsenek ütemezett vázlatok',
		'passed-intended-publish-date-draft': 'Ez a vázlat túllépte a tervezett közzétételi dátumát',
		'publish-dialog.confirm-publish.update-drafts-checkbox': 'Meglévő vázlatok frissítése',
		'publish-dialog.confirm-publish.update-drafts-description_one': '{{draftDocumentsLength}} dokumentum meglévő vázlata el lesz vetve, hogy a vázlatok megfeleljenek a közzétett release-nek. A közzé nem tett vázlat módosítások elvesznek.',
		'publish-dialog.confirm-publish.update-drafts-description_other': '{{draftDocumentsLength}} dokumentum meglévő vázlatai el lesznek vetve, hogy a vázlatok megfeleljenek a közzétett release-nek. A közzé nem tett vázlat módosítások elvesznek.',
		'toast.publish.update-drafts-error': 'A release közzé lett téve, de a meglévő vázlatokat nem sikerült frissíteni: {{error}}',
		'unpublish-dialog.description.to-draft': 'Ez a dokumentumot a <Label>{{title}}</Label> kiadás részeként visszavonja a közzétételből, és vázlatot hoz létre, ha a kiadás időpontjában nem létezik vázlat.',
	},
});

const tasks = defineLocaleResourceBundle({
	locale,
	namespace: 'tasks',
	resources: {
		'panel.drafts.title': 'Vázlatok',
	},
});

export const huLocaleOverrides = [structure, studio, validation, comments, releases, tasks];
