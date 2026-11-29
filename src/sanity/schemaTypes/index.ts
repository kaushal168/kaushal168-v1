import { type SchemaTypeDefinition } from 'sanity'
import { postType } from './postType'
import { resumeType } from './resumeType'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [postType, resumeType],
}
