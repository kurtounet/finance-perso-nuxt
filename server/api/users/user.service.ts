import type { ICreateUserData, IUpdateUserData, IUser } from './user.repository'
import userRepository from './user.repository'

export const userService = {
  async createUser(data: ICreateUserData): Promise<IUser> {
    if (!data || Object.keys(data).length === 0) {
      throw new Error('User data is required.')
    }
    // TODO: Add validation logic here
    return userRepository.create(data)
  },

  async getAllUsers(): Promise<IUser[]> {
    return userRepository.findAll()
  },

  async getUserById(id: number): Promise<IUser | null> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    return userRepository.findById(id)
  },

  async updateUser(id: number, data: IUpdateUserData): Promise<IUser> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    if (!data || Object.keys(data).length === 0) {
      throw new Error('Update data is required.')
    }
    // TODO: Add validation logic here
    return userRepository.update(id, data)
  },

  async deleteUser(id: number): Promise<boolean> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    return userRepository.delete(id)
  },

  async searchUsers(criteria: Partial<IUser>): Promise<IUser[]> {
    if (!criteria || Object.keys(criteria).length === 0) {
      return this.getAllUsers()
    }
    return userRepository.findByCriteria(criteria)
  },
}

export default userService
