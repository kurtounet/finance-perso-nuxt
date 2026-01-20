export interface Category {
  id: number
  userId: number
  name: string
  type: 'income' | 'expense'
  color: string
  icon: string
  parentId: number | null
}
