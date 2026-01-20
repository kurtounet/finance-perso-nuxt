export interface Account {
  id: number
  userId: number
  name: string
  type: 'checking' | 'savings' | 'credit'
  balance: number
  currency: string
  createdAt?: string
  updatedAt?: string
}
