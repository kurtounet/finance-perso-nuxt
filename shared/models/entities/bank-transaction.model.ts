export interface IBankTransaction {
  accountingDate: string
  simplifiedLabel: string
  operationLabel: string
  reference?: string
  additionalInfo?: string
  operationType: string
  category: string
  subCategory?: string
  debit?: number
  credit?: number
  operationDate: string
  valueDate: string
  operationPointing?: boolean
}
