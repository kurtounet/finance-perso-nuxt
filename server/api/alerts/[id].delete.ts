import alertService from './alert.service'

export default defineEventHandler(async event => {
  try {
    const id = getRouterParam(event, 'id')

    if (!id || isNaN(Number(id))) {
      throw createError({
        statusCode: 400,
        statusMessage: 'ID invalide',
      })
    }

    const deleted = await alertService.deleteAlert(Number(id))

    if (!deleted) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Alerte non trouvée',
      })
    }

    return {
      success: true,
      message: 'Alerte supprimée avec succès',
    }
  } catch (error: any) {
    console.error("Erreur lors de la suppression de l'alerte:", error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || "Erreur lors de la suppression de l'alerte",
    })
  }
})
