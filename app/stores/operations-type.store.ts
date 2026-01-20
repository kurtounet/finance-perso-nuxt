import { defineStore } from 'pinia'
import type { ApiResponse } from '~~/shared/models/api-response.model'

export const useOperationTypeStore = defineStore('OperationTypeStore', {
  state: () => ({
    operationTypes: [] as OperationType[],
    importedOperationTypes: [] as NewOperationType[],
  }),
  getters: {
    getById: state => {
      return (id: number) => state.operationTypes.find(ot => ot.id === id)
    },
    getIdByName(): (label: string) => number | null {
      return (label: string) => {
        const fromMain = this.operationTypes.find(c => c.label === label)?.id
        if (fromMain != null) return fromMain

        const fromImported = this.importedOperationTypes.find(c => c.label === label)?.id
        return fromImported ?? null
      }
    },
  },
  actions: {
    addImportedOperationTypes(label: string) {
      const NewOperationType = {
        id: this.importedOperationTypes.length + 1,
        label,
        icon: '',
        color: '#f9fafb',
      }
      this.importedOperationTypes.push(NewOperationType)
    },
    async getAll() {
      const result = await $fetch<ApiResponse<OperationType[]>>('/api/operation-types', {
        method: 'GET',
      })
      if (result.data) {
        this.operationTypes = result.data
      }
      return this.operationTypes
    },
    async findById(id: number) {
      try {
        const result = await $fetch<ApiResponse<OperationType>>(`/api/operation-types/${id}`, {
          method: 'GET',
        })
        if (result.success && result.data) {
          const index = this.operationTypes.findIndex(ot => ot.id === id)
          if (index !== -1) {
            this.operationTypes[index] = result.data
          } else {
            this.operationTypes.push(result.data)
          }
        }
        return result.data
      } catch (error) {
        console.error('Error finding operation type:', error)
        throw error
      }
    },
    async create(body: NewOperationType) {
      try {
        const result = await $fetch<ApiResponse<OperationType>>('/api/operation-types', {
          method: 'POST',
          body,
        })
        if (result.success && result.data) {
          this.operationTypes.push(result.data)
        }
        return result.data
      } catch (error) {
        console.error('Error creating operation type:', error)
        throw error
      }
    },
    async createImported() {
      for (const ot of this.importedOperationTypes) {
        const NewOperationType: NewOperationType = {
          label: ot.label,
          icon: ot.icon || '',
          color: ot.color || '',
        }
        await this.create(NewOperationType)
      }
    },
    async update(body: Partial<OperationType> & { id: number }) {
      try {
        const result = await $fetch<ApiResponse<OperationType>>(`/api/operation-types/${body.id}`, {
          method: 'PATCH',
          body,
        })
        if (result.success && result.data) {
          const index = this.operationTypes.findIndex(ot => ot.id === body.id)
          if (index !== -1) {
            this.operationTypes[index] = { ...this.operationTypes[index], ...result.data }
          }
        }
        return result.data
      } catch (error) {
        console.error('Error updating operation type:', error)
        throw error
      }
    },
    async delete(id: number) {
      try {
        const result = await $fetch<ApiResponse<any>>(`/api/operation-types/${id}`, {
          method: 'DELETE',
        })
        if (result.success) {
          this.operationTypes = this.operationTypes.filter(ot => ot.id !== id)
        }
        return result.message
      } catch (error) {
        console.error('Error deleting operation type:', error)
        throw error
      }
    },
  },
})
