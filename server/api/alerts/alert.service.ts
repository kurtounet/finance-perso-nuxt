import type { ICreateAlertData, IUpdateAlertData, IAlert } from './alert.repository'
import alertRepository from './alert.repository'

export const alertService = {
  async createAlert(data: ICreateAlertData): Promise<IAlert> {
    if (!data || Object.keys(data).length === 0) {
      throw new Error('Alert data is required.')
    }
    // TODO: Add validation logic here
    return alertRepository.create(data)
  },

  async getAllAlerts(): Promise<IAlert[]> {
    return alertRepository.findAll()
  },

  async getAlertById(id: number): Promise<IAlert | null> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    return alertRepository.findById(id)
  },

  async updateAlert(id: number, data: IUpdateAlertData): Promise<IAlert> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    if (!data || Object.keys(data).length === 0) {
      throw new Error('Update data is required.')
    }
    // TODO: Add validation logic here
    return alertRepository.update(id, data)
  },

  async deleteAlert(id: number): Promise<boolean> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    return alertRepository.delete(id)
  },

  async searchAlerts(criteria: Partial<IAlert>): Promise<IAlert[]> {
    if (!criteria || Object.keys(criteria).length === 0) {
      return this.getAllAlerts()
    }
    return alertRepository.findByCriteria(criteria)
  },
}

export default alertService
