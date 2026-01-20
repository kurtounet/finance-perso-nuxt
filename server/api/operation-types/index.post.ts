import operationTypeService from './operation-type.service'
import { insertOperationTypeSchema } from '../../../shared/schemas/operation-type.schema'

export default defineEventHandler(async event => {
  try {
    const body = await readBody(event)

    // Validate body with Zod schema
    const validation = insertOperationTypeSchema.safeParse(body)
    if (!validation.success) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid data',
        data: validation.error.errors,
      })
    }

    const newOperationType = await operationTypeService.createOperationType(validation.data as any)

    return {
      success: true,
      data: newOperationType,
      message: "Type d'opération créé avec succès",
    }
  } catch (error: any) {
    console.error("Erreur lors de la création du type d'opération:", error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || "Erreur lors de la création du type d'opération",
    })
  }
})
