import accountService from './account.service'

export default defineEventHandler(async event => {
  try {
    const query = getQuery(event)
    // You can use the query object to filter the results
    const accounts = await accountService.getAllAccounts()
    return {
      success: true,
      data: accounts,
    }
  } catch (error: any) {
    console.error('Erreur lors de la récupération des comptes:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Erreur lors de la récupération des comptes',
    })
  }
})
