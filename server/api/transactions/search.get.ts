// server/api/transactions.get.ts
import { defineEventHandler, getQuery, setResponseStatus } from 'h3'
import { and, asc, desc, eq, gte, lte, like, or, sql } from 'drizzle-orm'
// ⬇️ Adapte ces imports a ton projet
import { db } from '~~/server/utils/db'
import { transaction as transactionTable } from '~~/server/database/schemas'

// Champs recherchables pour ?q=
const SEARCHABLE = {
  additionalInfo: transactionTable.additionalInfo,
  simplifiedLabel: transactionTable.simplifiedLabel,
  reference: transactionTable.reference,
}

// Champs autorisés au tri
const SORT_MAP: Record<'date' | 'amount', any> = {
  date: transactionTable.accountingDate,
  amount: transactionTable.amount,
}

export default defineEventHandler(async event => {
  try {
    const q = getQuery(event)

    if (!q.page || !q.perPage) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Bad request',
      })
    }

    // Params
    const page = Math.max(parseInt(String(q.page ?? '1'), 10) || 1, 1)
    const perPage = Math.min(Math.max(parseInt(String(q.perPage ?? '100'), 10) || 100, 1), 500)
    const type = q.type === 'income' || q.type === 'expense' ? String(q.type) : undefined
    const categoryId = q.categoryId ? Number(q.categoryId) : undefined
    const search = q.q ? String(q.q).trim() : ''
    const dateFrom = q.dateFrom ? String(q.dateFrom) : undefined // yyyy-mm-dd
    const dateTo = q.dateTo ? String(q.dateTo) : undefined
    const sortField = q.sort === 'amount' ? 'amount' : 'date' // par défaut date
    const order = q.order === 'asc' ? 'asc' : 'desc' // par défaut desc

    // Conditions WHERE
    const conds: any[] = []

    if (type) conds.push(eq(transactionTable.type, type))
    if (categoryId) conds.push(eq(transactionTable.categoryId, categoryId))

    if (dateFrom) conds.push(gte(transactionTable.accountingDate, new Date(dateFrom)))
    if (dateTo) conds.push(lte(transactionTable.accountingDate, new Date(dateTo)))

    if (search) {
      const likeVal = `%${search}%`
      conds.push(
        or(
          like(SEARCHABLE.additionalInfo, likeVal),
          like(SEARCHABLE.simplifiedLabel, likeVal),
          like(SEARCHABLE.reference, likeVal)
        )
      )
    }

    const where = conds.length ? and(...conds) : undefined

    // Total
    const totalRow = await db
      .select({ count: sql<number>`count(*)` })
      .from(transactionTable)
      .where(where)
      .limit(1)

    const total = totalRow?.[0]?.count ?? 0

    // Tri
    const sortColumn = SORT_MAP[sortField]
    const orderBy = order === 'asc' ? asc(sortColumn) : desc(sortColumn)

    // Pagination
    const offset = (page - 1) * perPage

    // Data
    const data = await db
      .select()
      .from(transactionTable)
      .where(where)
      .orderBy(orderBy)
      .limit(perPage)
      .offset(offset)

    return {
      data,
      total,
      page,
      perPage,
    }
  } catch (err: any) {
    // Log si besoin
    setResponseStatus(event, 500, 'Internal Server Error')
    return {
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: err?.message ?? 'Unhandled error.',
    }
  }
})
