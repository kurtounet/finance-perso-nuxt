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

    const deleted = await budgetService.deleteBudget(Number(id))

    if (!deleted) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Budget non trouvé',
      })
    }

    return {
      success: true,
      message: 'Budget supprimé avec succès',
    }
  } catch (error: any) {
    console.error('Erreur lors de la suppression du budget:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la suppression du budget',
    })
  }
})
