import type {
  ICreateBankTransactionData,
  IUpdateBankTransactionData,
} from './bank-transaction.repository'
import bankTransactionRepository from './bank-transaction.repository'

export const bankTransactionService = {
  async createTransaction(data: ICreateBankTransactionData): Promise<BankTransaction> {
    if (!data || Object.keys(data).length === 0) {
      throw new Error('Bank transaction data is required.')
    }
    // TODO: Add validation logic here
    return bankTransactionRepository.create(data)
  },

  async getAllTransactions(): Promise<BankTransaction[]> {
    return bankTransactionRepository.findAll()
  },

  async getTransactionById(id: number): Promise<BankTransaction | null> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    return bankTransactionRepository.findById(id)
  },

  async updateTransaction(id: number, data: IUpdateBankTransactionData): Promise<BankTransaction> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    if (!data || Object.keys(data).length === 0) {
      throw new Error('Update data is required.')
    }
    // TODO: Add validation logic here
    return bankTransactionRepository.update(id, data)
  },

  async deleteTransaction(id: number): Promise<boolean> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    return bankTransactionRepository.delete(id)
  },

  async searchTransactions(criteria: Partial<BankTransaction>): Promise<BankTransaction[]> {
    if (!criteria || Object.keys(criteria).length === 0) {
      return this.getAllTransactions()
    }
    return bankTransactionRepository.findByCriteria(criteria)
  },
  async getAllCategories(): Promise<any[]> {
    return bankTransactionRepository.getAllCategories()
  },
}

export default bankTransactionService
