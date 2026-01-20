export interface Loan {
  id: number
  userId: number
  amount: number
  interestRate: number
  startDate: string
  endDate: string
  monthlyPayment: number
  remainingBalance: number
}
