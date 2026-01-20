import { eq, and, sql } from 'drizzle-orm'
import { db } from '../../utils/db'
import { budget } from '../../database/schemas'
import type { Budget } from '../../../../shared/models/entities/budget.model'

export type IBudget = Budget
export type ICreateBudgetData = Omit<IBudget, 'id' | 'createdAt'>
export type IUpdateBudgetData = Partial<ICreateBudgetData>

export const budgetRepository = {
  async create(data: ICreateBudgetData): Promise<IBudget> {
    const result = await db.insert(budget).values(data as any)
    const newId = result[0].insertId
    return (await this.findById(newId))!
  },

  async findAll(): Promise<IBudget[]> {
    return await db.select().from(budget)
  },

  async findById(id: number): Promise<IBudget | null> {
    const result = await db.select().from(budget).where(eq(budget.id, id))
    return result.length > 0 ? result[0] : null
  },

  async update(id: number, data: IUpdateBudgetData): Promise<IBudget> {
    await db.update(budget).set(data).where(eq(budget.id, id))
    return (await this.findById(id))!
  },

  async delete(id: number): Promise<boolean> {
    const result = await db.delete(budget).where(eq(budget.id, id))
    return result[0].affectedRows > 0
  },

  async findByCriteria(criteria: Partial<IBudget>): Promise<IBudget[]> {
    const conditions = Object.entries(criteria)
      .filter(([_, value]) => value !== undefined && value !== null)
      .map(([key, value]) => eq(budget[key as keyof typeof budget.$inferSelect], value))

    if (conditions.length === 0) {
      return this.findAll()
    }

    return await db
      .select()
      .from(budget)
      .where(and(...conditions))
  },

  async count(): Promise<number> {
    const result = await db.select({ count: sql`count(*)` }).from(budget)
    return Number(result[0].count)
  },

  async exists(id: number): Promise<boolean> {
    const result = await db.select({ id: budget.id }).from(budget).where(eq(budget.id, id)).limit(1)
    return !!result
  },
}

export default budgetRepository
