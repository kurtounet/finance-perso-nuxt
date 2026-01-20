import userService from './user.service'
import { insertUserSchema } from '../../../shared/schemas/user.schema'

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
    const validation = insertUserSchema.safeParse(body)
    if (!validation.success) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid data',
        data: validation.error.errors,
      })
    }

    const updatedUser = await userService.updateUser(Number(id), validation.data as any)

    return {
      success: true,
      data: updatedUser,
      message: 'Utilisateur mis à jour avec succès',
    }
  } catch (error: any) {
    console.error("Erreur lors de la mise à jour de l'utilisateur:", error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || "Erreur lors de la mise à jour de l'utilisateur",
    })
  }
})
