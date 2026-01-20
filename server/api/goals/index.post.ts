import goalService from './goal.service'
import { insertGoalSchema } from '../../../shared/schemas/goal.schema'

export default defineEventHandler(async event => {
  try {
    const body = await readBody(event)

    // Validate body with Zod schema
    const validation = insertGoalSchema.safeParse(body)
    if (!validation.success) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid data',
        data: validation.error.errors,
      })
    }

    const newGoal = await goalService.createGoal(validation.data as any)

    return {
      success: true,
      data: newGoal,
      message: 'Objectif créé avec succès',
    }
  } catch (error: any) {
    console.error("Erreur lors de la création de l'objectif:", error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || "Erreur lors de la création de l'objectif",
    })
  }
})
