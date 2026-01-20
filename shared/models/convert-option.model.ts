export interface IConvertOptions {
  accountId: number
  /** 'operation' | 'accounting' | 'value' */
  dateSource?: 'operation' | 'accounting' | 'value'
  /** true => debit negatif, credit positif (par defaut: true) */
  debitIsNegative?: boolean
  /** map "Courses" / "courses" / "courses:alimentaire" -> ids */
  categoryMap?: CategoryMap
  /** fallback si non trouve dans categoryMap */
  defaultCategoryId?: number | null
  defaultSubCategoryId?: number | null
  /** map "DEBIT" | "CREDIT" | "VIREMENT" -> id numerique */
  operationTypeMap?: OperationTypeMap
  defaultOperationType?: number | null
  /** strict date: si invalide => skip; sinon remplace par today */
  strictDate?: boolean
}
