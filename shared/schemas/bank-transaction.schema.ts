import { z } from 'zod'

export const bankTransactionSchema = z.object({
  accountId: z.number().optional(),
  accountingDate: z.string().optional(),
  simplifiedLabel: z.string().optional(),
  operationLabel: z.string().optional(),
  reference: z.string().optional(),
  additionalInfo: z.string().optional(),
  operationType: z.string().optional(),
  category: z.string().optional(),
  subCategory: z.string().optional(),
  debit: z.number().optional(),
  credit: z.number().optional(),
  operationDate: z.string().optional(),
  valueDate: z.string().optional(),
  operationPointing: z.boolean().optional(),
})
export const insertBankTransactionSchema = bankTransactionSchema
export const updateBankTransactionSchema = insertBankTransactionSchema.partial()
