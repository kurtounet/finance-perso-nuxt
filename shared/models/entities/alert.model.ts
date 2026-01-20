export interface IAlert {
  id: number
  title: string
  description: string
  type: string
  category: number
  threshold: number
  condition: string
  priority: string
  frequency: string
  active: boolean
  createdAt: Date
  updatedAt: Date
}
