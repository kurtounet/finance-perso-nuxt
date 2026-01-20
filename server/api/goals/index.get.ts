import goalService from './goal.service'

export default defineEventHandler(async event => {
  try {
    const query = getQuery(event)
    // You can use the query object to filter the results
    const goals = await goalService.getAllGoals()
    return {
      success: true,
      data: goals,
    }
  } catch (error: any) {
    console.error('Erreur lors de la récupération des objectifs:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la récupération des objectifs',
    })
  }
})
