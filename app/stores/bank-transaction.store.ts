import { defineStore } from 'pinia'
import type { ApiResponse } from '~~/shared/models/api-response.model'

export const useBankTransactionStore = defineStore('BankTransactionStore', {
  state: () => ({
    bankTransactions: [] as BankTransaction[],
    bankTransactionsSuccess: [] as BankTransaction[],
    bankTransactionsCount: 0,
    bankTransactionsIsLoaded: false,
  }),
  actions: {
    async getAll() {
      const result = await $fetch<ApiResponse<BankTransaction[]>>('/api/bank-transactions', {
        method: 'GET',
      })
      if (result.data) {
        this.bankTransactions = result.data
      }
      return this.bankTransactions
    },
    async findById(id: number) {
      try {
        const result = await $fetch<ApiResponse<BankTransaction>>(`/api/bank-transactions/${id}`, {
          method: 'GET',
        })
        if (result.success && result.data) {
          const index = this.bankTransactions.findIndex(t => t.id === id)
          if (index !== -1) {
            this.bankTransactions[index] = result.data
          } else {
            this.bankTransactions.push(result.data)
          }
        }
        return result.data
      } catch (error) {
        console.error('Error finding transaction:', error)
        throw error
      }
    },
    async create(body: Omit<NewBankTransaction, 'id' | 'recurring'>) {
      try {
        const result = await $fetch<ApiResponse<BankTransaction>>('/api/bank-transactions', {
          method: 'POST',
          body,
        })
        if (result.success && result.data) {
          this.bankTransactions.push(result.data)
        }
        return result.data
      } catch (error) {
        console.error('Error creating transaction:', error)
        throw error
      }
    },
    async createMany(transactions: NewBankTransaction[]) {
      this.bankTransactionsIsLoaded = true
      for (const body of transactions) {
        body.accountId = body.accountId || 1
        try {
          const result = await $fetch<ApiResponse<BankTransaction>>('/api/bank-transactions', {
            method: 'POST',
            body,
          })
          console.log('Result from creating bank transaction:', result)
          if (result.success && result.data) {
            this.bankTransactionsCount++
            this.bankTransactions.push(result.data)
            this.bankTransactionsSuccess.push(result.data)
          }
        } catch (error) {
          console.error('Error store creating bank transaction:', error)
          // ici tu peux décider si tu continues ou tu throw
        }
      }
      this.bankTransactionsIsLoaded = false
      // return created
    },
    async update(body: Partial<Transaction> & { id: number }) {
      try {
        const result = await $fetch<ApiResponse<BankTransaction>>(
          `/api/bank-transactions/${body.id}`,
          {
            method: 'PATCH',
            body,
          }
        )
        if (result.success && result.data) {
          const index = this.bankTransactions.findIndex(t => t.id === body.id)
          if (index !== -1) {
            this.bankTransactions[index] = { ...this.bankTransactions[index], ...result.data }
          }
        }
        return result.data
      } catch (error) {
        console.error('Error updating transaction:', error)
        throw error
      }
    },
    async delete(id: number) {
      try {
        const result = await $fetch<ApiResponse<any>>(`/api/bank-transactions/${id}`, {
          method: 'DELETE',
        })
        if (result.success) {
          this.bankTransactions = this.bankTransactions.filter(t => t.id !== id)
        }
        return result.message
      } catch (error) {
        console.error('Error deleting transaction:', error)
        throw error
      }
    },
  },
})
