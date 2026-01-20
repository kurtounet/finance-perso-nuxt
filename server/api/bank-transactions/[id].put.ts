import bankTransactionService from './bank-transaction.service'
import { insertBankTransactionSchema } from '../../../shared/schemas/bank-transaction.schema'

export default defineEventHandler(async event => {
  try {
    const id = getRouterParam(event, 'id')
    const body = await readBody(event)

    if (!id || isNaN(Number(id))) {
      throw createError({
        statusCode: 400,
        statusMessage: 'ID invalide',
      })
    }

    // Validate body with Zod schema
    const validation = insertBankTransactionSchema.safeParse(body)
    if (!validation.success) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid data',
        data: validation.error.errors,
      })
    }

    const updatedTransaction = await bankTransactionService.updateTransaction(
      Number(id),
      validation.data as any
    )

    return {
      success: true,
      data: updatedTransaction,
      message: 'Transaction mise à jour avec succès',
    }
  } catch (error: any) {
    console.error('Erreur lors de la mise à jour de la transaction:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la mise à jour de la transaction',
    })
  }
})
