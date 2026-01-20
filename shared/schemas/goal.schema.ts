import { z } from 'zod'

export const goalSchema = z.object({
  id: z.number(),
  userId: z.number(),
  name: z.string(),
  targetAmount: z.number(),
  currentAmount: z.number().optional(),
  dueDate: z.string(),
})

export const insertGoalSchema = goalSchema.omit({ id: true })
export const updateGoalSchema = insertGoalSchema.partial()
