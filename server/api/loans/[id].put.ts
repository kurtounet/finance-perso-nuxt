import loanService from './loan.service'
import { insertLoanSchema } from '../../../shared/schemas/loan.schema'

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
    const validation = insertLoanSchema.safeParse(body)
    if (!validation.success) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid data',
        data: validation.error.errors,
      })
    }

    const updatedLoan = await loanService.updateLoan(Number(id), validation.data as any)

    return {
      success: true,
      data: updatedLoan,
      message: 'Prêt mis à jour avec succès',
    }
  } catch (error: any) {
    console.error('Erreur lors de la mise à jour du prêt:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la mise à jour du prêt',
    })
  }
})
