import { defineStore } from 'pinia'
import type { ApiResponse } from '~~/shared/models/api-response.model'

export interface Report {
  id: number
  userId: number
  reportType: 'monthly' | 'annual'
  startDate: string
  endDate: string
  generatedAt: string
  data: any
}

export const useReportStore = defineStore('ReportStore', {
  state: () => ({
    reports: [] as Report[],
  }),
  actions: {
    async getAll() {
      const result = await $fetch<ApiResponse<Report[]>>('/api/report', {
        method: 'GET',
      })
      if (result.data) {
        this.reports = result.data
      }
      return this.reports
    },
    async findById(id: number) {
      try {
        const result = await $fetch<ApiResponse<Report>>(`/api/report/${id}`, {
          method: 'GET',
        })
        if (result.success && result.data) {
          const index = this.reports.findIndex(a => a.id === id)
          if (index !== -1) {
            this.reports[index] = result.data
          } else {
            this.reports.push(result.data)
          }
        }
        return result.data
      } catch (error) {
        console.error('Error finding report:', error)
        throw error
      }
    },
    async create(body: Omit<Report, 'id' | 'generatedAt'>) {
      try {
        const result = await $fetch<ApiResponse<Report>>('/api/report', {
          method: 'POST',
          body,
        })
        if (result.success && result.data) {
          this.reports.push(result.data)
        }
        return result.data
      } catch (error) {
        console.error('Error creating report:', error)
        throw error
      }
    },
    async update(body: Partial<Report> & { id: number }) {
      try {
        const result = await $fetch<ApiResponse<Report>>(`/api/report/${body.id}`, {
          method: 'PATCH',
          body,
        })
        if (result.success && result.data) {
          const index = this.reports.findIndex(a => a.id === body.id)
          if (index !== -1) {
            this.reports[index] = { ...this.reports[index], ...result.data }
          }
        }
        return result.data
      } catch (error) {
        console.error('Error updating report:', error)
        throw error
      }
    },
    async delete(id: number) {
      try {
        const result = await $fetch<ApiResponse<any>>(`/api/report/${id}`, {
          method: 'DELETE',
        })
        if (result.success) {
          this.reports = this.reports.filter(a => a.id !== id)
        }
        return result.message
      } catch (error) {
        console.error('Error deleting report:', error)
        throw error
      }
    },
  },
})
