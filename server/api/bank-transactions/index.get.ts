import bankTransactionService from './bank-transaction.service'

export default defineEventHandler(async event => {
  try {
    const query = getQuery(event)
    // You can use the query object to filter the results
    const transactions = await bankTransactionService.getAllTransactions()
    return {
      success: true,
      data: transactions,
    }
  } catch (error: any) {
    console.error('Erreur lors de la récupération des transactions:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la récupération des transactions',
    })
  }
})
