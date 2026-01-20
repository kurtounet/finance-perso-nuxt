import accountService from './account.service'

export default defineEventHandler(async event => {
  try {
    const id = getRouterParam(event, 'id')

    if (!id || isNaN(Number(id))) {
      throw createError({
        statusCode: 400,
        statusMessage: 'ID invalide',
      })
    }

    const deleted = await accountService.deleteAccount(Number(id))

    if (!deleted) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Compte non trouvé',
      })
    }

    return {
      success: true,
      message: 'Compte supprimé avec succès',
    }
  } catch (error: any) {
    console.error('Erreur lors de la suppression du compte:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la suppression du compte',
    })
  }
})
