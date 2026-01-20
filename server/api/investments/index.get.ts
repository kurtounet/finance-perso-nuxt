import investmentService from './investment.service'

export default defineEventHandler(async event => {
  try {
    const query = getQuery(event)
    // You can use the query object to filter the results
    const investments = await investmentService.getAllInvestments()
    return {
      success: true,
      data: investments,
    }
  } catch (error: any) {
    console.error('Erreur lors de la récupération des investissements:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la récupération des investissements',
    })
  }
})
