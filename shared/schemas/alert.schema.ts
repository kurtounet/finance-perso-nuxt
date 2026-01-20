import { z } from 'zod'

export const alertSchema = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string(),
  category: z.number(),
  threshold: z.number(),
  condition: z.string(),
  priority: z.string(),
  frequency: z.string(),
  type: z.enum(['checking', 'savings', 'credit']),
  active: z.boolean(),
  createdAt: z.string().optional(),
})

export const insertAlertSchema = alertSchema.omit({ id: true, createdAt: true })
export const updateAlertSchema = insertAlertSchema.partial()
