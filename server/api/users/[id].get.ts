import userService from './user.service'

export default defineEventHandler(async event => {
  try {
    const id = getRouterParam(event, 'id')

    if (!id || isNaN(Number(id))) {
      throw createError({
        statusCode: 400,
        statusMessage: 'ID invalide',
      })
    }

    const user = await userService.getUserById(Number(id))

    if (!user) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Utilisateur non trouvé',
      })
    }

    return {
      success: true,
      data: user,
    }
  } catch (error: any) {
    console.error("Erreur lors de la récupération de l'utilisateur:", error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || "Erreur lors de la récupération de l'utilisateur",
    })
  }
})
