import loanService from './loan.service'

export default defineEventHandler(async event => {
  try {
    const id = getRouterParam(event, 'id')

    if (!id || isNaN(Number(id))) {
      throw createError({
        statusCode: 400,
        statusMessage: 'ID invalide',
      })
    }

    const loan = await loanService.getLoanById(Number(id))

    if (!loan) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Prêt non trouvé',
      })
    }

    return {
      success: true,
      data: loan,
    }
  } catch (error: any) {
    console.error('Erreur lors de la récupération du prêt:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la récupération du prêt',
    })
  }
})
