import {
  mysqlTable,
  tinyint,
  primaryKey,
  int,
  varchar,
  mysqlEnum,
  decimal,
  datetime,
  json,
  text,
} from 'drizzle-orm/mysql-core'
import { sql } from 'drizzle-orm'

export const account = mysqlTable(
  'account',
  {
    id: int().autoincrement().notNull(),
    userId: int('user_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    name: varchar({ length: 255 }).notNull(),
    type: mysqlEnum(['checking', 'savings', 'credit']).notNull(),
    balance: decimal({ precision: 15, scale: 2 }).notNull(),
    currency: varchar({ length: 3 }).notNull(),
    createdAt: datetime('created_at', { mode: 'string' }).default(sql`(CURRENT_TIMESTAMP)`),
  },
  table => [primaryKey({ columns: [table.id], name: 'account_id' })]
)

export const budget = mysqlTable(
  'budget',
  {
    id: int().autoincrement().notNull(),
    userId: int('user_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    name: varchar({ length: 255 }).notNull(),
    amount: decimal({ precision: 15, scale: 2 }).notNull(),
    startDate: datetime('start_date', { mode: 'string' }).notNull(),
    endDate: datetime('end_date', { mode: 'string' }).notNull(),
    categoryId: int('category_id').references(() => categories.id, { onDelete: 'set null' }),
  },
  table => [primaryKey({ columns: [table.id], name: 'budget_id' })]
)

export const categories = mysqlTable(
  'categories',
  {
    id: int().autoincrement().notNull(),
    userId: int('user_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    name: varchar({ length: 255 }).notNull(),
    type: mysqlEnum(['income', 'expense']).notNull(),
  },
  table => [primaryKey({ columns: [table.id], name: 'categories_id' })]
)

export const goal = mysqlTable(
  'goal',
  {
    id: int().autoincrement().notNull(),
    userId: int('user_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    name: varchar({ length: 255 }).notNull(),
    targetAmount: decimal('target_amount', { precision: 15, scale: 2 }).notNull(),
    currentAmount: decimal('current_amount', { precision: 15, scale: 2 }).default('0.00'),
    dueDate: datetime('due_date', { mode: 'string' }).notNull(),
  },
  table => [primaryKey({ columns: [table.id], name: 'goal_id' })]
)

export const investment = mysqlTable(
  'investment',
  {
    id: int().autoincrement().notNull(),
    userId: int('user_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    name: varchar({ length: 255 }).notNull(),
    amountInvested: decimal('amount_invested', { precision: 15, scale: 2 }).notNull(),
    currentValue: decimal('current_value', { precision: 15, scale: 2 }).notNull(),
    investmentType: mysqlEnum('investment_type', [
      'stocks',
      'real_estate',
      'bonds',
      'mutual_funds',
    ]).notNull(),
    date: datetime({ mode: 'string' }).notNull(),
  },
  table => [primaryKey({ columns: [table.id], name: 'investment_id' })]
)

export const loan = mysqlTable(
  'loan',
  {
    id: int().autoincrement().notNull(),
    userId: int('user_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    amount: decimal({ precision: 15, scale: 2 }).notNull(),
    interestRate: decimal('interest_rate', { precision: 5, scale: 2 }).notNull(),
    startDate: datetime('start_date', { mode: 'string' }).notNull(),
    endDate: datetime('end_date', { mode: 'string' }).notNull(),
    monthlyPayment: decimal('monthly_payment', { precision: 15, scale: 2 }).notNull(),
    remainingBalance: decimal('remaining_balance', { precision: 15, scale: 2 }).notNull(),
  },
  table => [primaryKey({ columns: [table.id], name: 'loan_id' })]
)

export const reports = mysqlTable(
  'reports',
  {
    id: int().autoincrement().notNull(),
    userId: int('user_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    reportType: mysqlEnum('report_type', ['monthly', 'annual']).notNull(),
    startDate: datetime('start_date', { mode: 'string' }).notNull(),
    endDate: datetime('end_date', { mode: 'string' }).notNull(),
    generatedAt: datetime('generated_at', { mode: 'string' }).default(sql`(CURRENT_TIMESTAMP)`),
    data: json().notNull(),
  },
  table => [primaryKey({ columns: [table.id], name: 'reports_id' })]
)

export const subCategories = mysqlTable(
  'sub_categories',
  {
    id: int().autoincrement().notNull(),
    categoryId: int('category_id')
      .notNull()
      .references(() => categories.id, { onDelete: 'cascade' }),
    name: varchar({ length: 255 }).notNull(),
  },
  table => [primaryKey({ columns: [table.id], name: 'sub_categories_id' })]
)

export const transaction = mysqlTable(
  'transaction',
  {
    id: int().autoincrement().notNull(),
    accountId: int('account_id')
      .notNull()
      .references(() => account.id, { onDelete: 'cascade' }),
    categoryId: int('category_id').references(() => categories.id, { onDelete: 'set null' }),
    subCategoryId: int('sub_category_id').references(() => subCategories.id, {
      onDelete: 'set null',
    }),
    amount: decimal({ precision: 15, scale: 2 }).notNull(),
    type: mysqlEnum(['income', 'expense']).notNull(),
    date: datetime({ mode: 'string' }).notNull(),
    description: varchar({ length: 255 }),
    recurring: tinyint().default(0),

    // New fields
    accountingDate: datetime('accounting_date', { mode: 'string' }),
    simplifiedLabel: varchar('simplified_label', { length: 255 }),
    reference: varchar('reference', { length: 255 }),
    additionalInfo: text('additional_info'),
    operationType: varchar('operation_type', { length: 255 }),
    valueDate: datetime('value_date', { mode: 'string' }),
    operationPointing: tinyint('operation_pointing'),
  },
  table => [primaryKey({ columns: [table.id], name: 'transaction_id' })]
)

export const user = mysqlTable(
  'user',
  {
    id: int().autoincrement().notNull(),
    username: varchar({ length: 255 }).notNull(),
    role: mysqlEnum(['admin', 'user']).default('user'),
    email: varchar({ length: 255 }).notNull(),
    password: varchar({ length: 255 }).notNull(),
    createdAt: datetime('created_at', { mode: 'string' }).default(sql`(CURRENT_TIMESTAMP)`),
    updatedAt: datetime('updated_at', { mode: 'string' }).default(sql`(CURRENT_TIMESTAMP)`),
  },
  table => [primaryKey({ columns: [table.id], name: 'user_id' })]
)
