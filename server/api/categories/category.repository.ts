import { eq, and, sql } from 'drizzle-orm'
import { db } from '../../utils/db'
import { category } from '../../database/schemas'
import type { Category } from '~~/shared/types/db'

export type ICategory = Category
export type ICreateCategoryData = Omit<ICategory, 'id' | 'createdAt'>
export type IUpdateCategoryData = Partial<ICreateCategoryData>

export const categoryRepository = {
  async create(data: ICreateCategoryData): Promise<ICategory> {
    const result = await db.insert(category).values(data as any)
    const newId = result[0].insertId
    return (await this.findById(newId))!
  },

  async findAll(): Promise<ICategory[]> {
    return await db.select().from(category)
  },

  async findById(id: number): Promise<ICategory | null> {
    const result = await db.select().from(category).where(eq(category.id, id))
    return result.length > 0 ? result[0] : null
  },

  async update(id: number, data: IUpdateCategoryData): Promise<ICategory> {
    await db.update(category).set(data).where(eq(category.id, id))
    return (await this.findById(id))!
  },

  async delete(id: number): Promise<boolean> {
    const result = await db.delete(category).where(eq(category.id, id))
    return result[0].affectedRows > 0
  },

  async findByCriteria(criteria: Partial<ICategory>): Promise<ICategory[]> {
    const conditions = Object.entries(criteria)
      .filter(([_, value]) => value !== undefined && value !== null)
      .map(([key, value]) => eq(category[key as keyof typeof category.$inferSelect], value))

    if (conditions.length === 0) {
      return this.findAll()
    }

    return await db
      .select()
      .from(category)
      .where(and(...conditions))
  },

  async count(): Promise<number> {
    const result = await db.select({ count: sql`count(*)` }).from(category)
    return Number(result[0].count)
  },

  async exists(id: number): Promise<boolean> {
    const result = await db
      .select({ id: category.id })
      .from(category)
      .where(eq(category.id, id))
      .limit(1)
    return !!result
  },
}

export default categoryRepository
