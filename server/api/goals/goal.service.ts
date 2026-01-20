import type { ICreateGoalData, IUpdateGoalData, IGoal } from './goal.repository'
import goalRepository from './goal.repository'

export const goalService = {
  async createGoal(data: ICreateGoalData): Promise<IGoal> {
    if (!data || Object.keys(data).length === 0) {
      throw new Error('Goal data is required.')
    }
    // TODO: Add validation logic here
    return goalRepository.create(data)
  },

  async getAllGoals(): Promise<IGoal[]> {
    return goalRepository.findAll()
  },

  async getGoalById(id: number): Promise<IGoal | null> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    return goalRepository.findById(id)
  },

  async updateGoal(id: number, data: IUpdateGoalData): Promise<IGoal> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    if (!data || Object.keys(data).length === 0) {
      throw new Error('Update data is required.')
    }
    // TODO: Add validation logic here
    return goalRepository.update(id, data)
  },

  async deleteGoal(id: number): Promise<boolean> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    return goalRepository.delete(id)
  },

  async searchGoals(criteria: Partial<IGoal>): Promise<IGoal[]> {
    if (!criteria || Object.keys(criteria).length === 0) {
      return this.getAllGoals()
    }
    return goalRepository.findByCriteria(criteria)
  },
}

export default goalService
