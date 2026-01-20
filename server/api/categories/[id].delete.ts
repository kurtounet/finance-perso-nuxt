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

    const deleted = await categoryService.deleteCategory(Number(id))

    if (!deleted) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Catégorie non trouvée',
      })
    }

    return {
      success: true,
      message: 'Catégorie supprimée avec succès',
    }
  } catch (error: any) {
    console.error('Erreur lors de la suppression de la catégorie:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la suppression de la catégorie',
    })
  }
})
