import { defineStore } from 'pinia'
import type { ApiResponse } from '~~/shared/models/api-response.model'

export interface Loan {
  id: number
  userId: number
  amount: string
  interestRate: string
  startDate: string
  endDate: string
  monthlyPayment: string
  remainingBalance: string
}

export const useLoanStore = defineStore('LoanStore', {
  state: () => ({
    loans: [] as Loan[],
  }),
  actions: {
    async getAll() {
      const result = await $fetch<ApiResponse<Loan[]>>('/api/loan', {
        method: 'GET',
      })
      if (result.data) {
        this.loans = result.data
      }
      return this.loans
    },
    async findById(id: number) {
      try {
        const result = await $fetch<ApiResponse<Loan>>(`/api/loan/${id}`, {
          method: 'GET',
        })
        if (result.success && result.data) {
          const index = this.loans.findIndex(a => a.id === id)
          if (index !== -1) {
            this.loans[index] = result.data
          } else {
            this.loans.push(result.data)
          }
        }
        return result.data
      } catch (error) {
        console.error('Error finding loan:', error)
        throw error
      }
    },
    async create(body: Omit<Loan, 'id'>) {
      try {
        const result = await $fetch<ApiResponse<Loan>>('/api/loan', {
          method: 'POST',
          body,
        })
        if (result.success && result.data) {
          this.loans.push(result.data)
        }
        return result.data
      } catch (error) {
        console.error('Error creating loan:', error)
        throw error
      }
    },
    async update(body: Partial<Loan> & { id: number }) {
      try {
        const result = await $fetch<ApiResponse<Loan>>(`/api/loan/${body.id}`, {
          method: 'PATCH',
          body,
        })
        if (result.success && result.data) {
          const index = this.loans.findIndex(a => a.id === body.id)
          if (index !== -1) {
            this.loans[index] = { ...this.loans[index], ...result.data }
          }
        }
        return result.data
      } catch (error) {
        console.error('Error updating loan:', error)
        throw error
      }
    },
    async delete(id: number) {
      try {
        const result = await $fetch<ApiResponse<any>>(`/api/loan/${id}`, {
          method: 'DELETE',
        })
        if (result.success) {
          this.loans = this.loans.filter(a => a.id !== id)
        }
        return result.message
      } catch (error) {
        console.error('Error deleting loan:', error)
        throw error
      }
    },
  },
})
