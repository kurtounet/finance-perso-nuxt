import { eq, and, sql } from 'drizzle-orm'
import { db } from '../../utils/db'
import { loan } from '../../database/schemas'
import type { Loan } from '../../../../shared/models/entities/loan.model'

export type ILoan = Loan
export type ICreateLoanData = Omit<ILoan, 'id' | 'createdAt'>
export type IUpdateLoanData = Partial<ICreateLoanData>

export const loanRepository = {
  async create(data: ICreateLoanData): Promise<ILoan> {
    const result = await db.insert(loan).values(data as any)
    const newId = result[0].insertId
    return (await this.findById(newId))!
  },

  async findAll(): Promise<ILoan[]> {
    return await db.select().from(loan)
  },

  async findById(id: number): Promise<ILoan | null> {
    const result = await db.select().from(loan).where(eq(loan.id, id))
    return result.length > 0 ? result[0] : null
  },

  async update(id: number, data: IUpdateLoanData): Promise<ILoan> {
    await db.update(loan).set(data).where(eq(loan.id, id))
    return (await this.findById(id))!
  },

  async delete(id: number): Promise<boolean> {
    const result = await db.delete(loan).where(eq(loan.id, id))
    return result[0].affectedRows > 0
  },

  async findByCriteria(criteria: Partial<ILoan>): Promise<ILoan[]> {
    const conditions = Object.entries(criteria)
      .filter(([_, value]) => value !== undefined && value !== null)
      .map(([key, value]) => eq(loan[key as keyof typeof loan.$inferSelect], value))

    if (conditions.length === 0) {
      return this.findAll()
    }

    return await db
      .select()
      .from(loan)
      .where(and(...conditions))
  },

  async count(): Promise<number> {
    const result = await db.select({ count: sql`count(*)` }).from(loan)
    return Number(result[0].count)
  },

  async exists(id: number): Promise<boolean> {
    const result = await db.select({ id: loan.id }).from(loan).where(eq(loan.id, id)).limit(1)
    return !!result
  },
}

export default loanRepository
