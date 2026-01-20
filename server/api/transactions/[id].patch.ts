import transactionService from './transaction.service'
import { updateTransactionSchema } from '../../../shared/types/db'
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
    const validation = updateTransactionSchema.safeParse(body)
    if (!validation.success) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid data',
        data: validation.error.message,
      })
    }

    const updatedTransaction = await transactionService.updateTransaction(
      Number(id),
      validation.data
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
