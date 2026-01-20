import { db } from '../../utils/db'
import { operationType } from '../schemas'

export const operationTypes = [
  { id: 1, label: 'Virement', icon: '', color: '#f9fafb' },
  { id: 2, label: 'Virement recu', icon: '', color: '#f9fafb' },
  { id: 3, label: 'Carte bancaire', icon: '', color: '#f9fafb' },
  { id: 4, label: 'Prelevement', icon: '', color: '#f9fafb' },
  { id: 5, label: 'Depot de cheque', icon: '', color: '#f9fafb' },
  { id: 6, label: "Retrait d'especes", icon: '', color: '#f9fafb' },
  { id: 7, label: 'Frais bancaires', icon: '', color: '#f9fafb' },
  { id: 8, label: 'Divers', icon: '', color: '#f9fafb' },
  { id: 9, label: "Depot d'especes", icon: '', color: '#f9fafb' },
]
export async function seedOperationTypes() {
  await db.insert(operationType).values(operationTypes)
}
