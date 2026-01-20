import { z } from 'zod'

export const operationTypeSchema = z.object({
  id: z.number(),
  label: z.string(),
})

export const insertOperationTypeSchema = operationTypeSchema.omit({ id: true })
export const updateOperationTypeSchema = insertOperationTypeSchema.partial()
