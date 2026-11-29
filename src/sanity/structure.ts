import type {StructureResolver} from 'sanity/structure'

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Resume / CV')
        .id('resume')
        .child(
          S.document()
            .schemaType('resume')
            .documentId('resume')
            .title('Resume / CV')
        ),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (listItem) => listItem.getId() !== 'resume'
      ),
    ])
