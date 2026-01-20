// composables/useImportTransactions.ts
import { ref } from 'vue'
import { readFileAsText } from './useReadFileAsText'
import { parseCSV, type IOptions } from './useCSVParser'
import { toNewTransaction, toNewTransactions } from './useTransactionMapper'
import { useCategoryStore } from '@/stores/category.store'
import { useOperationTypeStore } from '@/stores/operations-type.store'
import { useTransactionStore } from '@/stores/transaction.store'
import { insertTransactiontSchema } from '~~/shared/types/db'

export function useImportTransactions(opts: IOptions = { header: true, fallbackDelimiter: ';' }) {
  const bankTransactions = ref<BankTransaction[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)
  const categoryStore = useCategoryStore()
  const operationTypeStore = useOperationTypeStore()

  // ---------- API principale ----------
  const importCSV = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.csv,text/csv'
    input.onchange = async (e: Event) => {
      const target = e.target as HTMLInputElement | null
      const file = target?.files?.[0]
      if (!file) return
      await importFromFile(file)
      input.value = ''
    }
    input.click()
  }

  const importFromFile = async (file: File) => {
    isLoading.value = true
    error.value = null
    try {
      const text = await readFileAsText(file)
      bankTransactions.value = parseCSV(text, opts)
      for (const bt of bankTransactions.value) {
        if (bt.operationType) {
          const operationTypeId = operationTypeStore.getIdByName(bt.operationType)
          if (operationTypeId === null) {
            operationTypeStore.addImportedOperationTypes(bt.operationType)
          }
        }
        if (bt.category) {
          const category = { name: bt.category, parent: null }
          const categoryId = categoryStore.getIdByName(bt.category)
          if (categoryId === null) {
            categoryStore.setImportCategories(category.name, category.parent)
          }
          const subCategory = { name: bt.subCategory, parent: categoryId }
          const subcategoryId = categoryStore.getIdByName(subCategory.name ?? '')
          if (subcategoryId === null) {
            categoryStore.setImportCategories(subCategory.name ?? '', subCategory.parent)
          }
        }
      }
      await operationTypeStore.createImported()
      await categoryStore.createImported()
      await operationTypeStore.getAll()
      await categoryStore.getAll()
      // useBankTransactionStore().createMany(bankTransactions.value)
      for (const bt of bankTransactions.value) {
        const newTrans = toNewTransaction(bt)
        const validation = insertTransactiontSchema.safeParse(newTrans)
        if (!validation.success) {
          console.log('Transaction:', newTrans)
          console.log('Invalid data', validation.error.message)
          continue
        }
        useTransactionStore().create(newTrans)
      }
      // Exemple d'utilisation du mapper
      /*
      const newTransactions = toNewTransactions(bankTransactions.value, {
        accountId: 1, // ID du compte bancaire
        dateSource: 'operation',
        debitIsNegative: true,
        // Mappings optionnels
        categoryMap: {},
        operationTypeMap: {},
        // Fallbacks
        defaultCategoryId: null,
        defaultSubCategoryId: null,
        defaultOperationType: null,
        strictDate: false,
      } as ConvertOptions)
      console.log('New Transactions:', newTransactions)
      */
      // Remplacer par l'appel au store pour sauvegarder `newTransactions`
      // par exemple: useTransactionStore().createMany(newTransactions)
    } catch (err) {
      console.error(err)
      error.value = err instanceof Error ? err.message : "Echec de l'import CSV"
    } finally {
      isLoading.value = false
    }
  }

  const reset = () => {
    bankTransactions.value = []
    error.value = null
    isLoading.value = false
  }

  return {
    // state
    bankTransactions,
    isLoading,
    error,
    // actions
    importCSV,
    importFromFile,
    reset,
    // utils
    toNewTransactions,
  }
}
