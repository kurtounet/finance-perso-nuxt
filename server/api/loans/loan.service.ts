import type { ICreateLoanData, IUpdateLoanData, ILoan } from './loan.repository'
import loanRepository from './loan.repository'

export const loanService = {
  async createLoan(data: ICreateLoanData): Promise<ILoan> {
    if (!data || Object.keys(data).length === 0) {
      throw new Error('Loan data is required.')
    }
    // TODO: Add validation logic here
    return loanRepository.create(data)
  },

  async getAllLoans(): Promise<ILoan[]> {
    return loanRepository.findAll()
  },

  async getLoanById(id: number): Promise<ILoan | null> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    return loanRepository.findById(id)
  },

  async updateLoan(id: number, data: IUpdateLoanData): Promise<ILoan> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    if (!data || Object.keys(data).length === 0) {
      throw new Error('Update data is required.')
    }
    // TODO: Add validation logic here
    return loanRepository.update(id, data)
  },

  async deleteLoan(id: number): Promise<boolean> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    return loanRepository.delete(id)
  },

  async searchLoans(criteria: Partial<ILoan>): Promise<ILoan[]> {
    if (!criteria || Object.keys(criteria).length === 0) {
      return this.getAllLoans()
    }
    return loanRepository.findByCriteria(criteria)
  },
}

export default loanService
