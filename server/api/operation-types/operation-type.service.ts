import type {
  ICreateOperationTypeData,
  IUpdateOperationTypeData,
  IOperationType,
} from './operation-type.repository'
import operationTypeRepository from './operation-type.repository'

export const operationTypeService = {
  async createOperationType(data: ICreateOperationTypeData): Promise<IOperationType> {
    if (!data || Object.keys(data).length === 0) {
      throw new Error('OperationType data is required.')
    }
    // TODO: Add validation logic here
    return operationTypeRepository.create(data)
  },

  async getAllOperationTypes(): Promise<IOperationType[]> {
    return operationTypeRepository.findAll()
  },

  async getOperationTypeById(id: number): Promise<IOperationType | null> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    return operationTypeRepository.findById(id)
  },

  async updateOperationType(id: number, data: IUpdateOperationTypeData): Promise<IOperationType> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    if (!data || Object.keys(data).length === 0) {
      throw new Error('Update data is required.')
    }
    // TODO: Add validation logic here
    return operationTypeRepository.update(id, data)
  },

  async deleteOperationType(id: number): Promise<boolean> {
    if (!id || id <= 0) {
      throw new Error('Valid ID is required.')
    }
    return operationTypeRepository.delete(id)
  },

  async searchOperationTypes(criteria: Partial<IOperationType>): Promise<IOperationType[]> {
    if (!criteria || Object.keys(criteria).length === 0) {
      return this.getAllOperationTypes()
    }
    return operationTypeRepository.findByCriteria(criteria)
  },
}

export default operationTypeService
