import bankTransactionService from './bank-transaction.service'

export default defineEventHandler(async event => {
  try {
    // const query = getQuery(event)
    // You can use the query object to filter the results
    const categories = await bankTransactionService.getAllCategories()
    return {
      success: true,
      data: categories,
    }
  } catch (error: any) {
    console.error('Erreur lors de la récupération des categories:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la récupération des categories',
    })
  }
})
