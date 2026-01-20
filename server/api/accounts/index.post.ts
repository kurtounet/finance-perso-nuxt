import accountService from './account.service'
import { insertAccountSchema } from '../../../shared/schemas/account.schema'

export default defineEventHandler(async event => {
  try {
    const body = await readBody(event)

    // Validate body with Zod schema
    const validation = insertAccountSchema.safeParse(body)
    if (!validation.success) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid data',
        data: validation.error.errors,
      })
    }

    const newAccount = await accountService.createAccount(validation.data as any)

    return {
      success: true,
      data: newAccount,
      message: 'Compte créé avec succès',
    }
  } catch (error: any) {
    console.error('Erreur lors de la création du compte:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la création du compte',
    })
  }
})
