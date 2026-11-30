// Shared optional alt text sub-field for every Sanity image (Hungarian).
import { defineField } from 'sanity';

export const altTextField = defineField({
	name: 'alt',
	title: 'Alternatív szöveg',
	type: 'string',
	description: 'Röviden írja le, mit mutat a kép (pl. „Hotel Kameha Grand esti homlokzata”). Ne kezdje „kép”-pel.',
});
