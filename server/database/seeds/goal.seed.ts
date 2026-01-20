import { db } from '../../utils/db'
import { goal } from '../schemas'

export async function seedGoals() {
  const goals = [
    {
      userId: 1,
      name: 'New Laptop',
      targetAmount: 2000.0,
      currentAmount: 500.0,
      dueDate: '2026-01-15 00:00:00',
    },
    {
      userId: 2,
      name: 'Vacation',
      targetAmount: 3000.0,
      currentAmount: 1500.0,
      dueDate: '2026-06-01 00:00:00',
    },
  ]

  for (const goalData of goals) {
    await db.insert(goal).values(goalData)
  }
}
