import { defineStore } from 'pinia'
import type { ApiResponse } from '~~/shared/models/api-response.model'

export interface Budget {
  id: number
  userId: number
  name: string
  amount: string // decimal
  startDate: string
  endDate: string
  categoryId?: number // can be null
}

export const useBudgetStore = defineStore('BudgetStore', {
  state: () => ({
    budgets: [] as Budget[],
  }),
  actions: {
    async getAll() {
      const result = await $fetch<ApiResponse<Budget[]>>('/api/budget', {
        method: 'GET',
      })
      if (result.data) {
        this.budgets = result.data
      }
      return this.budgets
    },
    async findById(id: number) {
      try {
        const result = await $fetch<ApiResponse<Budget>>(`/api/budget/${id}`, {
          method: 'GET',
        })
        if (result.success && result.data) {
          const index = this.budgets.findIndex(b => b.id === id)
          if (index !== -1) {
            this.budgets[index] = result.data
          } else {
            this.budgets.push(result.data)
          }
        }
        return result.data
      } catch (error) {
        console.error('Error finding budget:', error)
        throw error
      }
    },
    async create(body: Omit<Budget, 'id'>) {
      try {
        const result = await $fetch<ApiResponse<Budget>>('/api/budget', {
          method: 'POST',
          body,
        })
        if (result.success && result.data) {
          this.budgets.push(result.data)
        }
        return result.data
      } catch (error) {
        console.error('Error creating budget:', error)
        throw error
      }
    },
    async update(body: Partial<Budget> & { id: number }) {
      try {
        const result = await $fetch<ApiResponse<Budget>>(`/api/budget/${body.id}`, {
          method: 'PATCH',
          body,
        })
        if (result.success && result.data) {
          const index = this.budgets.findIndex(b => b.id === body.id)
          if (index !== -1) {
            this.budgets[index] = { ...this.budgets[index], ...result.data }
          }
        }
        return result.data
      } catch (error) {
        console.error('Error updating budget:', error)
        throw error
      }
    },
    async delete(id: number) {
      try {
        const result = await $fetch<ApiResponse<any>>(`/api/budget/${id}`, {
          method: 'DELETE',
        })
        if (result.success) {
          this.budgets = this.budgets.filter(b => b.id !== id)
        }
        return result.message
      } catch (error) {
        console.error('Error deleting budget:', error)
        throw error
      }
    },
  },
})
