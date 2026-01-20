import budgetService from './budget.service'
import { insertBudgetSchema } from '../../../shared/schemas/budget.schema'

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
    const validation = insertBudgetSchema.safeParse(body)
    if (!validation.success) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid data',
        data: validation.error.errors,
      })
    }

    const updatedBudget = await budgetService.updateBudget(Number(id), validation.data as any)

    return {
      success: true,
      data: updatedBudget,
      message: 'Budget mis à jour avec succès',
    }
  } catch (error: any) {
    console.error('Erreur lors de la mise à jour du budget:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la mise à jour du budget',
    })
  }
})
