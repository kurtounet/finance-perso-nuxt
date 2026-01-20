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

    const investment = await investmentService.getInvestmentById(Number(id))

    if (!investment) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Investissement non trouvé',
      })
    }

    return {
      success: true,
      data: investment,
    }
  } catch (error: any) {
    console.error("Erreur lors de la récupération de l'investissement:", error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || "Erreur lors de la récupération de l'investissement",
    })
  }
})
