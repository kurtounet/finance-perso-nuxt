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

    const deleted = await userService.deleteUser(Number(id))

    if (!deleted) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Utilisateur non trouvé',
      })
    }

    return {
      success: true,
      message: 'Utilisateur supprimé avec succès',
    }
  } catch (error: any) {
    console.error("Erreur lors de la suppression de l'utilisateur:", error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || "Erreur lors de la suppression de l'utilisateur",
    })
  }
})
