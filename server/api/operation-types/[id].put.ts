import operationTypeService from './operation-type.service'
import { insertOperationTypeSchema } from '../../../shared/schemas/operation-type.schema'

export default defineEventHandler(async event => {
  try {
    const id = getRouterParam(event, 'id')
    const body = await readBody(event)

    if (!id || isNaN(Number(id))) {
      throw createError({
        statusCode: 400,
        statusMessage: 'ID invalide',
      })
    }

    // Validate body with Zod schema
    const validation = insertOperationTypeSchema.safeParse(body)
    if (!validation.success) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid data',
        data: validation.error.errors,
      })
    }

    const updatedOperationType = await operationTypeService.updateOperationType(
      Number(id),
      validation.data as any
    )

    return {
      success: true,
      data: updatedOperationType,
      message: "Type d'opération mis à jour avec succès",
    }
  } catch (error: any) {
    console.error("Erreur lors de la mise à jour du type d'opération:", error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || "Erreur lors de la mise à jour du type d'opération",
    })
  }
})
