export interface IQueryObject {
  dateRange?: string
  startDate?: string
  endDate?: string
  categories?: number | null
  subCategories?: number | null
  searchQuery?: string
  type?: 'income' | 'expense' | 'all'
  sortBy?: 'date-asc' | 'date-desc' | 'amount-asc' | 'amount-desc'
  page?: number
  itemsPerPage?: number
}
