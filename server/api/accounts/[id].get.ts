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

    const account = await accountService.getAccountById(Number(id))

    if (!account) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Compte non trouvé',
      })
    }

    return {
      success: true,
      data: account,
    }
  } catch (error: any) {
    console.error('Erreur lors de la récupération du compte:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la récupération du compte',
    })
  }
})
