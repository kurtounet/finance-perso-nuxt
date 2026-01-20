import { z } from 'zod'

export const budgetSchema = z.object({
  id: z.number(),
  userId: z.number(),
  name: z.string(),
  amount: z.number(),
  startDate: z.string(),
  endDate: z.string(),
  categoryId: z.number().nullable(),
})

export const insertBudgetSchema = budgetSchema.omit({ id: true })
export const updateBudgetSchema = insertBudgetSchema.partial()
