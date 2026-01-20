import { seedUsers } from './user.seed'
import { seedAccounts } from './account.seed'
import { seedCategories } from './category.seed'
import { seedTransactions } from './transaction.seed'
import { seedBudgets } from './budget.seed'
import { seedGoals } from './goal.seed'
import { seedInvestments } from './investment.seed'
import { seedLoans } from './loan.seed'
import { seedReports } from './report.seed'
import { seedOperationTypes } from './operation-type.seed'
import { seedAlert } from './alert.seed'
import { db } from '../../utils/db'
import * as schema from '../schemas'
import { reset } from 'drizzle-seed'
async function main() {
  console.log('Reset database...')
  await reset(db, schema)
  console.log('Seeding database...')
  await seedOperationTypes()
  await seedUsers()
  await seedAccounts()
  await seedCategories()
  // await seedTransactions()
  await seedBudgets()
  await seedGoals()
  await seedInvestments()
  await seedLoans()
  await seedReports()
  await seedAlert()
  console.log('Database seeded successfully!')
}

main().catch(e => {
  console.error('Error seeding database:', e)
  process.exit(1)
})
