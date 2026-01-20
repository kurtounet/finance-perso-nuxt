import bankTransactionService from './bank-transaction.service'
import { insertBankTransactionSchema } from '../../../shared/schemas/bank-transaction.schema'
export default defineEventHandler(async event => {
  try {
    const body = await readBody(event)

    // Validate body with Zod schema
    const validation = insertBankTransactionSchema.safeParse(body)
    if (!validation.success) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid data',
        data: validation.error.errors,
      })
    }

    const newTransaction: BankTransaction = await bankTransactionService.createTransaction(
      validation.data as any
    )

    return {
      success: true,
      data: newTransaction,
      message: 'Transaction créée avec succès',
    }
  } catch (error: any) {
    console.error('Erreur lors de la création de la bank transaction:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la création de la bank transaction',
    })
  }
})
