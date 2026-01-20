import { db } from '../../utils/db'
import { alert } from '../schemas'

export async function seedAlert() {
  const alerts = [
    {
      userId: 1,
      title: 'Dépenses élevées en alimentation',
      description: 'Alerte si les dépenses en alimentation dépassent 500€ par mois.',
      type: 'budget',
      category: 1, // Assuming category ID 1 exists for 'Alimentation'
      threshold: '500.00',
      condition: 'greater_than',
      priority: 'high',
      frequency: 'monthly',
      active: 1,
    },
    {
      userId: 2,
      title: 'Solde de compte bas',
      description: 'Alerte si le solde du compte courant tombe en dessous de 100€.',
      type: 'account_balance',
      category: null, // No specific category for account balance
      threshold: '100.00',
      condition: 'less_than',
      priority: 'medium',
      frequency: 'daily',
      active: 1,
    },
    {
      userId: 3,
      title: 'Nouvel investissement',
      description: 'Alerte pour tout nouvel investissement supérieur à 1000€.',
      type: 'investment',
      category: null,
      threshold: '1000.00',
      condition: 'greater_than',
      priority: 'low',
      frequency: 'weekly',
      active: 0, // Example of an inactive alert
    },
  ]
  for (const alertData of alerts) {
    await db.insert(alert).values(alertData)
  }
}
