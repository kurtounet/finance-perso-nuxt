import type { Goal } from '~~/shared/types/db'
export type Money = number
export type GoalStatistic = Omit<
  Goal,
  'id' | 'createdAt' | 'updatedAt' | 'userId' | 'dueDate' | 'icon' | 'color'
>
export interface Monthly {
  month: string // '2025-01', '2025-02', ...
  income: Money
  expense: Money
  balance: Money // end-of-month balance
}

export interface CategorySpending {
  category: string
  amount: Money
  budget?: Money
  color: string
}

// export interface Goal {
//   label: string
//   target: Money
//   current: Money
// }

export function useFinanceStats() {
  // Mock data - replace with your API data
  const monthly: Monthly[] = [
    { month: '2025-01', income: 3200, expense: 2400, balance: 800 },
    { month: '2025-02', income: 3300, expense: 2500, balance: 1600 },
    { month: '2025-03', income: 3100, expense: 2600, balance: 2100 },
    { month: '2025-04', income: 3400, expense: 2700, balance: 2800 },
    { month: '2025-05', income: 3350, expense: 2600, balance: 3550 },
    { month: '2025-06', income: 3500, expense: 2800, balance: 4250 },
  ]

  const categories: CategorySpending[] = [
    { category: 'Logement', amount: 900, budget: 900, color: 'red' },
    { category: 'Alimentation', amount: 480, budget: 500, color: 'green' },
    { category: 'Transport', amount: 150, budget: 200, color: 'blue' },
    { category: 'Loisirs', amount: 220, budget: 250, color: 'yellow' },
    { category: 'Santé', amount: 80, budget: 120, color: 'orange' },
    { category: 'Abonnements', amount: 60, budget: 80, color: 'purple' },
  ]

  const goals: GoalStatistic[] = [
    { name: 'Epargne de precaution', targetAmount: '10000', currentAmount: '4250' },
    { name: 'Voyage', targetAmount: '3000', currentAmount: '1200' },
  ]

  // KPIs
  const totalIncome = monthly.reduce((s, m) => s + m.income, 0)
  const totalExpense = monthly.reduce((s, m) => s + m.expense, 0)
  const saving = totalIncome - totalExpense
  const savingRate = totalIncome ? Math.round((saving / totalIncome) * 100) : 0

  // Current month snapshot
  const current = monthly[monthly.length - 1]
  const budgetRespectRate = Math.round(
    (categories.filter(c => c.budget && c.amount <= c.budget).length / categories.length) * 100
  )

  return {
    monthly,
    categories,
    goals,
    kpis: {
      currentBalance: current.balance,
      monthIncome: current.income,
      monthExpense: current.expense,
      savingRate,
      budgetRespectRate,
    },
  }
}
