import { z } from 'zod'

export const transactionSchema = z.object({
  id: z.number(),
  accountingDate: z.string(),
  accountId: z.number(),
  categoryId: z.number().nullable(),
  simplifiedLabel: z.string().optional().nullable(),
  reference: z.string().optional().nullable(),
  additionalInfo: z.string().optional().nullable(),
  operationTypeId: z.number().optional().nullable(),
  type: z.string().optional().nullable(),
  // subCategoryId: z.number().nullable(),
  amount: z.string(),
  operationDate: z.string(),
  valueDate: z.string(),
  operationPointing: z.number().optional(),
  recurring: z.number().optional(),
  // type: z.enum(['income', 'expense']),
  // New fields
})
/*
export const insertTransactionSchema = transactionSchema.omit({ id: true })
export const updateTransactionSchema = insertTransactionSchema.partial()

export type InsertTransactionSchema = z.infer<typeof insertTransactionSchema>
export type UpdateTransaction = z.infer<typeof updateTransactionSchema>
*/
