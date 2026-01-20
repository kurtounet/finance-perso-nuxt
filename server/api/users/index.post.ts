import userService from './user.service'
import { insertUserSchema } from '../../../shared/schemas/user.schema'

export default defineEventHandler(async event => {
  try {
    const body = await readBody(event)

    // Validate body with Zod schema
    const validation = insertUserSchema.safeParse(body)
    if (!validation.success) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid data',
        data: validation.error.errors,
      })
    }

    const newUser = await userService.createUser(validation.data as any)

    return {
      success: true,
      data: newUser,
      message: 'Utilisateur créé avec succès',
    }
  } catch (error: any) {
    console.error("Erreur lors de la création de l'utilisateur:", error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || "Erreur lors de la création de l'utilisateur",
    })
  }
})
