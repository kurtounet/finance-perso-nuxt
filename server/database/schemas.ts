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
  foreignKey,
  timestamp,
  index,
} from 'drizzle-orm/mysql-core'
import { sql } from 'drizzle-orm'
import { createSelectSchema } from 'drizzle-zod'
// common.ts

export const baseId = {
  id: int().autoincrement().primaryKey().notNull(),
  /*
  id: int().autoincrement().primaryKey().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").onUpdateNow().notNull(),
  */
}
export const baseCommon = {
  icon: varchar({ length: 255 }).default(''),
  color: varchar({ length: 255 }).default('#f9fafb'),
}
export const baseTime = {
  ...baseCommon,
  // createdAt: datetime('created_at', { mode: 'string' }).default(sql`(CURRENT_TIMESTAMP)`),
  // updatedAt: datetime('updated_at', { mode: 'string' }).default(sql`(CURRENT_TIMESTAMP)`),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow().onUpdateNow(),
}

export const account = mysqlTable(
  'account',
  {
    ...baseId,
    userId: int('user_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    name: varchar({ length: 255 }).notNull(),
    bank: varchar({ length: 255 }).notNull(),
    type: mysqlEnum(['checking', 'savings', 'credit']).notNull(),
    balanceInitial: decimal({ precision: 15, scale: 2 }).notNull().default('0.00'),
    balance: decimal({ precision: 15, scale: 2 }).notNull(),
    currency: varchar({ length: 3 }).notNull(),
    ...baseTime,
  },
  table => [primaryKey({ columns: [table.id], name: 'account_id' })]
)

export const budget = mysqlTable(
  'budget',
  {
    ...baseId,
    userId: int('user_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    name: varchar({ length: 255 }).notNull(),
    amount: decimal({ precision: 15, scale: 2 }).notNull(),
    startDate: datetime('start_date', { mode: 'string' }).notNull(),
    endDate: datetime('end_date', { mode: 'string' }).notNull(),
    categoryId: int('category_id').references(() => category.id, { onDelete: 'set null' }),
    ...baseTime,
  },
  table => [primaryKey({ columns: [table.id], name: 'budget_id' })]
)

export const category = mysqlTable(
  'category',
  {
    id: int().autoincrement().primaryKey().notNull(),
    userId: int('user_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    name: varchar({ length: 255 }).notNull(),
    parentId: int('parent_id'), // no reference here
    type: mysqlEnum(['income', 'expense']).notNull(),
    ...baseTime,
  },
  table => [index('fk_category_parent').on(table.parentId)]
)
/*
export const users = mysqlTable("users", {
    id: int(),
}, (t) => [
    index('custom_name').on(t.id)
]);

*/

export const goal = mysqlTable(
  'goal',
  {
    ...baseId,
    userId: int('user_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    name: varchar({ length: 255 }).notNull(),
    targetAmount: decimal('target_amount', { precision: 15, scale: 2 }).notNull(),
    currentAmount: decimal('current_amount', { precision: 15, scale: 2 }).default('0.00'),
    dueDate: datetime('due_date', { mode: 'string' }).notNull(),
    ...baseTime,
  },
  table => [primaryKey({ columns: [table.id], name: 'goal_id' })]
)

export const investment = mysqlTable(
  'investment',
  {
    ...baseId,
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
    ...baseTime,
  },
  table => [primaryKey({ columns: [table.id], name: 'investment_id' })]
)

export const loan = mysqlTable(
  'loan',
  {
    ...baseId,
    userId: int('user_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    amount: decimal({ precision: 15, scale: 2 }).notNull(),
    interestRate: decimal('interest_rate', { precision: 5, scale: 2 }).notNull(),
    startDate: datetime('start_date', { mode: 'string' }).notNull(),
    endDate: datetime('end_date', { mode: 'string' }).notNull(),
    monthlyPayment: decimal('monthly_payment', { precision: 15, scale: 2 }).notNull(),
    remainingBalance: decimal('remaining_balance', { precision: 15, scale: 2 }).notNull(),
    ...baseTime,
  },
  table => [primaryKey({ columns: [table.id], name: 'loan_id' })]
)

export const reports = mysqlTable(
  'reports',
  {
    ...baseId,
    userId: int('user_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    reportType: mysqlEnum('report_type', ['monthly', 'annual']).notNull(),
    startDate: datetime('start_date', { mode: 'string' }).notNull(),
    endDate: datetime('end_date', { mode: 'string' }).notNull(),
    generatedAt: datetime('generated_at', { mode: 'string' }).default(sql`(CURRENT_TIMESTAMP)`),
    data: json().notNull(),
    ...baseTime,
  },
  table => [primaryKey({ columns: [table.id], name: 'reports_id' })]
)

export const transaction = mysqlTable(
  'transaction',
  {
    ...baseId,
    accountId: int('account_id')
      .notNull()
      .references(() => account.id, { onDelete: 'cascade' }),
    accountingDate: datetime('accounting_date', { mode: 'string' }).notNull(),
    categoryId: int('category_id').references(() => category.id, { onDelete: 'set null' }),
    simplifiedLabel: varchar('simplified_label', { length: 255 }),
    reference: varchar('reference', { length: 255 }),
    additionalInfo: text('additional_info'),
    operationTypeId: int('operation_type_id').references(() => operationType.id, {
      onDelete: 'set null',
    }),
    type: mysqlEnum(['income', 'expense']).notNull(),
    amount: decimal({ precision: 15, scale: 2 }).notNull().default('0.00'),
    valueDate: datetime('value_date', { mode: 'string' }).notNull(),
    operationDate: datetime({ mode: 'string' }).notNull(),
    operationPointing: tinyint('operation_pointing'),
    recurring: tinyint().default(0),
    ...baseTime,
  },
  table => [primaryKey({ columns: [table.id], name: 'transaction_id' })]
)
export const transictionSelectSchema = createSelectSchema(transaction)

export const bankTransaction = mysqlTable(
  'bank_transaction',
  {
    ...baseId,
    accountId: int('account_id').notNull(),
    accountingDate: datetime('accounting_date', { mode: 'string' }),
    simplifiedLabel: varchar('simplified_label', { length: 255 }),
    operationLabel: varchar('operation_label', { length: 255 }),
    reference: varchar('reference', { length: 255 }),
    additionalInfo: text('additional_info'),
    operationType: varchar('operation_type', { length: 255 }),
    category: varchar('category', { length: 255 }),
    subCategory: varchar('sub_category', { length: 255 }),
    debit: decimal({ precision: 15, scale: 2 }),
    credit: decimal({ precision: 15, scale: 2 }),
    operationDate: datetime('operation_date', { mode: 'string' }),
    valueDate: datetime('value_date', { mode: 'string' }),
    operationPointing: tinyint('operation_pointing'),
    ...baseTime,
  },
  table => [primaryKey({ columns: [table.id], name: 'bank_transaction_id' })]
)

export const operationType = mysqlTable(
  'operation_type',
  {
    ...baseId,
    label: varchar({ length: 100 }).notNull(),
    ...baseTime,
  },
  table => [primaryKey({ columns: [table.id], name: 'operation_type_id' })]
)

export const user = mysqlTable(
  'user',
  {
    ...baseId,
    username: varchar({ length: 255 }).notNull(),
    role: mysqlEnum(['admin', 'user']).default('user'),
    email: varchar({ length: 255 }).notNull(),
    password: varchar({ length: 255 }).notNull(),
    ...baseTime,
  },
  table => [primaryKey({ columns: [table.id], name: 'user_id' })]
)

export const alert = mysqlTable(
  'alert',
  {
    ...baseId,
    userId: int('user_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    title: varchar({ length: 255 }).notNull(),
    description: varchar({ length: 255 }).notNull(),
    type: varchar({ length: 255 }).notNull(),
    category: int('category_id').references(() => category.id, { onDelete: 'set null' }),
    threshold: decimal({ precision: 15, scale: 2 }).notNull(),
    condition: varchar({ length: 255 }).notNull(),
    priority: varchar({ length: 255 }).notNull(),
    frequency: varchar({ length: 255 }).notNull(),
    active: tinyint().default(1).notNull(),
    ...baseTime,
  },
  table => [primaryKey({ columns: [table.id], name: 'alert_id' })]
)
