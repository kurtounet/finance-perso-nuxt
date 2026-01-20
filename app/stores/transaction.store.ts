import { toNewTransaction } from '@/composables/useTransactionMapper'
import { defineStore } from 'pinia'
import type { ApiResponse } from '~~/shared/models/api-response.model'

export const defaultTransaction: NewTransaction = {
  operationDate: formatDateForInput(new Date()),
  accountingDate: formatDateForInput(new Date()),
  accountId: 1,
  categoryId: 1,
  type: 'expense',
  simplifiedLabel: 'Libelle simplifie',
  reference: 'Reference',
  additionalInfo: 'info supplémentaire',
  operationTypeId: 1,
  amount: '0.00',
  valueDate: formatDateForInput(new Date()),
  operationPointing: 0,
  recurring: 0,
}
type Stats = { revenus: number; depenses: number; balance: number }
export const useTransactionStore = defineStore('TransactionStore', {
  state: () => ({
    transactions: [] as Transaction[],
    defaultTransaction: defaultTransaction,
    transactionsSuccess: [] as Transaction[],
    transactionsCount: 0,
    transactionsIsLoaded: false,
    total: 0,
    stats: { revenus: 0, depenses: 0, balance: 0 } as Stats,
  }),
  actions: {
    async getAll(params: string | null) {
      const query = params ? `?${params}` : ''
      const result = await $fetch<ApiResponse<Transaction[]>>(`/api/transactions${query}`, {
        method: 'GET',
      })
      if (result.data) {
        this.transactions = result.data
      }
      return this.transactions
    },
    async findById(id: number) {
      try {
        const result = await $fetch<ApiResponse<Transaction>>(`/api/transactions/${id}`, {
          method: 'GET',
        })
        if (result.success && result.data) {
          const index = this.transactions.findIndex(t => t.id === id)
          if (index !== -1) {
            this.transactions[index] = result.data
          } else {
            this.transactions.push(result.data)
          }
        }
        return result.data
      } catch (error) {
        console.error('Error finding transaction:', error)
        throw error
      }
    },
    async create(body: NewTransaction) {
      try {
        const result = await $fetch<ApiResponse<Transaction>>('/api/transactions', {
          method: 'POST',
          body,
        })
        if (result.success && result.data) {
          this.transactions.push(result.data)
        }
        return result.data
      } catch (error) {
        console.error('Error creating transaction:', error)
        throw error
      }
    },
    async createMany(transactions: BankTransaction[]) {
      // const created: Transaction[] = []
      for (const body of transactions) {
        const newTrans = toNewTransaction(body)
        console.log('Creating transaction:', newTrans)
      }

      // return created
    },
    async update(body: Partial<Transaction>) {
      console.log('Update transaction:', body.id)
      try {
        const result = await $fetch<ApiResponse<Transaction>>(`/api/transactions/${body.id}`, {
          method: 'PATCH',
          body,
        })
        if (result.success && result.data) {
          const index = this.transactions.findIndex(t => t.id === body.id)
          if (index !== -1) {
            this.transactions[index] = { ...this.transactions[index], ...result.data }
          }
        }
        return result.data
      } catch (error) {
        console.error('Error updating transaction:', error)
        throw error
      }
    },
    // Appel principal (utilisé par useTransactionFilterServer)
    async search(params?: IBackendParams, opts: { signal?: AbortSignal } = {}) {
      try {
        const startTime = Date.now()
        const res = await $fetch<{
          data: Transaction[]
          total: number
          stats?: Stats
          page: number
          perPage: number
        }>('/api/transactions', {
          method: 'GET',
          query: params, // ✅ sérialisation auto des query params
          signal: opts.signal, // ✅ support AbortController
        })

        this.transactions = res.data
        this.total = res.total
        if (res.stats) this.stats = res.stats
        const stopTime = Date.now()
        console.log('Search took', stopTime - startTime, 'ms')
        return this.transactions
      } catch (e) {
        console.error('Error fetching transactions:', e)
        throw e
      }
    },
    // Variante si tu tiens a /api/transactions/search :
    async searchAlt(params?: IBackendParams, opts: { signal?: AbortSignal } = {}) {
      try {
        const startTime = Date.now()
        const res = await $fetch<{ data: Transaction[]; total: number; stats?: Stats }>(
          '/api/transactions/search',
          { method: 'GET', query: params, signal: opts.signal }
        )
        this.transactions = res.data
        this.total = res.total
        if (res.stats) this.stats = res.stats
        const stopTime = Date.now()
        console.log('Search took', stopTime - startTime, 'ms')
        console.log('Result:', this.total, this.transactions.length, this.stats)
        return this.transactions
      } catch (e) {
        console.error('Error fetching transactions (searchAlt):', e)
        throw e
      }
    },
    async delete(id: number) {
      try {
        const result = await $fetch<ApiResponse<{ success: boolean; message: string }>>(
          `/api/transactions/${id}`,
          {
            method: 'DELETE',
          }
        )
        if (result.success) {
          this.transactions = this.transactions.filter(t => t.id !== id)
        }
        return result.message
      } catch (error) {
        console.error('Error deleting transaction:', error)
        throw error
      }
    },
  },
})
