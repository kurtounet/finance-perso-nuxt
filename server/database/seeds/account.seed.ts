import type { InsertAccount } from '~~/shared/types/db'
import { db } from '../../utils/db'
import { account } from '../schemas'

export async function seedAccounts() {
  const accounts: InsertAccount[] = [
    {
      userId: 1,
      name: 'Compte Courant',
      type: 'checking' as const,
      balance: '1000.0',
      bank: `Caisse·d'épargne`,
      currency: 'EUR',
    },
    {
      userId: 1,
      name: 'Livret A',
      type: 'savings' as const,
      balance: `5000.0`,
      bank: `Caisse·d'épargne`,
      currency: 'EUR',
    },
    {
      userId: 1,
      name: 'Compte Épargne',
      type: 'credit' as const,
      balance: `-500.0`,
      bank: `Caisse·d'épargne`,
      currency: 'EUR',
    },
  ]

  for (const accountData of accounts) {
    await db.insert(account).values(accountData)
  }
}
