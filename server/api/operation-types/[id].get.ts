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

    const operationType = await operationTypeService.getOperationTypeById(Number(id))

    if (!operationType) {
      throw createError({
        statusCode: 404,
        statusMessage: "Type d'opération non trouvé",
      })
    }

    return {
      success: true,
      data: operationType,
    }
  } catch (error: any) {
    console.error("Erreur lors de la récupération du type d'opération:", error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || "Erreur lors de la récupération du type d'opération",
    })
  }
})
