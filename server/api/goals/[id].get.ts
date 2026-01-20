import goalService from './goal.service'

export default defineEventHandler(async event => {
  try {
    const id = getRouterParam(event, 'id')

    if (!id || isNaN(Number(id))) {
      throw createError({
        statusCode: 400,
        statusMessage: 'ID invalide',
      })
    }

    const goal = await goalService.getGoalById(Number(id))

    if (!goal) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Objectif non trouvé',
      })
    }

    return {
      success: true,
      data: goal,
    }
  } catch (error: any) {
    console.error("Erreur lors de la récupération de l'objectif:", error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || "Erreur lors de la récupération de l'objectif",
    })
  }
})
