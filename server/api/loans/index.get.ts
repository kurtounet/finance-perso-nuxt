import loanService from './loan.service'

export default defineEventHandler(async event => {
  try {
    const query = getQuery(event)
    // You can use the query object to filter the results
    const loans = await loanService.getAllLoans()
    return {
      success: true,
      data: loans,
    }
  } catch (error: any) {
    console.error('Erreur lors de la récupération des prêts:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la récupération des prêts',
    })
  }
})
