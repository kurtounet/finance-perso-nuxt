import operationTypeService from './operation-type.service'

export default defineEventHandler(async event => {
  try {
    const id = getRouterParam(event, 'id')

    if (!id || isNaN(Number(id))) {
      throw createError({
        statusCode: 400,
        statusMessage: 'ID invalide',
      })
    }

    const deleted = await operationTypeService.deleteOperationType(Number(id))

    if (!deleted) {
      throw createError({
        statusCode: 404,
        statusMessage: "Type d'opération non trouvé",
      })
    }

    return {
      success: true,
      message: "Type d'opération supprimé avec succès",
    }
  } catch (error: any) {
    console.error("Erreur lors de la suppression du type d'opération:", error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || "Erreur lors de la suppression du type d'opération",
    })
  }
})
