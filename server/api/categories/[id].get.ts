import categoryService from './category.service'

export default defineEventHandler(async event => {
  try {
    const id = getRouterParam(event, 'id')

    if (!id || isNaN(Number(id))) {
      throw createError({
        statusCode: 400,
        statusMessage: 'ID invalide',
      })
    }

    const category = await categoryService.getCategoryById(Number(id))

    if (!category) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Catégorie non trouvée',
      })
    }

    return {
      success: true,
      data: category,
    }
  } catch (error: any) {
    console.error('Erreur lors de la récupération de la catégorie:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la récupération de la catégorie',
    })
  }
})
