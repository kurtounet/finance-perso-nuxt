import { relations } from 'drizzle-orm/relations'
import {
  user,
  account,
  categories,
  budget,
  goal,
  investment,
  loan,
  reports,
  subCategories,
  transaction,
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
  categories: many(categories),
  goals: many(goal),
  investments: many(investment),
  loans: many(loan),
  reports: many(reports),
}))

export const budgetRelations = relations(budget, ({ one }) => ({
  category: one(categories, {
    fields: [budget.categoryId],
    references: [categories.id],
  }),
  user: one(user, {
    fields: [budget.userId],
    references: [user.id],
  }),
}))

export const categoriesRelations = relations(categories, ({ one, many }) => ({
  budgets: many(budget),
  user: one(user, {
    fields: [categories.userId],
    references: [user.id],
  }),
  subCategories: many(subCategories),
  transactions: many(transaction),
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

export const subCategoriesRelations = relations(subCategories, ({ one, many }) => ({
  category: one(categories, {
    fields: [subCategories.categoryId],
    references: [categories.id],
  }),
  transactions: many(transaction),
}))

export const transactionRelations = relations(transaction, ({ one }) => ({
  account: one(account, {
    fields: [transaction.accountId],
    references: [account.id],
  }),
  category: one(categories, {
    fields: [transaction.categoryId],
    references: [categories.id],
  }),
  subCategory: one(subCategories, {
    fields: [transaction.subCategoryId],
    references: [subCategories.id],
  }),
}))
