import type { ICreateBudgetData, IUpdateBudgetData, IBudget } from './budget.repository'
import budgetRepository from './budget.repository'

export const budgetService = {
  async createBudget(data: ICreateBudgetData): Promise<IBudget> {
    if (!data || Object.keys(data).length === 0) {
      throw new Error('Budget data is required.')
    }
    // TODO: Add validation logic here
    return budgetRepository.create(data)
  },

  async getAllBudgets(): Promise<IBudget[]> {
    return budgetRepository.findAll()
  },

  async getBudgetById(id: number): Promise<IBudget | null> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    return budgetRepository.findById(id)
  },

  async updateBudget(id: number, data: IUpdateBudgetData): Promise<IBudget> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    if (!data || Object.keys(data).length === 0) {
      throw new Error('Update data is required.')
    }
    // TODO: Add validation logic here
    return budgetRepository.update(id, data)
  },

  async deleteBudget(id: number): Promise<boolean> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    return budgetRepository.delete(id)
  },

  async searchBudgets(criteria: Partial<IBudget>): Promise<IBudget[]> {
    if (!criteria || Object.keys(criteria).length === 0) {
      return this.getAllBudgets()
    }
    return budgetRepository.findByCriteria(criteria)
  },
}

export default budgetService
