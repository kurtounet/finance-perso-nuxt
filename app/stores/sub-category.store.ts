import { defineStore } from 'pinia'
import type { ApiResponse } from '~~/shared/models/api-response.model'

export interface SubCategory {
  id: number
  categoryId: number
  name: string
}

export const useSubCategoryStore = defineStore('SubCategoryStore', {
  state: () => ({
    subCategories: [] as SubCategory[],
  }),
  actions: {
    async getAll() {
      const result = await $fetch<ApiResponse<SubCategory[]>>('/api/sub-categories', {
        method: 'GET',
      })
      if (result.data) {
        this.subCategories = result.data
      }
      return this.subCategories
    },
    async findById(id: number) {
      try {
        const result = await $fetch<ApiResponse<SubCategory>>(`/api/sub-categories/${id}`, {
          method: 'GET',
        })
        if (result.success && result.data) {
          const index = this.subCategories.findIndex(a => a.id === id)
          if (index !== -1) {
            this.subCategories[index] = result.data
          } else {
            this.subCategories.push(result.data)
          }
        }
        return result.data
      } catch (error) {
        console.error('Error finding sub-category:', error)
        throw error
      }
    },
    async create(body: Omit<SubCategory, 'id'>) {
      try {
        const result = await $fetch<ApiResponse<SubCategory>>('/api/sub-categories', {
          method: 'POST',
          body,
        })
        if (result.success && result.data) {
          this.subCategories.push(result.data)
        }
        return result.data
      } catch (error) {
        console.error('Error creating sub-category:', error)
        throw error
      }
    },
    async update(body: Partial<SubCategory> & { id: number }) {
      try {
        const result = await $fetch<ApiResponse<SubCategory>>(`/api/sub-categories/${body.id}`, {
          method: 'PATCH',
          body,
        })
        if (result.success && result.data) {
          const index = this.subCategories.findIndex(a => a.id === body.id)
          if (index !== -1) {
            this.subCategories[index] = { ...this.subCategories[index], ...result.data }
          }
        }
        return result.data
      } catch (error) {
        console.error('Error updating sub-category:', error)
        throw error
      }
    },
    async delete(id: number) {
      try {
        const result = await $fetch<ApiResponse<any>>(`/api/sub-categories/${id}`, {
          method: 'DELETE',
        })
        if (result.success) {
          this.subCategories = this.subCategories.filter(a => a.id !== id)
        }
        return result.message
      } catch (error) {
        console.error('Error deleting sub-category:', error)
        throw error
      }
    },
  },
})
