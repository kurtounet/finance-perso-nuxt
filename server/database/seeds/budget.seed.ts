import { db } from '../../utils/db'
import { budget } from '../schemas'

export async function seedBudgets() {
  const budgets = [
    {
      userId: 1,
      name: 'Monthly Food Budget',
      amount: 500.0,
      startDate: '2025-09-01 00:00:00',
      endDate: '2025-09-30 23:59:59',
      categoryId: 1, // Food & Dining
    },
    {
      userId: 2,
      name: 'Monthly Shopping Budget',
      amount: 300.0,
      startDate: '2025-09-01 00:00:00',
      endDate: '2025-09-30 23:59:59',
      categoryId: 3, // Shopping
    },
  ]

  for (const budgetData of budgets) {
    await db.insert(budget).values(budgetData)
  }
}
