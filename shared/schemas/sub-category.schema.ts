import { z } from 'zod'

export const subCategorySchema = z.object({
  id: z.number(),
  categoryId: z.number(),
  name: z.string(),
})

export const insertSubCategorySchema = subCategorySchema.omit({ id: true })
export const updateSubCategorySchema = insertSubCategorySchema.partial()
