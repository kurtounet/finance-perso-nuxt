import categoryService from './category.service'
import { insertCategorySchema } from '../../../shared/schemas/category.schema'

export default defineEventHandler(async event => {
  try {
    const body = await readBody(event)

    // Validate body with Zod schema
    const validation = insertCategorySchema.safeParse(body)
    if (!validation.success) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid data',
        data: validation.error.errors,
      })
    }

    const newCategory = await categoryService.createCategory(validation.data as any)

    return {
      success: true,
      data: newCategory,
      message: 'Catégorie créée avec succès',
    }
  } catch (error: any) {
    console.error('Erreur lors de la création de la catégorie:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la création de la catégorie',
    })
  }
})
