// Registry of all Sanity schema types used by the Studio.
import type { SchemaTypeDefinition } from 'sanity';
import { privacyPolicy } from './legal-document';
import { partner } from './partner';
import { product } from './product';
import { projectReference } from './project-reference';
import { video } from './video';

export const schemaTypes: SchemaTypeDefinition[] = [product, projectReference, video, partner, privacyPolicy];
