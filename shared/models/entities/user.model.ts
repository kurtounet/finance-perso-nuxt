export interface User {
  id: number
  username: string
  role?: 'admin' | 'user'
  email: string
  password?: string
  createdAt?: string
  updatedAt?: string
}
