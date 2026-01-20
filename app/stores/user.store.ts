import { defineStore } from 'pinia'
import type { ApiResponse } from '~~/shared/models/api-response.model'

export interface User {
  id: number
  username: string
  role: 'admin' | 'user'
  email: string
  createdAt: string
  updatedAt: string
}

export const useUserStore = defineStore('UserStore', {
  state: () => ({
    users: [] as User[],
  }),
  actions: {
    async getAll() {
      const result = await $fetch<ApiResponse<User[]>>('/api/user', {
        method: 'GET',
      })
      if (result.data) {
        this.users = result.data
      }
      return this.users
    },
    async findById(id: number) {
      try {
        const result = await $fetch<ApiResponse<User>>(`/api/user/${id}`, {
          method: 'GET',
        })
        if (result.success && result.data) {
          const index = this.users.findIndex(a => a.id === id)
          if (index !== -1) {
            this.users[index] = result.data
          } else {
            this.users.push(result.data)
          }
        }
        return result.data
      } catch (error) {
        console.error('Error finding user:', error)
        throw error
      }
    },
    async create(body: Omit<User, 'id' | 'createdAt' | 'updatedAt' | 'role'>) {
      try {
        const result = await $fetch<ApiResponse<User>>('/api/user', {
          method: 'POST',
          body,
        })
        if (result.success && result.data) {
          this.users.push(result.data)
        }
        return result.data
      } catch (error) {
        console.error('Error creating user:', error)
        throw error
      }
    },
    async update(body: Partial<User> & { id: number }) {
      try {
        const result = await $fetch<ApiResponse<User>>(`/api/user/${body.id}`, {
          method: 'PATCH',
          body,
        })
        if (result.success && result.data) {
          const index = this.users.findIndex(a => a.id === body.id)
          if (index !== -1) {
            this.users[index] = { ...this.users[index], ...result.data }
          }
        }
        return result.data
      } catch (error) {
        console.error('Error updating user:', error)
        throw error
      }
    },
    async delete(id: number) {
      try {
        const result = await $fetch<ApiResponse<any>>(`/api/user/${id}`, {
          method: 'DELETE',
        })
        if (result.success) {
          this.users = this.users.filter(a => a.id !== id)
        }
        return result.message
      } catch (error) {
        console.error('Error deleting user:', error)
        throw error
      }
    },
  },
})
