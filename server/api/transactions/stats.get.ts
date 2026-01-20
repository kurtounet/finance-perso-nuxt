// server/api/transactions/stats.get.ts
import { defineEventHandler, getQuery, setResponseStatus } from 'h3'
import { and, eq, gte, lte, like, or, sql } from 'drizzle-orm'
import { db } from '~~/server/utils/db'
import { transaction as transactionTable } from '~~/server/database/schemas'

export default defineEventHandler(async event => {
  try {
    const q = getQuery(event)
    const type = q.type === 'income' || q.type === 'expense' ? String(q.type) : undefined
    const categoryId = q.categoryId ? Number(q.categoryId) : undefined
    const search = q.q ? String(q.q).trim() : ''
    const dateFrom = q.dateFrom ? String(q.dateFrom) : undefined
    const dateTo = q.dateTo ? String(q.dateTo) : undefined

    const conds: any[] = []
    if (type) conds.push(eq(transactionTable.type, type))
    if (categoryId) conds.push(eq(transactionTable.categoryId, categoryId))
    if (dateFrom) conds.push(gte(transactionTable.accountingDate, new Date(dateFrom)))
    if (dateTo) conds.push(lte(transactionTable.accountingDate, new Date(dateTo)))
    if (search) {
      const likeVal = `%${search}%`
      conds.push(
        or(
          like(transactionTable.additionalInfo, likeVal),
          like(transactionTable.simplifiedLabel, likeVal),
          like(transactionTable.reference, likeVal)
        )
      )
    }
    const where = conds.length ? and(...conds) : undefined

    const row = await db
      .select({
        revenus: sql<number>`
          COALESCE(SUM(CASE WHEN ${transactionTable.type} = 'income' THEN ${transactionTable.amount} ELSE 0 END), 0)
        `,
        depenses: sql<number>`
          COALESCE(SUM(CASE WHEN ${transactionTable.type} = 'expense' THEN ${transactionTable.amount} ELSE 0 END), 0)
        `,
        balance: sql<number>`
          COALESCE(SUM(CASE WHEN ${transactionTable.type} = 'income' THEN ${transactionTable.amount} ELSE 0 END), 0)
          -
          COALESCE(SUM(CASE WHEN ${transactionTable.type} = 'expense' THEN ${transactionTable.amount} ELSE 0 END), 0)
        `,
      })
      .from(transactionTable)
      .where(where)
      .limit(1)

    const stats = row?.[0] ?? { revenus: 0, depenses: 0, balance: 0 }
    return { stats }
  } catch (err: any) {
    setResponseStatus(event, 500, 'Internal Server Error')
    return {
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: err?.message ?? 'Unhandled error.',
    }
  }
})
