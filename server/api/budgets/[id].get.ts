import budgetService from './budget.service'

export default defineEventHandler(async event => {
  try {
    const id = getRouterParam(event, 'id')

    if (!id || isNaN(Number(id))) {
      throw createError({
        statusCode: 400,
        statusMessage: 'ID invalide',
      })
    }

    const budget = await budgetService.getBudgetById(Number(id))

    if (!budget) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Budget non trouvé',
      })
    }

    return {
      success: true,
      data: budget,
    }
  } catch (error: any) {
    console.error('Erreur lors de la récupération du budget:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la récupération du budget',
    })
  }
})
