import { db } from '../../utils/db'
import { reports } from '../schemas'

export async function seedReports() {
  const reportsData = [
    {
      userId: 1,
      reportType: 'monthly' as const,
      startDate: '2025-08-01 00:00:00',
      endDate: '2025-08-31 23:59:59',
      data: {
        income: 5000,
        expenses: 3500,
        net: 1500,
      },
    },
  ]

  for (const report of reportsData) {
    await db.insert(reports).values(report)
  }
}
