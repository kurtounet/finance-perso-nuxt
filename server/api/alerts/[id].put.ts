import { insertAlertSchema } from '~~/shared/schemas/alert.schema'
import alertService from './alert.service'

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
    const validation = insertAlertSchema.safeParse(body)
    if (!validation.success) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid data',
        data: validation.error.errors,
      })
    }

    const updatedAlert = await alertService.updateAlert(Number(id), validation.data as any)

    return {
      success: true,
      data: updatedAlert,
      message: 'Alerte mise à jour avec succès',
    }
  } catch (error: any) {
    console.error("Erreur lors de la mise à jour de l'alerte:", error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || "Erreur lors de la mise à jour de l'alerte",
    })
  }
})
