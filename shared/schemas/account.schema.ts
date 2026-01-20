import { z } from 'zod'

export const accountSchema = z.object({
  id: z.number(),
  userId: z.number(),
  name: z.string(),
  type: z.enum(['checking', 'savings', 'credit']),
  balance: z.number(),
  currency: z.string().length(3),
  createdAt: z.string().optional(),
})

export const insertAccountSchema = accountSchema.omit({ id: true, createdAt: true })
export const updateAccountSchema = insertAccountSchema.partial()
