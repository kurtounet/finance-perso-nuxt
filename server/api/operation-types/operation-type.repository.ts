import { eq, and, sql } from 'drizzle-orm'
import { db } from '../../utils/db'
import { operationType } from '../../database/schemas'

export type IOperationType = OperationType
export type ICreateOperationTypeData = Omit<IOperationType, 'id' | 'createdAt'>
export type IUpdateOperationTypeData = Partial<ICreateOperationTypeData>

export const operationTypeRepository = {
  async create(data: ICreateOperationTypeData): Promise<IOperationType> {
    const result = await db.insert(operationType).values(data as any)
    const newId = result[0].insertId
    return (await this.findById(newId))!
  },

  async findAll(): Promise<IOperationType[]> {
    return await db.select().from(operationType)
  },

  async findById(id: number): Promise<IOperationType | null> {
    const result = await db.select().from(operationType).where(eq(operationType.id, id))
    return result.length > 0 ? result[0] : null
  },

  async update(id: number, data: IUpdateOperationTypeData): Promise<IOperationType> {
    await db.update(operationType).set(data).where(eq(operationType.id, id))
    return (await this.findById(id))!
  },

  async delete(id: number): Promise<boolean> {
    const result = await db.delete(operationType).where(eq(operationType.id, id))
    return result[0].affectedRows > 0
  },

  async findByCriteria(criteria: Partial<IOperationType>): Promise<IOperationType[]> {
    const conditions = Object.entries(criteria)
      .filter(([_, value]) => value !== undefined && value !== null)
      .map(([key, value]) =>
        eq(operationType[key as keyof typeof operationType.$inferSelect], value)
      )

    if (conditions.length === 0) {
      return this.findAll()
    }

    return await db
      .select()
      .from(operationType)
      .where(and(...conditions))
  },

  async count(): Promise<number> {
    const result = await db.select({ count: sql`count(*)` }).from(operationType)
    return Number(result[0].count)
  },

  async exists(id: number): Promise<boolean> {
    const result = await db
      .select({ id: operationType.id })
      .from(operationType)
      .where(eq(operationType.id, id))
      .limit(1)
    return !!result
  },
}

export default operationTypeRepository
