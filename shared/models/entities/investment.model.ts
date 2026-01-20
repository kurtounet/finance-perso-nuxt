export interface Investment {
  id: number
  userId: number
  name: string
  amountInvested: number
  currentValue: number
  investmentType: 'stocks' | 'real_estate' | 'bonds' | 'mutual_funds'
  date: string
}
