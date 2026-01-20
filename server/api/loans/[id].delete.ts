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

    const deleted = await loanService.deleteLoan(Number(id))

    if (!deleted) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Prêt non trouvé',
      })
    }

    return {
      success: true,
      message: 'Prêt supprimé avec succès',
    }
  } catch (error: any) {
    console.error('Erreur lors de la suppression du prêt:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la suppression du prêt',
    })
  }
})
