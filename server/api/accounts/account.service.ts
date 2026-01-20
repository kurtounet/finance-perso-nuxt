import type { ICreateAccountData, IUpdateAccountData, IAccount } from './account.repository'
import accountRepository from './account.repository'

export const accountService = {
  async createAccount(data: ICreateAccountData): Promise<IAccount> {
    if (!data || Object.keys(data).length === 0) {
      throw new Error('Account data is required.')
    }
    // TODO: Add validation logic here
    return accountRepository.create(data)
  },

  async getAllAccounts(): Promise<IAccount[]> {
    return accountRepository.findAll()
  },

  async getAccountById(id: number): Promise<IAccount | null> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    return accountRepository.findById(id)
  },

  async updateAccount(id: number, data: IUpdateAccountData): Promise<IAccount> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    if (!data || Object.keys(data).length === 0) {
      throw new Error('Update data is required.')
    }
    // TODO: Add validation logic here
    return accountRepository.update(id, data)
  },

  async deleteAccount(id: number): Promise<boolean> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    return accountRepository.delete(id)
  },

  async searchAccounts(criteria: Partial<IAccount>): Promise<IAccount[]> {
    if (!criteria || Object.keys(criteria).length === 0) {
      return this.getAllAccounts()
    }
    return accountRepository.findByCriteria(criteria)
  },
}

export default accountService
