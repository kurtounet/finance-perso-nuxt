import { z } from 'zod'

export const categorySchema = z.object({
  id: z.number(),
  name: z.string(),
  userId: z.number(),
  type: z.enum(['income', 'expense']),
  color: z.string().default('#000000'),
  icon: z.string().default('').nullable(),
  parentId: z.number().nullable(),
})

export const insertCategorySchema = categorySchema.omit({ id: true })
export const updateCategorySchema = insertCategorySchema.partial()
