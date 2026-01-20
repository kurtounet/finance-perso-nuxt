import budgetService from './budget.service'

export default defineEventHandler(async event => {
  try {
    const query = getQuery(event)
    // You can use the query object to filter the results
    const budgets = await budgetService.getAllBudgets()
    return {
      success: true,
      data: budgets,
    }
  } catch (error: any) {
    console.error('Erreur lors de la récupération des budgets:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la récupération des budgets',
    })
  }
})
