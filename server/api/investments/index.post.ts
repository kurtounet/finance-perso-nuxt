import investmentService from './investment.service'
import { insertInvestmentSchema } from '../../../shared/schemas/investment.schema'

export default defineEventHandler(async event => {
  try {
    const body = await readBody(event)

    // Validate body with Zod schema
    const validation = insertInvestmentSchema.safeParse(body)
    if (!validation.success) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid data',
        data: validation.error.errors,
      })
    }

    const newInvestment = await investmentService.createInvestment(validation.data as any)

    return {
      success: true,
      data: newInvestment,
      message: 'Investissement créé avec succès',
    }
  } catch (error: any) {
    console.error("Erreur lors de la création de l'investissement:", error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || "Erreur lors de la création de l'investissement",
    })
  }
})
