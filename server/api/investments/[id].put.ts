import investmentService from './investment.service'
import { insertInvestmentSchema } from '../../../shared/schemas/investment.schema'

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
    const validation = insertInvestmentSchema.safeParse(body)
    if (!validation.success) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid data',
        data: validation.error.errors,
      })
    }

    const updatedInvestment = await investmentService.updateInvestment(
      Number(id),
      validation.data as any
    )

    return {
      success: true,
      data: updatedInvestment,
      message: 'Investissement mis à jour avec succès',
    }
  } catch (error: any) {
    console.error("Erreur lors de la mise à jour de l'investissement:", error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || "Erreur lors de la mise à jour de l'investissement",
    })
  }
})
