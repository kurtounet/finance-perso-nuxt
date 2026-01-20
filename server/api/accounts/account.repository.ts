import { eq, and, sql } from 'drizzle-orm'
import { db } from '../../utils/db'
import { account } from '../../database/schemas'
import type { Account } from '../../../../shared/models/entities/account.model'

export type IAccount = Account
export type ICreateAccountData = Omit<IAccount, 'id' | 'createdAt'>
export type IUpdateAccountData = Partial<ICreateAccountData>

export const accountRepository = {
  async create(data: ICreateAccountData): Promise<IAccount> {
    const result = await db.insert(account).values(data as any)
    const newId = result[0].insertId
    return (await this.findById(newId))!
  },

  async findAll(): Promise<IAccount[]> {
    return await db.select().from(account)
  },

  async findById(id: number): Promise<IAccount | null> {
    const result = await db.select().from(account).where(eq(account.id, id))
    return result.length > 0 ? result[0] : null
  },

  async update(id: number, data: IUpdateAccountData): Promise<IAccount> {
    await db.update(account).set(data).where(eq(account.id, id))
    return (await this.findById(id))!
  },

  async delete(id: number): Promise<boolean> {
    const result = await db.delete(account).where(eq(account.id, id))
    return result[0].affectedRows > 0
  },

  async findByCriteria(criteria: Partial<IAccount>): Promise<IAccount[]> {
    const conditions = Object.entries(criteria)
      .filter(([_, value]) => value !== undefined && value !== null)
      .map(([key, value]) => eq(account[key as keyof typeof account.$inferSelect], value))

    if (conditions.length === 0) {
      return this.findAll()
    }

    return await db
      .select()
      .from(account)
      .where(and(...conditions))
  },

  async count(): Promise<number> {
    const result = await db.select({ count: sql`count(*)` }).from(account)
    return Number(result[0].count)
  },

  async exists(id: number): Promise<boolean> {
    const result = await db
      .select({ id: account.id })
      .from(account)
      .where(eq(account.id, id))
      .limit(1)
    return !!result
  },
}

export default accountRepository
