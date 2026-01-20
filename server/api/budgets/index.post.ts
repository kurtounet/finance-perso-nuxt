import budgetService from './budget.service'
import { insertBudgetSchema } from '../../../shared/schemas/budget.schema'

export default defineEventHandler(async event => {
  try {
    const body = await readBody(event)

    // Validate body with Zod schema
    const validation = insertBudgetSchema.safeParse(body)
    if (!validation.success) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid data',
        data: validation.error.errors,
      })
    }

    const newBudget = await budgetService.createBudget(validation.data as any)

    return {
      success: true,
      data: newBudget,
      message: 'Budget créé avec succès',
    }
  } catch (error: any) {
    console.error('Erreur lors de la création du budget:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la création du budget',
    })
  }
})
