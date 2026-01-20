import { defineStore } from 'pinia'
import type { ApiResponse } from '~~/shared/models/api-response.model'
import type { Category, NewCategory } from '~~/shared/types/db'

type CategoryType = 'income' | 'expense'

interface CategoryState {
  categories: Category[]
  subCategories: Category[]
  importedCategories: NewCategory[]
  importedsubCategories: NewCategory[]
  /** fast O(1) lookup */
  indexById: Map<number, Category>
  isLoaded: boolean
  isLoading: boolean
  error: string | null
}

function buildIndex(list: Category[]) {
  const map = new Map<number, Category>()
  for (const c of list) map.set(c.id, c)
  return map
}

export const useCategoryStore = defineStore('CategoryStore', {
  state: (): CategoryState => ({
    categories: [],
    subCategories: [],
    importedCategories: [],
    importedsubCategories: [],
    indexById: new Map(),
    isLoaded: false,
    isLoading: false,
    error: null,
  }),

  getters: {
    /** count derive, pas besoin dans le state */
    categoriesCount: s => s.categories.length,

    /** getter curry pour lecture directe */
    getById: s => (id: number) => s.indexById.get(id) ?? null,

    getByType: s => (type: CategoryType) => s.categories.filter(c => c.type === type),

    getByParentId: s => (parentId: number | null) =>
      s.categories.filter(c => c.parentId === parentId),

    getSubCategory: s => (categoryId: number | null, parentId: number | null) =>
      s.categories.filter(c => c.id === categoryId && c.parentId === parentId),

    getByUserId: s => (userId: number) => s.categories.filter(c => c.userId === userId),

    getIdByName(): (name: string) => number | null {
      return (name: string) => {
        const fromMain = this.categories.find(c => c.name === name)?.id
        if (fromMain != null) return fromMain

        const fromImported = this.importedCategories.find(c => c.name === name)?.id
        return fromImported ?? null
      }
    },
    /** categorie par nom (ou null) */
    getByName(): (name: string) => Category | null {
      return (name: string) => this.categories.find(c => c.name === name) ?? null
    },
  },

  actions: {
    /** remplace la liste et reconstruit l index */
    setCategories(list: Category[]) {
      this.categories = list
      this.indexById = buildIndex(list)
    },
    setImportCategories(name: string, parent: number | null = null) {
      const NewCategory = {
        id: this.importedCategories.length + 1,
        name,
        type: 'expense' as CategoryType,
        userId: 1,
        parentId: parent,
        color: '#f9fafb',
        icon: '',
      }
      this.importedCategories.push(NewCategory)
    },

    /** upsert local + index */
    upsertLocal(cat: Category) {
      const idx = this.categories.findIndex(c => c.id === cat.id)
      if (idx === -1) this.categories.push(cat)
      else this.categories[idx] = { ...this.categories[idx], ...cat }
      this.indexById.set(cat.id, { ...(this.indexById.get(cat.id) ?? ({} as Category)), ...cat })
    },

    removeLocal(id: number) {
      this.categories = this.categories.filter(c => c.id !== id)
      this.indexById.delete(id)
    },

    async getAll(): Promise<Category[]> {
      this.isLoading = true
      this.error = null
      try {
        const res = await $fetch<ApiResponse<Category[]>>(`/api/categories`, {
          method: 'GET',
        })
        const data = res.data ?? []
        this.setCategories(data)
        this.isLoaded = true
        return this.categories
      } catch (e: any) {
        console.error('Error loading categories:', e)
        this.error = e?.message ?? 'Unknown error'
        throw e
      } finally {
        this.isLoading = false
      }
    },
    async search(params: string | null) {
      const query = params ? `?${params}` : ''
      try {
        const result = await $fetch<ApiResponse<Category[]>>(`/api/categories${query}`, {
          method: 'GET',
        })
        if (result.success && result.data) {
          this.categories = result.data
        }
        return this.categories
      } catch (error) {
        console.error('Error seaching categories:', error)
        throw error
      }
    },
    async findById(id: number): Promise<Category | null> {
      try {
        const res = await $fetch<ApiResponse<Category>>(`/api/categories/${id}`, { method: 'GET' })
        if (res.success && res.data) {
          this.upsertLocal(res.data)
          return res.data
        }
        return null
      } catch (e) {
        console.error('Error finding category:', e)
        throw e
      }
    },

    async create(body: NewCategory) {
      console.log(body)
      try {
        const result = await $fetch<ApiResponse<Category>>('/api/categories', {
          method: 'POST',
          body,
        })
        console.log(result)
        // if (result.success && result.data) {
        //   this.upsertLocal(result.data)
        //   return result.data
        // }
        // throw new Error('Create failed')
      } catch (e) {
        console.error('Error creating store category:', e)
        throw e
      }
    },
    async createImported() {
      for (const cat of this.importedCategories) {
        const newCat: NewCategory = {
          // id: 0,
          name: cat.name.trim(),
          userId: cat.userId,
          type: cat.type,
          icon: cat.icon || null,
          color: cat.color?.trim() || '#f9fafb',
          parentId: cat.parentId ?? null,
        }
        console.log(newCat)
        await this.create(newCat)
      }
    },

    async update(body: Partial<Omit<Category, 'id'>> & { id: number }): Promise<Category> {
      try {
        const res = await $fetch<ApiResponse<Category>>(`/api/categories/${body.id}`, {
          method: 'PATCH',
          body,
        })
        if (res.success && res.data) {
          this.upsertLocal(res.data)
          return res.data
        }
        throw new Error('Update failed')
      } catch (e) {
        console.error('Error updating category:', e)
        throw e
      }
    },

    async delete(id: number): Promise<boolean> {
      try {
        const res = await $fetch<ApiResponse<{ id: number }>>(`/api/categories/${id}`, {
          method: 'DELETE',
        })
        if (res.success) {
          this.removeLocal(id)
          return true
        }
        return false
      } catch (e) {
        console.error('Error deleting category:', e)
        throw e
      }
    },
  },
})
