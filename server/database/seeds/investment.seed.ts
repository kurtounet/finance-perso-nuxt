import { db } from '../../utils/db'
import { investment } from '../schemas'

export async function seedInvestments() {
  const investments = [
    {
      userId: 1,
      name: 'Tech Stocks',
      amountInvested: 10000.0,
      currentValue: 12000.0,
      investmentType: 'stocks' as const,
      date: '2025-01-10 00:00:00',
    },
    {
      userId: 2,
      name: 'Real Estate Fund',
      amountInvested: 25000.0,
      currentValue: 27000.0,
      investmentType: 'real_estate' as const,
      date: '2024-11-20 00:00:00',
    },
  ]

  for (const investmentData of investments) {
    await db.insert(investment).values(investmentData)
  }
}
