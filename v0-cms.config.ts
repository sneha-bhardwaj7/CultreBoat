import { z } from 'zod'
import { defaultSchema, defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    projects: defineCollection({
      label: 'Selected projects',
      schema: defaultSchema.extend({
        category: z.string().min(1),
        alt: fields.textarea(),
      }),
    }),
  },
})
