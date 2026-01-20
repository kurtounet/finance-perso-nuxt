export interface Report {
  id: number
  userId: number
  reportType: 'monthly' | 'annual'
  startDate: string
  endDate: string
  generatedAt?: string
  data: any
}
