import userService from './user.service'

export default defineEventHandler(async event => {
  try {
    const query = getQuery(event)
    // You can use the query object to filter the results
    const users = await userService.getAllUsers()
    return {
      success: true,
      data: users,
    }
  } catch (error: any) {
    console.error('Erreur lors de la récupération des utilisateurs:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la récupération des utilisateurs',
    })
  }
})
