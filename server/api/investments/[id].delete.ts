import investmentService from './investment.service'

export default defineEventHandler(async event => {
  try {
    const id = getRouterParam(event, 'id')

    if (!id || isNaN(Number(id))) {
      throw createError({
        statusCode: 400,
        statusMessage: 'ID invalide',
      })
    }

    const deleted = await investmentService.deleteInvestment(Number(id))

    if (!deleted) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Investissement non trouvé',
      })
    }

    return {
      success: true,
      message: 'Investissement supprimé avec succès',
    }
  } catch (error: any) {
    console.error("Erreur lors de la suppression de l'investissement:", error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || "Erreur lors de la suppression de l'investissement",
    })
  }
})
