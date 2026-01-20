import transactionService from './transaction.service'
import { insertTransactiontSchema } from '../../../shared/types/db'

export default defineEventHandler(async event => {
  try {
    const body = await readBody(event)

    // Validate body with Zod schema
    const validation = insertTransactiontSchema.safeParse(body)
    if (!validation.success) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid data',
        data: validation.error.message,
      })
    }

    const newTransaction = await transactionService.createTransaction(validation.data as any)

    return {
      success: true,
      data: newTransaction,
      message: 'Transaction créée avec succès',
    }
  } catch (error: any) {
    console.error('Erreur lors de la création de la transaction:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la création de la transaction',
    })
  }
})
