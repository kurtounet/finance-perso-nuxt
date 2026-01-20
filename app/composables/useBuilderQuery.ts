export interface Params {
  startDate: string
  endDate: string
  categories: Category[]
  orderBy: string
}
export const useBuilderQuery = () => {
  let params = {}
  let query = '?'
  const setParams = (key: string, value: string) => {
    params[key] = value
  }
  function buildQuery(params: string): string {
    query = `${query}${params}`
    return query
  }
  return {
    buildQuery,
    setParams,
    params,
    query,
  }
}
