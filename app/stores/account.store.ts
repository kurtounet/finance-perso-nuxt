import { defineStore } from 'pinia'
import type { ApiResponse } from '~~/shared/models/api-response.model'

// export interface Account {
//   id: number
//   userId: number
//   name: string
//   type: 'checking' | 'savings' | 'credit'
//   balance: string
//   currency: string
//   createdAt: string
// }

export const useAccountStore = defineStore('AccountStore', {
  state: () => ({
    accounts: [] as Account[],
    accountSelected: [] as Account[],
  }),
  actions: {
    async getAll() {
      const result = await $fetch<ApiResponse<Account[]>>('/api/accounts', {
        method: 'GET',
      })
      if (result.data) {
        this.accounts = result.data
      }
      return this.accounts
    },
    async findById(id: number) {
      try {
        const result = await $fetch<ApiResponse<Account>>(`/api/accounts/${id}`, {
          method: 'GET',
        })
        if (result.success && result.data) {
          const index = this.accounts.findIndex(a => a.id === id)
          if (index !== -1) {
            this.accounts[index] = result.data
          } else {
            this.accounts.push(result.data)
          }
        }
        return result.data
      } catch (error) {
        console.error('Error finding account:', error)
        throw error
      }
    },
    async create(body: Omit<Account, 'id' | 'createdAt'>) {
      try {
        const result = await $fetch<ApiResponse<Account>>('/api/accounts', {
          method: 'POST',
          body,
        })
        if (result.success && result.data) {
          this.accounts.push(result.data)
        }
        return result.data
      } catch (error) {
        console.error('Error creating account:', error)
        throw error
      }
    },
    async update(body: Partial<Account> & { id: number }) {
      try {
        const result = await $fetch<ApiResponse<Account>>(`/api/accounts/${body.id}`, {
          method: 'PATCH',
          body,
        })
        if (result.success && result.data) {
          const index = this.accounts.findIndex(a => a.id === body.id)
          if (index !== -1) {
            this.accounts[index] = { ...this.accounts[index], ...result.data }
          }
        }
        return result.data
      } catch (error) {
        console.error('Error updating account:', error)
        throw error
      }
    },
    async delete(id: number) {
      try {
        const result = await $fetch<ApiResponse<any>>(`/api/accounts/${id}`, {
          method: 'DELETE',
        })
        if (result.success) {
          this.accounts = this.accounts.filter(a => a.id !== id)
        }
        return result.message
      } catch (error) {
        console.error('Error deleting account:', error)
        throw error
      }
    },
  },
})
