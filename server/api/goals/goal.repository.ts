import { eq, and, sql } from 'drizzle-orm'
import { db } from '../../utils/db'
import { goal } from '../../database/schemas'
import type { Goal } from '../../../../shared/models/entities/goal.model'

export type IGoal = Goal
export type ICreateGoalData = Omit<IGoal, 'id' | 'createdAt'>
export type IUpdateGoalData = Partial<ICreateGoalData>

export const goalRepository = {
  async create(data: ICreateGoalData): Promise<IGoal> {
    const result = await db.insert(goal).values(data as any)
    const newId = result[0].insertId
    return (await this.findById(newId))!
  },

  async findAll(): Promise<IGoal[]> {
    return await db.select().from(goal)
  },

  async findById(id: number): Promise<IGoal | null> {
    const result = await db.select().from(goal).where(eq(goal.id, id))
    return result.length > 0 ? result[0] : null
  },

  async update(id: number, data: IUpdateGoalData): Promise<IGoal> {
    await db.update(goal).set(data).where(eq(goal.id, id))
    return (await this.findById(id))!
  },

  async delete(id: number): Promise<boolean> {
    const result = await db.delete(goal).where(eq(goal.id, id))
    return result[0].affectedRows > 0
  },

  async findByCriteria(criteria: Partial<IGoal>): Promise<IGoal[]> {
    const conditions = Object.entries(criteria)
      .filter(([_, value]) => value !== undefined && value !== null)
      .map(([key, value]) => eq(goal[key as keyof typeof goal.$inferSelect], value))

    if (conditions.length === 0) {
      return this.findAll()
    }

    return await db
      .select()
      .from(goal)
      .where(and(...conditions))
  },

  async count(): Promise<number> {
    const result = await db.select({ count: sql`count(*)` }).from(goal)
    return Number(result[0].count)
  },

  async exists(id: number): Promise<boolean> {
    const result = await db.select({ id: goal.id }).from(goal).where(eq(goal.id, id)).limit(1)
    return !!result
  },
}

export default goalRepository
