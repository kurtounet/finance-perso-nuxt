import { defineStore } from 'pinia'
import type { ApiResponse } from '~~/shared/models/api-response.model'

export interface Investment {
  id: number
  userId: number
  name: string
  amountInvested: string
  currentValue: string
  investmentType: 'stocks' | 'real_estate' | 'bonds' | 'mutual_funds'
  date: string
}

export const useInvestmentStore = defineStore('InvestmentStore', {
  state: () => ({
    investments: [] as Investment[],
  }),
  actions: {
    async getAll() {
      const result = await $fetch<ApiResponse<Investment[]>>('/api/investment', {
        method: 'GET',
      })
      if (result.data) {
        this.investments = result.data
      }
      return this.investments
    },
    async findById(id: number) {
      try {
        const result = await $fetch<ApiResponse<Investment>>(`/api/investment/${id}`, {
          method: 'GET',
        })
        if (result.success && result.data) {
          const index = this.investments.findIndex(a => a.id === id)
          if (index !== -1) {
            this.investments[index] = result.data
          } else {
            this.investments.push(result.data)
          }
        }
        return result.data
      } catch (error) {
        console.error('Error finding investment:', error)
        throw error
      }
    },
    async create(body: Omit<Investment, 'id'>) {
      try {
        const result = await $fetch<ApiResponse<Investment>>('/api/investment', {
          method: 'POST',
          body,
        })
        if (result.success && result.data) {
          this.investments.push(result.data)
        }
        return result.data
      } catch (error) {
        console.error('Error creating investment:', error)
        throw error
      }
    },
    async update(body: Partial<Investment> & { id: number }) {
      try {
        const result = await $fetch<ApiResponse<Investment>>(`/api/investment/${body.id}`, {
          method: 'PATCH',
          body,
        })
        if (result.success && result.data) {
          const index = this.investments.findIndex(a => a.id === body.id)
          if (index !== -1) {
            this.investments[index] = { ...this.investments[index], ...result.data }
          }
        }
        return result.data
      } catch (error) {
        console.error('Error updating investment:', error)
        throw error
      }
    },
    async delete(id: number) {
      try {
        const result = await $fetch<ApiResponse<any>>(`/api/investment/${id}`, {
          method: 'DELETE',
        })
        if (result.success) {
          this.investments = this.investments.filter(a => a.id !== id)
        }
        return result.message
      } catch (error) {
        console.error('Error deleting investment:', error)
        throw error
      }
    },
  },
})
