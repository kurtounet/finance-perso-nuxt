// composables/useTransactionFilter.ts
import { computed, ref, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useTransactionStore } from '@/stores/transaction.store'
import { useCategoryStore } from '@/stores/category.store'
import { exportToCSV } from '@/composables/useExportToCSV'
import type { IUpdateDates } from '~/components/Datefilter.vue'
import type { IUpdateCategoriesFilter } from '~~/shared/models/update-categories-filter.model'

export interface IQueryObject {
  dateRange?: string
  startDate?: string
  endDate?: string
  categories?: number | null // id de categorie
  subCategories?: number | null // id de sous-categorie
  searchQuery?: string
  type?: 'income' | 'expense' | 'all'
  sortBy?: 'date-asc' | 'date-desc' | 'amount-asc' | 'amount-desc'
  page?: number
  itemsPerPage?: number
}

export function useTransactionFilter() {
  // stores
  const transactionStore = useTransactionStore()
  const categoryStore = useCategoryStore()
  const { transactions } = storeToRefs(transactionStore)

  // state UI / filtres
  const searchQuery = ref<string>('')
  const dateRange = ref<string>('all')
  const startDate = ref<string>('') // yyyy-mm-dd
  const endDate = ref<string>('') // yyyy-mm-dd
  const sortByType = ref<'income' | 'expense' | 'all'>('all')
  const sortBy = ref<'date-asc' | 'date-desc' | 'amount-asc' | 'amount-desc'>('date-desc')
  const activeCategoryFilter = ref<IUpdateCategoriesFilter | null>(null)

  // pagination
  const currentPage = ref<number>(1)
  const itemsPerPage = ref<number>(100)

  // helpers
  function setDefaultDates() {
    const today = new Date()
    startDate.value = '' // par defaut pas de borne inferieure
    endDate.value = today.toISOString().split('T')[0] || ''
  }

  onMounted(() => {
    setDefaultDates()
  })

  function handlerUpdateDates(payload: IUpdateDates) {
    dateRange.value = payload.dateRange || 'all'
    startDate.value = payload.startDate || ''
    endDate.value = payload.endDate || ''
    currentPage.value = 1
  }

  function handlerUpdateCategories(payload: IUpdateCategoriesFilter) {
    activeCategoryFilter.value = payload
    currentPage.value = 1
  }

  function formatDate(dateString: string) {
    const date = new Date(dateString)
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)
    if (date.toDateString() === today.toDateString()) return "Aujourd'hui"
    if (date.toDateString() === yesterday.toDateString()) return 'Hier'
    return date.toLocaleDateString('fr-FR')
  }

  // Query object (utile si tu veux appeler ton backend avec ces filtres)
  const queryObject = computed<IQueryObject>(() => ({
    type: sortByType.value,
    categories: activeCategoryFilter.value?.categories ?? null,
    subCategories: activeCategoryFilter.value?.subCategories ?? null,
    startDate: startDate.value || undefined,
    endDate: endDate.value || undefined,
    searchQuery: searchQuery.value || undefined,
    sortBy: sortBy.value,
    page: currentPage.value,
    itemsPerPage: itemsPerPage.value,
    dateRange: dateRange.value,
  }))

  // Filtrage + tri en memoire
  const filteredTransactions = computed(() => {
    let list = [...transactions.value]

    // type
    if (sortByType.value !== 'all') {
      list = list.filter(t => t.type === sortByType.value)
    }

    // categories / sous-categories
    const catId = activeCategoryFilter.value?.categories ?? null
    const subCatId = activeCategoryFilter.value?.subCategories ?? null
    if (catId && !subCatId) {
      const cat = categoryStore.getById(catId)
      if (cat) list = list.filter(t => t.categoryId === cat.id)
    }
    if (subCatId) {
      const sub = categoryStore.getById(subCatId)
      if (sub) list = list.filter(t => t.categoryId === sub.id)
    }
    // search
    if (searchQuery.value) {
      const q = searchQuery.value.toLowerCase()
      list = list.filter(
        t =>
          t.additionalInfo?.toLowerCase().includes(q) ||
          t.simplifiedLabel?.toLowerCase().includes(q) ||
          t.reference?.toLowerCase().includes(q)
      )
    }

    // dates (sur accountingDate, adapte si besoin)
    if (startDate.value && endDate.value) {
      const start = new Date(startDate.value)
      const end = new Date(endDate.value)
      list = list.filter(t => {
        const d = new Date(t.accountingDate)
        return d >= start && d <= end
      })
    }

    // tri
    const [field, dir] = (sortBy.value || 'date-desc').split('-') as [
      'date' | 'amount',
      'asc' | 'desc',
    ]
    list.sort((a, b) => {
      if (field === 'date') {
        const da = new Date(a.accountingDate).getTime()
        const db = new Date(b.accountingDate).getTime()
        return dir === 'asc' ? da - db : db - da
      }
      if (field === 'amount') {
        const aa = Number(a.amount)
        const ab = Number(b.amount)
        return dir === 'asc' ? aa - ab : ab - aa
      }
      return 0
    })

    return list
  })

  // pagination
  const totalItems = computed(() => filteredTransactions.value.length)

  const paginatedTransactions = computed(() => {
    const start = (currentPage.value - 1) * Number(itemsPerPage.value)
    const end = start + Number(itemsPerPage.value)
    return filteredTransactions.value.slice(start, end)
  })

  // totaux
  const totalRevenus = computed(() =>
    filteredTransactions.value
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + Number(t.amount), 0)
  )

  const totalDepenses = computed(() =>
    filteredTransactions.value
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + Number(t.amount), 0)
  )

  const balance = computed(() => totalRevenus.value - totalDepenses.value)

  // export CSV (avec categories pour labels)
  function fnExportToCSV() {
    exportToCSV(categoryStore.categories, filteredTransactions)
  }

  function resetFilters() {
    searchQuery.value = ''
    sortByType.value = 'all'
    sortBy.value = 'date-desc'
    activeCategoryFilter.value = null
    setDefaultDates()
    currentPage.value = 1
  }

  return {
    // state
    searchQuery,
    dateRange,
    startDate,
    endDate,
    sortByType,
    sortBy,
    activeCategoryFilter,
    currentPage,
    itemsPerPage,

    // derives
    filteredTransactions,
    paginatedTransactions,
    totalItems,
    totalRevenus,
    totalDepenses,
    balance,
    queryObject,

    // actions
    handlerUpdateDates,
    handlerUpdateCategories,
    formatDate,
    fnExportToCSV,
    resetFilters,
    setDefaultDates,
  }
}
