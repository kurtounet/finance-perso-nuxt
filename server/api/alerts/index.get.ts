import alertService from './alert.service'

export default defineEventHandler(async event => {
  try {
    const query = getQuery(event)
    // You can use the query object to filter the results
    const alerts = await alertService.getAllAlerts()
    return {
      success: true,
      data: alerts,
    }
  } catch (error: any) {
    console.error('Erreur lors de la récupération des alertes:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la récupération des alertes',
    })
  }
})
