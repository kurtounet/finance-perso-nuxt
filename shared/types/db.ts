import type { InferSelectModel, InferInsertModel } from 'drizzle-orm'
import {
  account,
  budget,
  category,
  goal,
  investment,
  loan,
  reports,
  transaction,
  bankTransaction,
  operationType,
  user,
  alert,
} from '../../server/database/schemas'
import { createInsertSchema, createSelectSchema } from 'drizzle-zod'

export const accountInsertSchema = createInsertSchema(account)
export const accountSelectSchema = createSelectSchema(account)

export type Account = InferSelectModel<typeof account>
export type InsertAccount = InferInsertModel<typeof account>

// Budget
export const budgetInsertSchema = createInsertSchema(budget)
export const budgetSelectSchema = createSelectSchema(budget)

export type Budget = InferSelectModel<typeof budget>
export type NewBudget = InferInsertModel<typeof budget>

// Category
export const categoryInsertSchema = createInsertSchema(category)
export const categorySelectSchema = createSelectSchema(category)

export type Category = InferSelectModel<typeof category>
export type NewCategory = InferInsertModel<typeof category>

// Goal
export const goalInsertSchema = createInsertSchema(goal)
export const goalSelectSchema = createSelectSchema(goal)

export type Goal = InferSelectModel<typeof goal>
export type NewGoal = InferInsertModel<typeof goal>

// Investment
export const investmentInsertSchema = createInsertSchema(investment)
export const investmentSelectSchema = createSelectSchema(investment)

export type Investment = InferSelectModel<typeof investment>
export type NewInvestment = InferInsertModel<typeof investment>

// Loan
export const loanInsertSchema = createInsertSchema(loan)
export const loanSelectSchema = createSelectSchema(loan)

export type Loan = InferSelectModel<typeof loan>
export type NewLoan = InferInsertModel<typeof loan>

// Reports
export const reportsInsertSchema = createInsertSchema(reports)
export const reportsSelectSchema = createSelectSchema(reports)

export type Reports = InferSelectModel<typeof reports>
export type NewReports = InferInsertModel<typeof reports>

// Transaction
export const transactionSelectSchema = createSelectSchema(transaction)
export const insertTransactiontSchema = createInsertSchema(transaction)
export const updateTransactionSchema = insertTransactiontSchema.partial()

export type Transaction = InferSelectModel<typeof transaction>
export type NewTransaction = InferInsertModel<typeof transaction>

// BankTransaction
export const bankTransactionInsertSchema = createInsertSchema(bankTransaction)
export const bankTransactionSelectSchema = createSelectSchema(bankTransaction)

export type BankTransaction = InferSelectModel<typeof bankTransaction>
export type NewBankTransaction = InferInsertModel<typeof bankTransaction>

// OperationType
export const operationTypeInsertSchema = createInsertSchema(operationType)
export const operationTypeSelectSchema = createSelectSchema(operationType)

export type OperationType = InferSelectModel<typeof operationType>
export type NewOperationType = InferInsertModel<typeof operationType>

// User
export const userInsertSchema = createInsertSchema(user)
export const userSelectSchema = createSelectSchema(user)

export type User = InferSelectModel<typeof user>
export type NewUser = InferInsertModel<typeof user>

// Alert
export const alertInsertSchema = createInsertSchema(alert)
export const alertSelectSchema = createSelectSchema(alert)

export type Alert = InferSelectModel<typeof alert>
export type NewAlert = InferInsertModel<typeof alert>
