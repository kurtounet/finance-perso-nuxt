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

export const useGoalStore = defineStore('GoalStore', {
  state: () => ({
    goals: [] as Goal[],
  }),
  actions: {
    async getAll() {
      const result = await $fetch<ApiResponse<Goal[]>>('/api/goal', {
        method: 'GET',
      })
      if (result.data) {
        this.goals = result.data
      }
      return this.goals
    },
    async findById(id: number) {
      try {
        const result = await $fetch<ApiResponse<Goal>>(`/api/goal/${id}`, {
          method: 'GET',
        })
        if (result.success && result.data) {
          const index = this.goals.findIndex(a => a.id === id)
          if (index !== -1) {
            this.goals[index] = result.data
          } else {
            this.goals.push(result.data)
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
          this.goals.push(result.data)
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
          const index = this.goals.findIndex(a => a.id === body.id)
          if (index !== -1) {
            this.goals[index] = { ...this.goals[index], ...result.data }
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
          this.goals = this.goals.filter(a => a.id !== id)
        }
        return result.message
      } catch (error) {
        console.error('Error deleting goal:', error)
        throw error
      }
    },
  },
})
