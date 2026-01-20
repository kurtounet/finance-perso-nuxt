import loanService from './loan.service'
import { insertLoanSchema } from '../../../shared/schemas/loan.schema'

export default defineEventHandler(async event => {
  try {
    const body = await readBody(event)

    // Validate body with Zod schema
    const validation = insertLoanSchema.safeParse(body)
    if (!validation.success) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid data',
        data: validation.error.errors,
      })
    }

    const newLoan = await loanService.createLoan(validation.data as any)

    return {
      success: true,
      data: newLoan,
      message: 'Prêt créé avec succès',
    }
  } catch (error: any) {
    console.error('Erreur lors de la création du prêt:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la création du prêt',
    })
  }
})
