import { eq, and, sql } from 'drizzle-orm'
import { db } from '../../utils/db'
import { user } from '../../database/schemas'
import type { User } from '../../../../shared/models/entities/user.model'

export type IUser = User
export type ICreateUserData = Omit<IUser, 'id' | 'createdAt' | 'updatedAt'>
export type IUpdateUserData = Partial<ICreateUserData>

export const userRepository = {
  async create(data: ICreateUserData): Promise<IUser> {
    const result = await db.insert(user).values(data as any)
    const newId = result[0].insertId
    return (await this.findById(newId))!
  },

  async findAll(): Promise<IUser[]> {
    return await db.select().from(user)
  },

  async findById(id: number): Promise<IUser | null> {
    const result = await db.select().from(user).where(eq(user.id, id))
    return result.length > 0 ? result[0] : null
  },

  async update(id: number, data: IUpdateUserData): Promise<IUser> {
    await db.update(user).set(data).where(eq(user.id, id))
    return (await this.findById(id))!
  },

  async delete(id: number): Promise<boolean> {
    const result = await db.delete(user).where(eq(user.id, id))
    return result[0].affectedRows > 0
  },

  async findByCriteria(criteria: Partial<IUser>): Promise<IUser[]> {
    const conditions = Object.entries(criteria)
      .filter(([_, value]) => value !== undefined && value !== null)
      .map(([key, value]) => eq(user[key as keyof typeof user.$inferSelect], value))

    if (conditions.length === 0) {
      return this.findAll()
    }

    return await db
      .select()
      .from(user)
      .where(and(...conditions))
  },

  async count(): Promise<number> {
    const result = await db.select({ count: sql`count(*)` }).from(user)
    return Number(result[0].count)
  },

  async exists(id: number): Promise<boolean> {
    const result = await db.select({ id: user.id }).from(user).where(eq(user.id, id)).limit(1)
    return !!result
  },
}

export default userRepository
