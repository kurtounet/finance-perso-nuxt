import { db } from '../../utils/db'
import { user } from '../schemas'

export async function seedUsers() {
  const users = [
    {
      username: 'admin',
      email: 'admin@example.com',
      password: 'password', // In a real app, this should be hashed
      role: 'admin' as const,
    },
    {
      username: 'user1',
      email: 'user1@example.com',
      password: 'password',
    },
    {
      username: 'user2',
      email: 'user2@example.com',
      password: 'password',
    },
  ]

  for (const userData of users) {
    await db.insert(user).values(userData)
  }
}
