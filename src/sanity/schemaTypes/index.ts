// Registry of all Sanity schema types used by the Studio.
import type { SchemaTypeDefinition } from 'sanity';
import { product } from './product';
import { projectReference } from './project-reference';

export const schemaTypes: SchemaTypeDefinition[] = [product, projectReference];
