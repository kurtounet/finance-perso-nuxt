import { useAccountStore } from '@/stores/account.store'
import { useCategoryStore } from '@/stores/category.store'
import { useOperationTypeStore } from '@/stores/operations-type.store'
export default defineNuxtPlugin(async () => {
  const categoryStore = useCategoryStore()
  await categoryStore.getAll()

  const operationTypeStore = useOperationTypeStore()
  await operationTypeStore.getAll()

  const accountStore = useAccountStore()
  await accountStore.getAll()
})
