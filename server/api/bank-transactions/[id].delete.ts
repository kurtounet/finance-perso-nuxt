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

    const deleted = await bankTransactionService.deleteTransaction(Number(id))

    if (!deleted) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Transaction non trouvée',
      })
    }

    return {
      success: true,
      message: 'Transaction supprimée avec succès',
    }
  } catch (error: any) {
    console.error('Erreur lors de la suppression de la transaction:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la suppression de la transaction',
    })
  }
})
