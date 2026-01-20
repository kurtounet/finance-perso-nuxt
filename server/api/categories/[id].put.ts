import categoryService from './category.service'
import { insertCategorySchema } from '../../../shared/schemas/category.schema'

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
    const validation = insertCategorySchema.safeParse(body)
    if (!validation.success) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid data',
        data: validation.error.errors,
      })
    }

    const updatedCategory = await categoryService.updateCategory(Number(id), validation.data as any)

    return {
      success: true,
      data: updatedCategory,
      message: 'Catégorie mise à jour avec succès',
    }
  } catch (error: any) {
    console.error('Erreur lors de la mise à jour de la catégorie:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la mise à jour de la catégorie',
    })
  }
})
