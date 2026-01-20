import { z } from 'zod'

export const userSchema = z.object({
  id: z.number(),
  username: z.string(),
  role: z.enum(['admin', 'user']).optional(),
  email: z.string().email(),
  password: z.string(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
})

export const insertUserSchema = userSchema.omit({ id: true, createdAt: true, updatedAt: true })
export const updateUserSchema = insertUserSchema.partial()
