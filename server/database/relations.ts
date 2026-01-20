import { relations } from 'drizzle-orm/relations'
import {
  user,
  account,
  category,
  budget,
  goal,
  investment,
  loan,
  reports,
  transaction,
  alert,
  operationType,
  bankTransaction,
} from './schema'

export const accountRelations = relations(account, ({ one, many }) => ({
  user: one(user, {
    fields: [account.userId],
    references: [user.id],
  }),
  transactions: many(transaction),
}))

export const userRelations = relations(user, ({ many }) => ({
  accounts: many(account),
  budgets: many(budget),
  category: many(category),
  goals: many(goal),
  investments: many(investment),
  loans: many(loan),
  reports: many(reports),
  alerts: many(alert),
}))

export const budgetRelations = relations(budget, ({ one }) => ({
  category: one(category, {
    fields: [budget.categoryId],
    references: [category.id],
  }),
  user: one(user, {
    fields: [budget.userId],
    references: [user.id],
  }),
}))

export const categoryRelations = relations(category, ({ one, many }) => ({
  budgets: many(budget),
  user: one(user, {
    fields: [category.userId],
    references: [user.id],
  }),
  transactions: many(transaction),
  parent: one(category, {
    fields: [category.parentId],
    references: [category.id],
    relationName: 'category_children',
  }),
  children: many(category, {
    relationName: 'category_children',
  }),
  alerts: many(alert),
}))

export const goalRelations = relations(goal, ({ one }) => ({
  user: one(user, {
    fields: [goal.userId],
    references: [user.id],
  }),
}))

export const investmentRelations = relations(investment, ({ one }) => ({
  user: one(user, {
    fields: [investment.userId],
    references: [user.id],
  }),
}))

export const loanRelations = relations(loan, ({ one }) => ({
  user: one(user, {
    fields: [loan.userId],
    references: [user.id],
  }),
}))

export const reportsRelations = relations(reports, ({ one }) => ({
  user: one(user, {
    fields: [reports.userId],
    references: [user.id],
  }),
}))

export const transactionRelations = relations(transaction, ({ one }) => ({
  account: one(account, {
    fields: [transaction.accountId],
    references: [account.id],
  }),
  category: one(category, {
    fields: [transaction.categoryId],
    references: [category.id],
  }),
  operationType: one(operationType, {
    fields: [transaction.operationType],
    references: [operationType.id],
  }),
}))

export const alertRelations = relations(alert, ({ one }) => ({
  user: one(user, {
    fields: [alert.userId],
    references: [user.id],
  }),
  category: one(category, {
    fields: [alert.category],
    references: [category.id],
  }),
}))

export const operationTypeRelations = relations(operationType, ({ many }) => ({
  transactions: many(transaction),
}))
