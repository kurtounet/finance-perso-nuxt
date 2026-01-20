export interface ITransaction {
  id: number
  accountId: number
  accountingDate?: string
  simplifiedLabel?: string
  categoryId?: number | null
  subCategoryId?: number | null
  amount: number
  type: 'income' | 'expense'
  operationDate: string // operationDate
  description?: string // operationLabel
  reference?: string
  additionalInfo?: string
  operationType?: string
  valueDate?: string
  recurring?: number
  operationPointing?: boolean
}
