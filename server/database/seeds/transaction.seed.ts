import { db } from '../../utils/db'
import { transaction } from '../schemas'

export async function seedTransactions() {
  const transactions = [
    {
      date: new Date().toISOString().slice(0, 19).replace('T', ' '),
      accountId: 1,
      categoryId: 1, // Food & Dining
      amount: -50.0, // expense
      description: 'Dinner at a restaurant',
      simplifiedLabel: 'Restaurant',
      operationType: 1, // Card Payment
      reference: 'REF123',
    },
    {
      accountId: 2,
      categoryId: 2, // Salary
      amount: 3000.0, // income
      date: new Date().toISOString().slice(0, 19).replace('T', ' '),
      description: 'Monthly salary',
      simplifiedLabel: 'Salary',
      operationType: 2, // Bank Transfer
      reference: 'REF456',
    },
    {
      accountId: 3,
      categoryId: 3, // Shopping
      amount: -150.0, // expense
      date: new Date().toISOString().slice(0, 19).replace('T', ' '),
      description: 'New clothes',
      simplifiedLabel: 'Clothing Store',
      operationType: 1, // Card Payment
      reference: 'REF789',
    },
  ]

  for (const transactionData of transactions) {
    await db.insert(transaction).values(transactionData)
  }
}
