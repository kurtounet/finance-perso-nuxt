import type {
  ICreateInvestmentData,
  IUpdateInvestmentData,
  IInvestment,
} from './investment.repository'
import investmentRepository from './investment.repository'

export const investmentService = {
  async createInvestment(data: ICreateInvestmentData): Promise<IInvestment> {
    if (!data || Object.keys(data).length === 0) {
      throw new Error('Investment data is required.')
    }
    // TODO: Add validation logic here
    return investmentRepository.create(data)
  },

  async getAllInvestments(): Promise<IInvestment[]> {
    return investmentRepository.findAll()
  },

  async getInvestmentById(id: number): Promise<IInvestment | null> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    return investmentRepository.findById(id)
  },

  async updateInvestment(id: number, data: IUpdateInvestmentData): Promise<IInvestment> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    if (!data || Object.keys(data).length === 0) {
      throw new Error('Update data is required.')
    }
    // TODO: Add validation logic here
    return investmentRepository.update(id, data)
  },

  async deleteInvestment(id: number): Promise<boolean> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    return investmentRepository.delete(id)
  },

  async searchInvestments(criteria: Partial<IInvestment>): Promise<IInvestment[]> {
    if (!criteria || Object.keys(criteria).length === 0) {
      return this.getAllInvestments()
    }
    return investmentRepository.findByCriteria(criteria)
  },
}

export default investmentService
