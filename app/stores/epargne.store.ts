import { defineStore } from 'pinia'
import type { ApiResponse } from '~~/shared/models/api-response.model'

export interface Goal {
  id: number
  userId: number
  name: string
  targetAmount: string
  currentAmount: string
  dueDate: string
}

export const useEpargneStore = defineStore('EpargneStore', {
  state: () => ({
    savingsGoals: [] as Goal[], // Renamed to savingsGoals to match original state property
  }),
  actions: {
    async getAll() {
      const result = await $fetch<ApiResponse<Goal[]>>('/api/goal', {
        method: 'GET',
      })
      if (result.data) {
        this.savingsGoals = result.data
      }
      return this.savingsGoals
    },
    async findById(id: number) {
      try {
        const result = await $fetch<ApiResponse<Goal>>(`/api/goal/${id}`, {
          method: 'GET',
        })
        if (result.success && result.data) {
          const index = this.savingsGoals.findIndex(g => g.id === id)
          if (index !== -1) {
            this.savingsGoals[index] = result.data
          } else {
            this.savingsGoals.push(result.data)
          }
        }
        return result.data
      } catch (error) {
        console.error('Error finding goal:', error)
        throw error
      }
    },
    async create(body: Omit<Goal, 'id' | 'currentAmount'>) {
      try {
        const result = await $fetch<ApiResponse<Goal>>('/api/goal', {
          method: 'POST',
          body,
        })
        if (result.success && result.data) {
          this.savingsGoals.push(result.data)
        }
        return result.data
      } catch (error) {
        console.error('Error creating goal:', error)
        throw error
      }
    },
    async update(body: Partial<Goal> & { id: number }) {
      try {
        const result = await $fetch<ApiResponse<Goal>>(`/api/goal/${body.id}`, {
          method: 'PATCH',
          body,
        })
        if (result.success && result.data) {
          const index = this.savingsGoals.findIndex(g => g.id === body.id)
          if (index !== -1) {
            this.savingsGoals[index] = { ...this.savingsGoals[index], ...result.data }
          }
        }
        return result.data
      } catch (error) {
        console.error('Error updating goal:', error)
        throw error
      }
    },
    async delete(id: number) {
      try {
        const result = await $fetch<ApiResponse<any>>(`/api/goal/${id}`, {
          method: 'DELETE',
        })
        if (result.success) {
          this.savingsGoals = this.savingsGoals.filter(g => g.id !== id)
        }
        return result.message
      } catch (error) {
        console.error('Error deleting goal:', error)
        throw error
      }
    },
  },
})
