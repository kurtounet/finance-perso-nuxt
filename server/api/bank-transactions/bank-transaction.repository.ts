import { eq, and, sql, desc } from 'drizzle-orm'
import { db } from '../../utils/db'
import { bankTransaction } from '../../database/schemas'
// import type { BankTransaction } from '../../../shared/models/entities/bank-transaction.model'
import type { BankTransaction } from '~/shared/types/db'

// export type BankTransaction = BankTransaction
export type ICreateBankTransactionData = Omit<BankTransaction, 'id'>
export type IUpdateBankTransactionData = Partial<ICreateBankTransactionData>

export const bankTransactionRepository = {
  async create(data: ICreateBankTransactionData): Promise<BankTransaction> {
    const result = await db.insert(bankTransaction).values(data as any)
    const newId = result[0].insertId
    return (await this.findById(newId))!
  },

  async findAll(): Promise<BankTransaction[]> {
    return await db.select().from(bankTransaction)
  },

  async findById(id: number): Promise<BankTransaction | null> {
    const result = await db.select().from(bankTransaction).where(eq(bankTransaction.id, id))
    return result.length > 0 ? result[0] : null
  },

  async update(id: number, data: IUpdateBankTransactionData): Promise<BankTransaction> {
    await db.update(bankTransaction).set(data).where(eq(bankTransaction.id, id))
    return (await this.findById(id))!
  },

  async delete(id: number): Promise<boolean> {
    const result = await db.delete(bankTransaction).where(eq(bankTransaction.id, id))
    return result[0].affectedRows > 0
  },

  async findByCriteria(criteria: Partial<BankTransaction>): Promise<BankTransaction[]> {
    const conditions = Object.entries(criteria)
      .filter(([_, value]) => value !== undefined && value !== null)
      .map(([key, value]) =>
        eq(bankTransaction[key as keyof typeof bankTransaction.$inferSelect], value)
      )

    if (conditions.length === 0) {
      return this.findAll()
    }

    return await db
      .select()
      .from(bankTransaction)
      .where(and(...conditions))
  },

  async count(): Promise<number> {
    const result = await db.select({ count: sql`count(*)` }).from(bankTransaction)
    return Number(result[0].count)
  },

  async exists(id: number): Promise<boolean> {
    const result = await db
      .select({ id: bankTransaction.id })
      .from(bankTransaction)
      .where(eq(bankTransaction.id, id))
      .limit(1)
    return !!result
  },

  async getAllCategories() {
    const categories: { category: string | null; subCategory: string | null }[] = await db
      .select({
        category: bankTransaction.category,
        subCategory: bankTransaction.subCategory,
      })
      .from(bankTransaction)
      // .where(isNotNull(bankTransaction.category)) // si tu veux exclure les NULL
      .groupBy(bankTransaction.category, bankTransaction.subCategory)
      .orderBy(bankTransaction.category, desc(bankTransaction.subCategory))

    return categories
  },
}

export default bankTransactionRepository
/*
// Select all columns and all rows from the 'cars' table
const allCars: Car[] = await db.select().from(cars);

// Select specific columns and all rows from the 'cars' table
const carsIdsAndBrands: { id: number; brand: string }[] = await db.select({
  id: cars.id,
  brand: cars.brand
})
  .from(cars);
Like in SQL, you can use arbitrary expressions as selection fields, not just table columns:

// Select specific columns along with expression and all rows from the 'cars' table
const carsIdsAndLowerNames: { id: number; lowerBrand: string }[] = await db.select({
  id: cars.id,
  lowerBrand: sql<string>`lower(${cars.brand})`,
})
  .from(cars);
*/
