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

    const alert = await alertService.getAlertById(Number(id))

    if (!alert) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Alerte non trouvée',
      })
    }

    return {
      success: true,
      data: alert,
    }
  } catch (error: any) {
    console.error("Erreur lors de la récupération de l'alerte:", error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || "Erreur lors de la récupération de l'alerte",
    })
  }
})
