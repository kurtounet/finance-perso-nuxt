// composables/useTransactionFilterServer.ts
import { ref, computed, onMounted, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useTransactionStore } from '@/stores/transaction.store'
import { useCategoryStore } from '@/stores/category.store'
import type { IUpdateDates } from '~/components/Datefilter.vue'
import type { IUpdateCategoriesFilter } from '~~/shared/models/update-categories-filter.model'
/** simple debounce sans dépendance */
function debounce<T extends (...args: any[]) => void>(fn: T, delay = 400) {
  let t: any
  return (...args: Parameters<T>) => {
    clearTimeout(t)
    t = setTimeout(() => fn(...args), delay)
  }
}
export type IBackendParams = {
  page: number
  perPage: number
  sort: string
  order: string
  type: string | undefined
  categoryId: number | undefined
  q: string | undefined
  dateFrom: string | undefined
  dateTo: string | undefined
}
export function useTransactionFilterServer() {
  const transactionStore = useTransactionStore()
  const categoryStore = useCategoryStore()
  const { transactions, total } = storeToRefs(transactionStore)
  // NOTE: exposez `total` dans votre store (ex: meta.total) après les appels backend

  // UI state
  const searchQuery = ref<string>('')
  const error = ref<string | null>(null)
  const dateRange = ref<string>('all')
  const startDate = ref<string>('')
  const endDate = ref<string>('')
  const sortByType = ref<'income' | 'expense' | 'all'>('all')
  const sortBy = ref<'date-asc' | 'date-desc' | 'amount-asc' | 'amount-desc'>('date-desc')
  const activeCategoryFilter = ref<IUpdateCategoriesFilter | null>(null)

  // pagination (serveur)
  const currentPage = ref<number>(1)
  const itemsPerPage = ref<number>(100)

  // etats reseau
  const loading = ref(false)

  let abortController: AbortController | null = null

  function setDefaultDates() {
    const today = new Date()
    startDate.value = ''
    endDate.value = today.toISOString().split('T')[0] || ''
  }

  onMounted(() => setDefaultDates())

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

  /** Construit l’objet “neutre” de filtres partagé */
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

  /**
   * Mapping vers les params backend (adaptez les noms si votre API diffère)
   * Exemple d’API attendue:
   *  GET /api/transactions?page=1&perPage=100&sort=date&order=desc&type=income|expense
   *      &categoryId=...&subCategoryId=...&q=...&dateFrom=yyyy-mm-dd&dateTo=yyyy-mm-dd
   */
  const backendParams = computed(() => {
    const q = queryObject.value
    const [field, dir] = (q.sortBy || 'date-desc').split('-') as ['date' | 'amount', 'asc' | 'desc']
    return {
      page: q.page ?? 1,
      perPage: q.itemsPerPage ?? 100,
      sort: field === 'date' ? 'accountingDate' : 'amount',
      order: dir,
      type: q.type === 'all' ? undefined : q.type,
      categoryId: q.subCategories ?? q.categories ?? undefined,
      q: q.searchQuery,
      dateFrom: q.startDate,
      dateTo: q.endDate,
    }
  })

  /** Appel serveur */
  const fetchServer = async () => {
    loading.value = true
    error.value = null

    // Annule l’appel précédent si en cours (utile si l’utilisateur tape)
    if (abortController) abortController.abort()
    abortController = new AbortController()

    try {
      // Adaptez votre store: getAll(params, { signal })
      await transactionStore.searchAlt(backendParams.value, { signal: abortController.signal })
    } catch (e: any) {
      if (e?.name !== 'AbortError') {
        error.value = e?.message || 'Erreur lors du chargement des transactions'
      }
    } finally {
      loading.value = false
    }
  }

  // Debounced fetch (évite spam réseau)
  const debouncedFetch = debounce(fetchServer, 400)

  // Réagit à tous les filtres/pagination/tri/recherche
  watch(
    backendParams,
    () => {
      debouncedFetch()
    },
    { immediate: true, deep: true }
  )

  // Totaux côté serveur (recommandé) — si votre API les renvoie
  // Sinon, vous pouvez calculer côté back et les renvoyer dans la réponse.
  const totalItems = computed(() => total.value ?? 0)

  // Totaux locaux optionnels (si l’API ne les fournit pas)
  const totalRevenus = computed(() =>
    transactions.value
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + Number(t.amount), 0)
  )
  const totalDepenses = computed(() =>
    transactions.value
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + Number(t.amount), 0)
  )
  const balance = computed(() => totalRevenus.value - totalDepenses.value)

  // Export CSV côté serveur (recommandé) : /api/transactions/export?{backendParams}
  // Si vous gardez l’export client, importez exportToCSV et passez transactions.value
  /*
  function fnExportToCSVClient() {
    const { exportToCSV } = import('@/composables/useExportToCSV')
    exportToCSV(
      categoryStore.categories,
      computed(() => transactions.value)
    )
  }
  */
  function importCSV() {}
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
    currentPage,
    itemsPerPage,
    activeCategoryFilter,

    // derives
    transactions, // la liste paginée vient du serveur
    totalItems, // total global (du serveur)
    totalRevenus,
    totalDepenses,
    balance,
    queryObject,
    backendParams,

    // reseau
    loading,
    error,
    refresh: fetchServer,

    // actions
    importCSV,
    // exportCsv,
    handlerUpdateDates,
    handlerUpdateCategories,
    // fnExportToCSVClient,
    resetFilters,
    setDefaultDates,
  }
}
