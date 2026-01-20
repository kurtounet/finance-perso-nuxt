import { eq, and, sql } from 'drizzle-orm'
import { db } from '../../utils/db'
import { alert } from '../../database/schemas'
import type { IAlert } from '../../../../shared/models/entities/alert.model'

export type ICreateAlertData = Omit<IAlert, 'id' | 'createdAt'>
export type IUpdateAlertData = Partial<ICreateAlertData>

export const alertRepository = {
  async create(data: ICreateAlertData): Promise<IAlert> {
    const result = await db.insert(alert).values(data as any)
    const newId = result[0].insertId
    return (await this.findById(newId))!
  },

  async findAll(): Promise<IAlert[]> {
    return await db.select().from(alert)
  },

  async findById(id: number): Promise<IAlert | null> {
    const result = await db.select().from(alert).where(eq(alert.id, id))
    return result.length > 0 ? result[0] : null
  },

  async update(id: number, data: IUpdateAlertData): Promise<IAlert> {
    await db.update(alert).set(data).where(eq(alert.id, id))
    return (await this.findById(id))!
  },

  async delete(id: number): Promise<boolean> {
    const result = await db.delete(alert).where(eq(alert.id, id))
    return result[0].affectedRows > 0
  },

  async findByCriteria(criteria: Partial<IAlert>): Promise<IAlert[]> {
    const conditions = Object.entries(criteria)
      .filter(([_, value]) => value !== undefined && value !== null)
      .map(([key, value]) => eq(alert[key as keyof typeof alert.$inferSelect], value))

    if (conditions.length === 0) {
      return this.findAll()
    }

    return await db
      .select()
      .from(alert)
      .where(and(...conditions))
  },

  async count(): Promise<number> {
    const result = await db.select({ count: sql`count(*)` }).from(alert)
    return Number(result[0].count)
  },

  async exists(id: number): Promise<boolean> {
    const result = await db.select({ id: alert.id }).from(alert).where(eq(alert.id, id)).limit(1)
    return !!result
  },
}

export default alertRepository
