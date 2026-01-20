import type { ICreateCategoryData, IUpdateCategoryData, ICategory } from './category.repository'
import categoryRepository from './category.repository'

export const categoryService = {
  async createCategory(data: ICreateCategoryData): Promise<ICategory> {
    if (!data || Object.keys(data).length === 0) {
      throw new Error('Category data is required.')
    }
    // TODO: Add validation logic here
    return categoryRepository.create(data)
  },

  async getAllCategories(): Promise<ICategory[]> {
    return categoryRepository.findAll()
  },

  async getCategoryById(id: number): Promise<ICategory | null> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    return categoryRepository.findById(id)
  },

  async updateCategory(id: number, data: IUpdateCategoryData): Promise<ICategory> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    if (!data || Object.keys(data).length === 0) {
      throw new Error('Update data is required.')
    }
    // TODO: Add validation logic here
    return categoryRepository.update(id, data)
  },

  async deleteCategory(id: number): Promise<boolean> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    return categoryRepository.delete(id)
  },

  async searchCategories(criteria: Partial<ICategory>): Promise<ICategory[]> {
    if (!criteria || Object.keys(criteria).length === 0) {
      return this.getAllCategories()
    }
    return categoryRepository.findByCriteria(criteria)
  },
}

export default categoryService
