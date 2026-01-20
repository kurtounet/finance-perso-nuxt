export interface Goal {
  id: number
  userId: number
  name: string
  targetAmount: number
  currentAmount?: number
  dueDate: string
}
