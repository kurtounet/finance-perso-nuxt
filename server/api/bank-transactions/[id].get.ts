import bankTransactionService from './bank-transaction.service'

export default defineEventHandler(async event => {
  try {
    const id = getRouterParam(event, 'id')

    if (!id || isNaN(Number(id))) {
      throw createError({
        statusCode: 400,
        statusMessage: 'ID invalide',
      })
    }

    const transaction = await bankTransactionService.getTransactionById(Number(id))

    if (!transaction) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Transaction non trouvée',
      })
    }

    return {
      success: true,
      data: transaction,
    }
  } catch (error: any) {
    console.error('Erreur lors de la récupération de la transaction:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la récupération de la transaction',
    })
  }
})
