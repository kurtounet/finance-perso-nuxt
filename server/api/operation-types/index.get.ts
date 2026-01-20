import operationTypeService from './operation-type.service'

export default defineEventHandler(async event => {
  try {
    const query = getQuery(event)
    // You can use the query object to filter the results
    const operationTypes = await operationTypeService.getAllOperationTypes()
    return {
      success: true,
      data: operationTypes,
    }
  } catch (error: any) {
    console.error("Erreur lors de la récupération des types d'opération:", error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || "Erreur lors de la récupération des types d'opération",
    })
  }
})
