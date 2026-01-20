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

    const deleted = await goalService.deleteGoal(Number(id))

    if (!deleted) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Objectif non trouvé',
      })
    }

    return {
      success: true,
      message: 'Objectif supprimé avec succès',
    }
  } catch (error: any) {
    console.error("Erreur lors de la suppression de l'objectif:", error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || "Erreur lors de la suppression de l'objectif",
    })
  }
})
