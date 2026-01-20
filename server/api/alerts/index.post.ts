import alertService from './alert.service'
import { insertAlertSchema } from '../../../shared/schemas/alert.schema'

export default defineEventHandler(async event => {
  try {
    const body = await readBody(event)

    // Validate body with Zod schema
    const validation = insertAlertSchema.safeParse(body)
    if (!validation.success) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid data',
        data: validation.error.errors,
      })
    }

    const newAlert = await alertService.createAlert(validation.data as any)

    return {
      success: true,
      data: newAlert,
      message: 'Alerte créée avec succès',
    }
  } catch (error: any) {
    console.error("Erreur lors de la création de l'alerte:", error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || "Erreur lors de la création de l'alerte",
    })
  }
})
