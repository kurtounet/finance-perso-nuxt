import { defineStore } from 'pinia'
import type { ApiResponse } from '~~/shared/models/api-response.model'

export interface Alert {
  id: number
  title: string
  description: string
  type: string // 'depense' | 'revenu'
  category?: number // category_id can be null
  threshold: string // decimal
  condition: string // 'above' | 'below' | 'equal'
  priority: string // 'high' | 'medium' | 'low'
  frequency: string // 'daily' | 'weekly' | 'monthly' | 'instant'
  active: boolean
  createdAt: string
  updatedAt: string
}

export const useAlertStore = defineStore('AlertStore', {
  state: () => ({
    alerts: [] as Alert[],
  }),
  actions: {
    async getAll() {
      const result = await $fetch<ApiResponse<Alert[]>>('/api/alerts', {
        method: 'GET',
      })
      if (result.data) {
        this.alerts = result.data
      }
      return this.alerts
    },
    async findById(id: number) {
      try {
        const result = await $fetch<ApiResponse<Alert>>(`/api/alerts/${id}`, {
          method: 'GET',
        })
        if (result.success && result.data) {
          const index = this.alerts.findIndex(a => a.id === id)
          if (index !== -1) {
            this.alerts[index] = result.data
          } else {
            this.alerts.push(result.data)
          }
        }
        return result.data
      } catch (error) {
        console.error('Error finding alert:', error)
        throw error
      }
    },
    async create(body: Omit<Alert, 'id' | 'createdAt' | 'updatedAt'>) {
      try {
        const result = await $fetch<ApiResponse<Alert>>('/api/alerts', {
          method: 'POST',
          body,
        })
        if (result.success && result.data) {
          this.alerts.push(result.data)
        }
        return result.data
      } catch (error) {
        console.error('Error creating alert:', error)
        throw error
      }
    },
    async update(body: Partial<Alert> & { id: number }) {
      try {
        const result = await $fetch<ApiResponse<Alert>>(`/api/alerts/${body.id}`, {
          method: 'PATCH',
          body,
        })
        if (result.success && result.data) {
          const index = this.alerts.findIndex(a => a.id === body.id)
          if (index !== -1) {
            this.alerts[index] = { ...this.alerts[index], ...result.data }
          }
        }
        return result.data
      } catch (error) {
        console.error('Error updating alert:', error)
        throw error
      }
    },
    async delete(id: number) {
      try {
        const result = await $fetch<ApiResponse<any>>(`/api/alerts/${id}`, {
          method: 'DELETE',
        })
        if (result.success) {
          this.alerts = this.alerts.filter(a => a.id !== id)
        }
        return result.message
      } catch (error) {
        console.error('Error deleting alert:', error)
        throw error
      }
    },
  },
})
