import { eq, and, sql } from 'drizzle-orm'
import { db } from '../../utils/db'
import { transaction } from '../../database/schemas'
import type { Transaction } from '../../../../shared/models/entities/transaction.model'

export type ITransaction = Transaction
export type ICreateTransactionData = Omit<ITransaction, 'id'>
export type IUpdateTransactionData = Partial<ICreateTransactionData>

export const transactionRepository = {
  async create(data: ICreateTransactionData): Promise<ITransaction> {
    const result = await db.insert(transaction).values(data as any)
    const newId = result[0].insertId
    return (await this.findById(newId))!
  },

  async findAll(): Promise<ITransaction[]> {
    return await db.select().from(transaction)
  },

  async findById(id: number): Promise<ITransaction | null> {
    const result = await db.select().from(transaction).where(eq(transaction.id, id))
    return result.length > 0 ? result[0] : null
  },

  async update(id: number, data: IUpdateTransactionData): Promise<ITransaction> {
    await db.update(transaction).set(data).where(eq(transaction.id, id))
    return (await this.findById(id))!
  },

  async delete(id: number): Promise<boolean> {
    const result = await db.delete(transaction).where(eq(transaction.id, id))
    return result[0].affectedRows > 0
  },

  async findByCriteria(criteria: Partial<ITransaction>): Promise<ITransaction[]> {
    const conditions = Object.entries(criteria)
      .filter(([_, value]) => value !== undefined && value !== null)
      .map(([key, value]) => eq(transaction[key as keyof typeof transaction.$inferSelect], value))

    if (conditions.length === 0) {
      return this.findAll()
    }

    return await db
      .select()
      .from(transaction)
      .where(and(...conditions))
  },

  async count(): Promise<number> {
    const result = await db.select({ count: sql`count(*)` }).from(transaction)
    return Number(result[0].count)
  },

  async exists(id: number): Promise<boolean> {
    const result = await db
      .select({ id: transaction.id })
      .from(transaction)
      .where(eq(transaction.id, id))
      .limit(1)
    return !!result
  },
}

export default transactionRepository
