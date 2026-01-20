// server/api/transactions/export.get.ts
import { defineEventHandler, getQuery, setHeader, setResponseStatus } from 'h3'
import { and, asc, desc, eq, gte, lte, like, or, sql } from 'drizzle-orm'
// ⬇️ Adapte ces imports a ton projet
import { db } from '~~/server/utils/db'
import { transaction as transactionTable } from '~~/server/database/schemas'

const SEARCHABLE = {
  additionalInfo: transactionTable.additionalInfo,
  simplifiedLabel: transactionTable.simplifiedLabel,
  reference: transactionTable.reference,
}
const SORT_MAP: Record<'date' | 'amount', any> = {
  date: transactionTable.accountingDate,
  amount: transactionTable.amount,
}

function toCsv(rows: Record<string, any>[]) {
  if (!rows.length) return ''
  const headers = Object.keys(rows[0])
  const escape = (v: any) => {
    if (v === null || v === undefined) return ''
    const str = String(v)
    if (/[",\n]/.test(str)) return `"${str.replace(/"/g, '""')}"`
    return str
  }
  const lines = [
    headers.join(','), // header
    ...rows.map(r => headers.map(h => escape(r[h])).join(',')),
  ]
  return lines.join('\n')
}

export default defineEventHandler(async event => {
  try {
    const q = getQuery(event)

    // Params (on autorise un "limit" large pour eviter de tout sortir)
    const limit = Math.min(Math.max(parseInt(String(q.limit ?? '5000'), 10) || 5000, 1), 20000)
    const type = q.type === 'income' || q.type === 'expense' ? String(q.type) : undefined
    const categoryId = q.categoryId ? Number(q.categoryId) : undefined
    const search = q.q ? String(q.q).trim() : ''
    const dateFrom = q.dateFrom ? String(q.dateFrom) : undefined
    const dateTo = q.dateTo ? String(q.dateTo) : undefined
    const sortField = q.sort === 'amount' ? 'amount' : 'date'
    const order = q.order === 'asc' ? 'asc' : 'desc'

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

    const sortColumn = SORT_MAP[sortField]
    const orderBy = order === 'asc' ? asc(sortColumn) : desc(sortColumn)

    const rows = await db.select().from(transactionTable).where(where).orderBy(orderBy).limit(limit)
    const csv = toCsv(rows as unknown as Record<string, any>[])
    const today = new Date().toISOString().slice(0, 10)

    setHeader(event, 'Content-Type', 'text/csv; charset=utf-8')
    setHeader(event, 'Content-Disposition', `attachment; filename="transactions_${today}.csv"`)
    return csv
  } catch (err: any) {
    setResponseStatus(event, 500, 'Internal Server Error')
    return {
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: err?.message ?? 'Unhandled error.',
    }
  }
})
