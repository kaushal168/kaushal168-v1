import { defineField, defineType } from 'sanity'

export const resumeType = defineType({
  name: 'resume',
  title: 'Resume / CV',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Label',
      type: 'string',
      description: 'Internal label (e.g., "Kaushal Baid — Resume 2026")',
      initialValue: 'Kaushal Baid — Resume',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'file',
      title: 'Resume PDF',
      type: 'file',
      options: {
        accept: 'application/pdf',
      },
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      updatedAt: '_updatedAt',
    },
    prepare({ title, updatedAt }) {
      const dateStr = updatedAt
        ? new Date(updatedAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })
        : 'Not published yet'
      return {
        title: title || 'Resume / CV',
        subtitle: `Last updated: ${dateStr}`,
      }
    },
  },
})
