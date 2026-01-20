import { defineStore } from 'pinia'
import { useTransactionStore } from './transaction.store'

export const useStatisticStore = defineStore('StatisticStore', {
  state: () => ({
    // State can be empty if we only use getters
  }),
  getters: {
    totalIncome: state => {
      const transactionStore = useTransactionStore()
      return transactionStore.transactions
        .filter(t => t.type === 'revenu')
        .reduce((sum, t) => sum + t.amount, 0)
    },
    totalExpense: state => {
      const transactionStore = useTransactionStore()
      return transactionStore.transactions
        .filter(t => t.type === 'depense')
        .reduce((sum, t) => sum + t.amount, 0)
    },
    balance(): number {
      // Pinia allows using other getters
      return this.totalIncome - this.totalExpense
    },
    spendingByCategory: state => {
      const transactionStore = useTransactionStore()
      const spending: { [category: string]: number } = {}
      transactionStore.transactions
        .filter(t => t.type === 'depense')
        .forEach(t => {
          if (!spending[t.category]) {
            spending[t.category] = 0
          }
          spending[t.category] += t.amount
        })
      return spending
    },
  },
  actions: {},
})
