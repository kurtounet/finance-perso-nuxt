import goalService from './goal.service'
import { insertGoalSchema } from '../../../shared/schemas/goal.schema'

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
    const validation = insertGoalSchema.safeParse(body)
    if (!validation.success) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid data',
        data: validation.error.errors,
      })
    }

    const updatedGoal = await goalService.updateGoal(Number(id), validation.data as any)

    return {
      success: true,
      data: updatedGoal,
      message: 'Objectif mis à jour avec succès',
    }
  } catch (error: any) {
    console.error("Erreur lors de la mise à jour de l'objectif:", error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || "Erreur lors de la mise à jour de l'objectif",
    })
  }
})
