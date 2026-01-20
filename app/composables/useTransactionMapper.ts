// composables/useTransactionMapper.ts
import { useCategoryStore } from '@/stores/category.store'
import { useOperationTypeStore } from '@/stores/operations-type.store'
import type { IBankTransaction } from '~~/shared/models/entities/bank-transaction.model'
import type { IConvertOptions } from '~~/shared/models/convert-option.model'

/** mapping libelle categorie -> ids */
export type CategoryMap = Record<string, { categoryId: number; subCategoryId?: number | null }>

/** mapping type operation string -> id numerique */
export type OperationTypeMap = Record<string, number>

/** options du mapping IBankTransaction -> NewTransaction */

const parseDateSmart = (input: string): Date | null => {
  const s = (input ?? '').trim()
  if (!s) return null
  const iso = new Date(s)
  if (!Number.isNaN(iso.getTime())) return iso

  // dd/MM/yyyy ou dd-MM-yyyy
  // let m = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/)
  let m = RegExp(/(\d{1,2})[/-](\d{1,2})[/-](\d{4})/).exec(s)
  if (m) {
    const [, d, mo, y] = m
    const dt = new Date(Number(y), Number(mo) - 1, Number(d))
    return Number.isNaN(dt.getTime()) ? null : dt
  }

  // yyyy/MM/dd ou yyyy-MM-dd
  // m = s.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/)
  m = RegExp(/^(\d{4})[/-](\d{1,2})[/-](\d{1,2})$/).exec(s)
  if (m) {
    const [, y, mo, d] = m
    const dt = new Date(Number(y), Number(mo) - 1, Number(d))
    return Number.isNaN(dt.getTime()) ? null : dt
  }
  return null
}

const toYMD = (d: Date) => d.toISOString().slice(0, 10)

const normalizeAmountToString = (raw: number): string => {
  if (typeof raw !== 'number' || Number.isNaN(raw)) throw new Error('Montant invalide')
  return raw.toFixed(2)
}

export const toNewTransactions = (
  list: IBankTransaction[],
  {
    accountId,
    dateSource = 'operation',
    debitIsNegative = true,
    categoryMap,
    defaultCategoryId = null,
    defaultSubCategoryId = null,
    operationTypeMap,
    defaultOperationType = null,
    strictDate = true,
  }: IConvertOptions
): NewTransaction[] => {
  const out: NewTransaction[] = []

  for (const t of list) {
    // 1) choisir la date source
    const srcDateStr =
      dateSource === 'operation'
        ? t.operationDate
        : dateSource === 'accounting'
          ? t.accountingDate
          : t.valueDate

    let dt = parseDateSmart(srcDateStr)
    if (!dt || Number.isNaN(dt.getTime())) {
      if (strictDate) continue
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      dt = today
    }

    // 2) montant: debit/credit
    // convention: si debitIsNegative => amount = credit - debit
    // sinon => amount = debit - credit
    const debit = t.debit ?? 0
    const credit = t.credit ?? 0
    const signed = debitIsNegative ? credit - debit : debit - credit

    // 3) categories
    let categoryId: number | null | undefined = defaultCategoryId

    if (categoryMap) {
      const k1 = (t.subCategory || '').trim().toLowerCase()
      const k2 = (t.category || '').trim().toLowerCase()
      const k3 = (t.category + ':' + (t.subCategory || '')).trim().toLowerCase()

      const found =
        categoryMap[k3] ??
        categoryMap[k1] ??
        categoryMap[k2] ??
        categoryMap[t.category] ??
        (t.subCategory ? categoryMap[t.subCategory] : undefined)

      if (found) {
        categoryId = found.categoryId
        // subCategoryId = found.subCategoryId ?? null
      }
    }

    // 4) type d operation
    let opType: number | null | undefined = defaultOperationType
    if (operationTypeMap && t.operationType) {
      const key = t.operationType.trim().toLowerCase()
      opType = operationTypeMap[key] ?? operationTypeMap[t.operationType] ?? opType
    }

    out.push({
      accountId,
      amount: normalizeAmountToString(signed),
      date: toYMD(dt),
      categoryId,
      recurring: null,
      accountingDate: t.accountingDate ? toYMD(parseDateSmart(t.accountingDate) ?? dt) : null,
      simplifiedLabel: t.simplifiedLabel || null,
      reference: t.reference || null,
      additionalInfo: t.additionalInfo || null,
      operationType: opType ?? null,
      valueDate: t.valueDate ? toYMD(parseDateSmart(t.valueDate) ?? dt) : null,
      operationPointing:
        typeof t.operationPointing === 'boolean' ? (t.operationPointing ? 1 : 0) : null,
    })
  }

  return out
}
export const toNewTransaction = (t: BankTransaction): NewTransaction => {
  // console.log('toNewTransaction', t)
  const amountCalc = Number(t.credit || 0) + Number(t.debit || 0)
  // console.log('Amount calc:', amountCalc)
  const typeCalc = amountCalc >= 0 ? 'income' : 'expense'
  // console.log('typeCalc:', typeCalc)
  const amount = String(amountCalc).replace('-', '') || '0.00'
  const out: NewTransaction = {
    accountId: t.accountId || 1,
    categoryId: useCategoryStore().getIdByName(t.category || '') || null,
    amount: amount,
    operationDate: t.operationDate || toYMD(new Date()),
    type: typeCalc,
    accountingDate: t.accountingDate || null,
    simplifiedLabel: t.simplifiedLabel || null,
    reference: t.reference || null,
    additionalInfo: t.additionalInfo || null,
    operationType: useOperationTypeStore().getIdByName(t.operationType || '') || null,
    valueDate: t.valueDate || null,
    operationPointing: t.operationPointing ? 1 : 0,
    recurring: 0,
  }
  // console.log('out', out)
  return out
}
/**
accountId: number;
    date: string;
    amount: string;
    id?: number | undefined;
    accountingDate?: string | null | undefined;
    categoryId?: number | null | undefined;
    subCategoryId?: number | null | undefined;
    simplifiedLabel?: string | null | undefined;
    description?: string | null | undefined;
    reference?: string | null | undefined;
    additionalInfo?: string | null | undefined;
    operationType?: number | null | undefined;
    valueDate?: string | null | undefined;
    operationPointing?: number | null | undefined;
    recurring?: number | null | undefined;
 */
