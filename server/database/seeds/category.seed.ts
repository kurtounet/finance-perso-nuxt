import { db } from '../../utils/db'
import { category } from '../schemas'

export async function seedCategories() {
  // Clear existing data
  await db.delete(category)

  const cats: NewCategory[] = [
    {
      id: 1,
      name: 'Transaction exclue',
      type: 'expense',
      userId: 1,
      parentId: null,
      color: '#f9fafb',
      icon: '',
    },
    {
      id: 2,
      name: `A categoriser - rentree d'argent`,
      type: 'expense',
      userId: 1,
      parentId: null,
      color: '#f9fafb',
      icon: '',
    },
    {
      id: 3,
      name: 'Transports',
      type: 'expense',
      userId: 1,
      parentId: null,
      color: '#f9fafb',
      icon: '',
    },
    {
      id: 4,
      name: 'Shopping et services',
      type: 'expense',
      userId: 1,
      parentId: null,
      color: '#f9fafb',
      icon: '',
    },
    {
      id: 5,
      name: 'Logement - maison',
      type: 'expense',
      userId: 1,
      parentId: null,
      color: '#f9fafb',
      icon: '',
    },
    {
      id: 6,
      name: 'Alimentation',
      type: 'expense',
      userId: 1,
      parentId: null,
      color: '#f9fafb',
      icon: '',
    },
    {
      id: 7,
      name: 'Juridique et administratif',
      type: 'expense',
      userId: 1,
      parentId: null,
      color: '#f9fafb',
      icon: '',
    },
    {
      id: 8,
      name: `A categoriser - sortie d'argent`,
      type: 'expense',
      userId: 1,
      parentId: null,
      color: '#f9fafb',
      icon: '',
    },
    {
      id: 9,
      name: 'Banque et assurances',
      type: 'expense',
      userId: 1,
      parentId: null,
      color: '#f9fafb',
      icon: '',
    },
    {
      id: 10,
      name: 'Sante',
      type: 'expense',
      userId: 1,
      parentId: null,
      color: '#f9fafb',
      icon: '',
    },
    {
      id: 11,
      name: 'Loisirs et vacances',
      type: 'expense',
      userId: 1,
      parentId: null,
      color: '#f9fafb',
      icon: '',
    },
    {
      id: 12,
      name: `Revenus et rentrees d'argent`,
      type: 'expense',
      userId: 1,
      parentId: null,
      color: '#f9fafb',
      icon: '',
    },
  ]
  await db.insert(category).values(cats)

  // We assume the category IDs are 1, 2, 3
  const subCats = [
    {
      parentId: 1,
      userId: 1,
      name: 'Restaurants',
      type: 'expense' as const,
      icon: 'i-lucide-utensils',
      color: '#ff8800',
    },
    {
      parentId: 1,
      userId: 1,
      name: 'Groceries',
      type: 'expense' as const,
      icon: 'i-lucide-shopping-cart',
      color: '#ffaa00',
    },
    {
      parentId: 3,
      userId: 2,
      name: 'Clothing',
      type: 'expense' as const,
      icon: 'i-lucide-shirt',
      color: '#8800ff',
    },
    {
      parentId: 3,
      userId: 2,
      name: 'Electronics',
      type: 'expense' as const,
      icon: 'i-lucide-laptop',
      color: '#0088ff',
    },
  ]

  await db.insert(category).values(subCats)
}
