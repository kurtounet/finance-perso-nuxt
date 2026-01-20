import type {
  ICreateTransactionData,
  IUpdateTransactionData,
  ITransaction,
} from './transaction.repository'
import transactionRepository from './transaction.repository'

export const transactionService = {
  async createTransaction(data: ICreateTransactionData): Promise<ITransaction> {
    if (!data || Object.keys(data).length === 0) {
      throw new Error('Transaction data is required.')
    }
    // TODO: Add validation logic here
    return transactionRepository.create(data)
  },

  async getAllTransactions(): Promise<ITransaction[]> {
    return transactionRepository.findAll()
  },

  async getTransactionById(id: number): Promise<ITransaction | null> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    return transactionRepository.findById(id)
  },

  async updateTransaction(id: number, data: IUpdateTransactionData): Promise<ITransaction> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    if (!data || Object.keys(data).length === 0) {
      throw new Error('Update data is required.')
    }
    // TODO: Add validation logic here
    return transactionRepository.update(id, data)
  },

  async deleteTransaction(id: number): Promise<boolean> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    return transactionRepository.delete(id)
  },

  async searchTransactions(criteria: Partial<ITransaction>): Promise<ITransaction[]> {
    if (!criteria || Object.keys(criteria).length === 0) {
      return this.getAllTransactions()
    }
    return transactionRepository.findByCriteria(criteria)
  },
}

export default transactionService
