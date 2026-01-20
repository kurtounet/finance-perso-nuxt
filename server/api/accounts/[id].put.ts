import accountService from './account.service'
import { insertAccountSchema } from '../../../shared/schemas/account.schema'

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
    const validation = insertAccountSchema.safeParse(body)
    if (!validation.success) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid data',
        data: validation.error.errors,
      })
    }

    const updatedAccount = await accountService.updateAccount(Number(id), validation.data as any)

    return {
      success: true,
      data: updatedAccount,
      message: 'Compte mis à jour avec succès',
    }
  } catch (error: any) {
    console.error('Erreur lors de la mise à jour du compte:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la mise à jour du compte',
    })
  }
})
