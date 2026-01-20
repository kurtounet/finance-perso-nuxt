import { db } from '../../utils/db'
import { loan } from '../schemas'

export async function seedLoans() {
  const loans = [
    {
      userId: 1,
      amount: 25000.0,
      interestRate: 3.5,
      startDate: '2023-01-15 00:00:00',
      endDate: '2028-01-15 00:00:00',
      monthlyPayment: 454.83,
      remainingBalance: 15000.0,
    },
  ]

  for (const loanData of loans) {
    await db.insert(loan).values(loanData)
  }
}
