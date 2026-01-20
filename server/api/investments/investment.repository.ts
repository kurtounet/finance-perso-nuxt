import { eq, and, sql } from 'drizzle-orm'
import { db } from '../../utils/db'
import { investment } from '../../database/schemas'
import type { Investment } from '../../../../shared/models/entities/investment.model'

export type IInvestment = Investment
export type ICreateInvestmentData = Omit<IInvestment, 'id' | 'createdAt'>
export type IUpdateInvestmentData = Partial<ICreateInvestmentData>

export const investmentRepository = {
  async create(data: ICreateInvestmentData): Promise<IInvestment> {
    const result = await db.insert(investment).values(data as any)
    const newId = result[0].insertId
    return (await this.findById(newId))!
  },

  async findAll(): Promise<IInvestment[]> {
    return await db.select().from(investment)
  },

  async findById(id: number): Promise<IInvestment | null> {
    const result = await db.select().from(investment).where(eq(investment.id, id))
    return result.length > 0 ? result[0] : null
  },

  async update(id: number, data: IUpdateInvestmentData): Promise<IInvestment> {
    await db.update(investment).set(data).where(eq(investment.id, id))
    return (await this.findById(id))!
  },

  async delete(id: number): Promise<boolean> {
    const result = await db.delete(investment).where(eq(investment.id, id))
    return result[0].affectedRows > 0
  },

  async findByCriteria(criteria: Partial<IInvestment>): Promise<IInvestment[]> {
    const conditions = Object.entries(criteria)
      .filter(([_, value]) => value !== undefined && value !== null)
      .map(([key, value]) => eq(investment[key as keyof typeof investment.$inferSelect], value))

    if (conditions.length === 0) {
      return this.findAll()
    }

    return await db
      .select()
      .from(investment)
      .where(and(...conditions))
  },

  async count(): Promise<number> {
    const result = await db.select({ count: sql`count(*)` }).from(investment)
    return Number(result[0].count)
  },

  async exists(id: number): Promise<boolean> {
    const result = await db
      .select({ id: investment.id })
      .from(investment)
      .where(eq(investment.id, id))
      .limit(1)
    return !!result
  },
}

export default investmentRepository
