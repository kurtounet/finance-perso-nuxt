<template>
  <section class="section-page">
    <h1 class="pb-2 text-2xl font-bold">Alert</h1>
    <!-- Alerts Main Content -->
    <div class="space-y-6 lg:col-span-3">
      <!-- Header with search and add button -->
      <div
        class="flex flex-col items-start justify-between gap-4 rounded-lg bg-white p-4 shadow md:flex-row md:items-center"
      >
        <div>
          <h2 class="text-xl font-bold">Gestion des alertes</h2>
          <p class="text-sm text-gray-500">{{ filteredAlerts.length }} alertes trouvées</p>
        </div>
        <div class="flex w-full flex-col gap-2 md:w-auto md:flex-row">
          <div class="relative">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Rechercher..."
              class="w-full rounded-md border py-2 pl-8 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500 md:w-64"
            />
            <i class="fas fa-search absolute left-3 top-3 text-gray-400"></i>
          </div>
          <button
            class="flex items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            @click="showAddAlert = true"
          >
            <i class="fas fa-plus"></i>
            <span>Nouvelle alerte</span>
          </button>
        </div>
      </div>

      <!-- Alerts summary -->
      <div class="rounded-lg bg-white p-4 shadow">
        <div class="grid grid-cols-1 gap-4 md:grid-cols-4">
          <div class="rounded-lg bg-blue-50 p-4">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-500">Alertes totales</p>
                <p class="text-2xl font-bold">{{ alerts.length }}</p>
              </div>
              <i class="fas fa-bell text-xl text-blue-500"></i>
            </div>
          </div>
          <div class="rounded-lg bg-red-50 p-4">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-500">Alertes urgentes</p>
                <p class="text-2xl font-bold text-red-600">{{ highPriorityAlertsCount }}</p>
              </div>
              <i class="fas fa-exclamation-triangle text-xl text-red-500"></i>
            </div>
          </div>
          <div class="rounded-lg bg-yellow-50 p-4">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-500">Alertes moyennes</p>
                <p class="text-2xl font-bold text-yellow-600">{{ mediumPriorityAlertsCount }}</p>
              </div>
              <i class="fas fa-exclamation-circle text-xl text-yellow-500"></i>
            </div>
          </div>
          <div class="rounded-lg bg-green-50 p-4">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-500">Alertes faibles</p>
                <p class="text-2xl font-bold text-green-600">{{ lowPriorityAlertsCount }}</p>
              </div>
              <i class="fas fa-info-circle text-xl text-green-500"></i>
            </div>
          </div>
        </div>
      </div>

      <!-- Alerts list -->
      <div class="overflow-hidden rounded-lg bg-white shadow">
        <div class="flex items-center justify-between border-b p-4">
          <h3 class="font-semibold">Liste des alertes</h3>
          <div class="flex items-center gap-2">
            <span class="text-sm text-gray-500">Trier par :</span>
            <select v-model="sortBy" class="rounded-md border px-2 py-1 text-sm">
              <option value="date-desc">Date (récent)</option>
              <option value="date-asc">Date (ancien)</option>
              <option value="priority-desc">Priorité (haute)</option>
              <option value="priority-asc">Priorité (basse)</option>
            </select>
          </div>
        </div>

        <!-- Alerts table -->
        <div class="divide-y">
          <template v-if="filteredAlerts.length === 0">
            <div class="p-8 text-center text-gray-500">
              <i class="fas fa-bell-slash mb-2 text-4xl text-gray-300"></i>
              <p>Aucune alerte trouvée</p>
              <button
                class="mt-4 rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                @click="showAddAlert = true"
              >
                Créer une alerte
              </button>
            </div>
          </template>

          <template v-for="alert in paginatedAlerts" :key="alert.id">
            <div
              :class="`alert-card p-4 transition duration-150 ease-in-out hover:bg-gray-50 ${getPriorityClass(alert.priority)}`"
            >
              <div class="flex items-start justify-between">
                <div class="flex items-start space-x-3">
                  <div :class="`mt-1 ${getPriorityIconClass(alert.priority)}`"></div>
                  <div>
                    <p class="font-medium">{{ alert.title }}</p>
                    <p class="mt-1 text-sm text-gray-600">{{ alert.description }}</p>
                    <div class="mt-2 flex flex-wrap gap-2">
                      <span
                        :class="
                          alert.type === 'depense'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-green-100 text-green-800'
                        "
                        class="rounded-full px-2 py-1 text-xs"
                        >{{ alert.type === 'depense' ? 'Dépense' : 'Revenu' }}</span
                      >
                      <span class="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-800">{{
                        formatDate(alert.createdAt)
                      }}</span>
                      <span
                        v-if="alert.triggered"
                        class="rounded-full bg-red-100 px-2 py-1 text-xs text-red-800"
                        >Déclenchée</span
                      >
                    </div>
                  </div>
                </div>
                <div class="text-right">
                  <p class="text-sm font-medium">{{ `Seuil: ${alert.threshold} €` }}</p>
                  <p class="mt-1 text-sm text-gray-500">
                    {{ `Dernier: ${alert.lastValue || '--'} €` }}
                  </p>
                </div>
              </div>
              <div class="mt-3 flex justify-end gap-2">
                <button
                  class="text-xs"
                  :class="
                    alert.active
                      ? 'text-yellow-600 hover:text-yellow-800'
                      : 'text-green-600 hover:text-green-800'
                  "
                  @click="toggleAlertStatus(alert)"
                >
                  <i :class="alert.active ? 'fas fa-toggle-on' : 'fas fa-toggle-off'"></i>
                  <span>{{ alert.active ? 'Désactiver' : 'Activer' }}</span>
                </button>
                <button class="text-xs text-blue-600 hover:text-blue-800" @click="editAlert(alert)">
                  <i class="fas fa-edit"></i> Modifier
                </button>
                <button
                  class="text-xs text-red-600 hover:text-red-800"
                  @click="deleteAlert(alert.id)"
                >
                  <i class="fas fa-trash"></i> Supprimer
                </button>
              </div>
            </div>
          </template>
        </div>

        <!-- Pagination -->
        <div class="flex flex-col items-center justify-between gap-4 border-t p-4 md:flex-row">
          <div class="text-sm text-gray-500">
            Affichage
            <span>{{
              `${Math.min((currentPage - 1) * itemsPerPage + 1, filteredAlerts.length)}-${Math.min(currentPage * itemsPerPage, filteredAlerts.length)}`
            }}</span>
            sur <span>{{ filteredAlerts.length }}</span> alertes
          </div>
          <div class="flex items-center gap-2">
            <button
              :disabled="currentPage === 1"
              :class="{
                'cursor-not-allowed text-gray-400': currentPage === 1,
                'text-blue-600': currentPage > 1,
              }"
              class="rounded-md px-3 py-1"
              @click="prevPage()"
            >
              <i class="fas fa-chevron-left"></i>
            </button>
            <template v-for="page in totalPages" :key="page">
              <button
                :class="{ 'bg-blue-100 text-blue-600': currentPage === page }"
                class="flex h-8 w-8 items-center justify-center rounded-md"
                @click="goToPage(page)"
              >
                <span>{{ page }}</span>
              </button>
            </template>
            <button
              :disabled="currentPage === totalPages"
              :class="{
                'cursor-not-allowed text-gray-400': currentPage === totalPages,
                'text-blue-600': currentPage < totalPages,
              }"
              class="rounded-md px-3 py-1"
              @click="nextPage()"
            >
              <i class="fas fa-chevron-right"></i>
            </button>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-sm text-gray-500">Par page :</span>
            <select v-model="itemsPerPage" class="rounded-md border px-2 py-1 text-sm">
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="25">25</option>
            </select>
          </div>
        </div>
      </div>
    </div>
    <!-- Add/Edit Alert Modal -->
    <div v-if="showAddAlert" class="fixed inset-0 z-50 overflow-y-auto">
      <div
        class="flex min-h-screen items-center justify-center px-4 pb-20 pt-4 text-center sm:block sm:p-0"
      >
        <div class="fixed inset-0 transition-opacity" aria-hidden="true">
          <div class="absolute inset-0 bg-gray-500 opacity-75"></div>
        </div>
        <span class="hidden sm:inline-block sm:h-screen sm:align-middle" aria-hidden="true"
          >&#8203;</span
        >
        <div
          class="inline-block transform overflow-hidden rounded-lg bg-white text-left align-bottom shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:align-middle"
        >
          <div class="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
            <div class="sm:flex sm:items-start">
              <div class="mt-3 w-full text-center sm:ml-4 sm:mt-0 sm:text-left">
                <h3 class="mb-4 text-lg font-medium leading-6 text-gray-900">
                  {{ editingAlert ? 'Modifier alerte' : 'Nouvelle alerte' }}
                </h3>
                <div class="space-y-4">
                  <div>
                    <label for="alertTitle" class="block text-sm font-medium text-gray-700"
                      >Titre de l'alerte</label
                    >
                    <input
                      id="alertTitle"
                      v-model="alertForm.title"
                      type="text"
                      class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                      placeholder="Ex: Dépenses alimentaires élevées"
                    />
                  </div>
                  <div>
                    <label for="alertDescription" class="block text-sm font-medium text-gray-700"
                      >Description</label
                    >
                    <textarea
                      id="alertDescription"
                      v-model="alertForm.description"
                      rows="2"
                      class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                      placeholder="Description optionnelle"
                    ></textarea>
                  </div>
                  <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <label for="alertType" class="block text-sm font-medium text-gray-700"
                        >Type</label
                      >
                      <select
                        id="alertType"
                        v-model="alertForm.type"
                        class="mt-1 block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                      >
                        <option value="depense">Dépense</option>
                        <option value="revenu">Revenu</option>
                      </select>
                    </div>
                    <div>
                      <label for="alertCategory" class="block text-sm font-medium text-gray-700"
                        >Catégorie</label
                      >
                      <select
                        id="alertCategory"
                        v-model="alertForm.category"
                        class="mt-1 block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                      >
                        <option value="">Toutes catégories</option>
                        <template v-for="category in categories" :key="category.id">
                          <option :value="category.id">{{ category.name }}</option>
                        </template>
                      </select>
                    </div>
                  </div>
                  <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <label for="alertThreshold" class="block text-sm font-medium text-gray-700"
                        >Seuil (€)</label
                      >
                      <input
                        id="alertThreshold"
                        v-model="alertForm.threshold"
                        type="number"
                        class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        placeholder="Ex: 300"
                      />
                    </div>
                    <div>
                      <label for="alertCondition" class="block text-sm font-medium text-gray-700"
                        >Condition</label
                      >
                      <select
                        id="alertCondition"
                        v-model="alertForm.condition"
                        class="mt-1 block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                      >
                        <option value="above">Supérieur à</option>
                        <option value="below">Inférieur à</option>
                        <option value="equal">Égal à</option>
                      </select>
                    </div>
                  </div>
                  <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <label for="alertPriority" class="block text-sm font-medium text-gray-700"
                        >Priorité</label
                      >
                      <select
                        id="alertPriority"
                        v-model="alertForm.priority"
                        class="mt-1 block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                      >
                        <option value="high">Haute</option>
                        <option value="medium">Moyenne</option>
                        <option value="low">Basse</option>
                      </select>
                    </div>
                    <div>
                      <label for="alertFrequency" class="block text-sm font-medium text-gray-700"
                        >Fréquence</label
                      >
                      <select
                        id="alertFrequency"
                        v-model="alertForm.frequency"
                        class="mt-1 block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                      >
                        <option value="daily">Quotidienne</option>
                        <option value="weekly">Hebdomadaire</option>
                        <option value="monthly">Mensuelle</option>
                        <option value="instant">Instantanée</option>
                      </select>
                    </div>
                  </div>
                  <div class="flex items-center">
                    <input
                      id="alertActive"
                      v-model="alertForm.active"
                      type="checkbox"
                      class="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <label for="alertActive" class="ml-2 block text-sm text-gray-700"
                      >Alerte active</label
                    >
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
            <button
              type="button"
              class="inline-flex w-full justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:ml-3 sm:w-auto sm:text-sm"
              @click="saveAlert()"
            >
              <span>{{ editingAlert ? 'Enregistrer' : 'Ajouter' }}</span>
            </button>
            <button
              type="button"
              class="mt-3 inline-flex w-full justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-base font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:ml-3 sm:mt-0 sm:w-auto sm:text-sm"
              @click="closeAddAlert()"
            >
              Annuler
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAlertStore } from '@/stores/alert.store'
import { useCategoryStore } from '@/stores/category.store'
import { storeToRefs } from 'pinia'

definePageMeta({
  layout: 'dashboard',
})

const alertStore = useAlertStore()
const { alerts } = storeToRefs(alertStore)

const categoryStore = useCategoryStore()
const { categories } = storeToRefs(categoryStore)

const showAddAlert = ref(false)
const searchQuery = ref('')
const sortBy = ref('date-desc')
const currentPage = ref(1)
const itemsPerPage = ref(10)
const editingAlert = ref<number | null>(null)

const initialAlertForm = {
  title: '',
  description: '',
  type: 'depense',
  category: '',
  threshold: '',
  condition: 'above',
  priority: 'medium',
  frequency: 'monthly',
  active: true,
}
const alertForm = ref({ ...initialAlertForm })
function closeAddAlert() {
  showAddAlert.value = false
  editingAlert.value = null
  // alertForm.value = { ...initialAlertForm }
}
function editAlert(alert: any) {
  editingAlert.value = alert.id
  alertForm.value = {
    title: alert.title,
    description: alert.description,
    type: alert.type,
    category: alert.category,
    threshold: alert.threshold,
    condition: alert.condition,
    priority: alert.priority,
    frequency: alert.frequency,
    active: alert.active,
  }
  showAddAlert.value = true
}

function saveAlert() {
  if (!alertForm.value.title || !alertForm.value.threshold) {
    alert("Veuillez saisir un titre et un seuil pour l'alerte")
    return
  }

  if (editingAlert.value) {
    alertStore.updateAlert({ id: editingAlert.value, ...alertForm.value })
  } else {
    alertStore.addAlert(alertForm.value)
  }

  showAddAlert.value = false
  editingAlert.value = null
  alertForm.value = { ...initialAlertForm }
}

function deleteAlert(id: number) {
  if (confirm('Êtes-vous sûr de vouloir supprimer cette alerte ?')) {
    alertStore.deleteAlert(id)
  }
}

function toggleAlertStatus(alert: any) {
  alertStore.updateAlert({ ...alert, active: !alert.active })
}

function prevPage() {
  if (currentPage.value > 1) {
    currentPage.value--
  }
}

function nextPage() {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
  }
}

function goToPage(page: number) {
  currentPage.value = page
}

function getPriorityClass(priority: string) {
  return (
    {
      high: 'alert-priority-high',
      medium: 'alert-priority-medium',
      low: 'alert-priority-low',
    }[priority] || ''
  )
}

function getPriorityIconClass(priority: string) {
  return (
    {
      high: 'fas fa-exclamation-triangle text-red-500',
      medium: 'fas fa-exclamation-circle text-yellow-500',
      low: 'fas fa-info-circle text-green-500',
    }[priority] || 'fas fa-bell text-gray-400'
  )
}

function formatDate(dateString: string) {
  const date = new Date(dateString)
  return date.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

const filteredAlerts = computed(() => {
  let filtered = [...alerts.value]

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(
      a =>
        a.title.toLowerCase().includes(query) ||
        (a.description && a.description.toLowerCase().includes(query))
    )
  }

  const [sortField, sortDirection] = sortBy.value.split('-')
  filtered.sort((a, b) => {
    if (sortField === 'date') {
      return sortDirection === 'asc'
        ? new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        : new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    } else if (sortField === 'priority') {
      const priorityOrder: { [key: string]: number } = { high: 3, medium: 2, low: 1 }
      return sortDirection === 'asc'
        ? priorityOrder[a.priority] - priorityOrder[b.priority]
        : priorityOrder[b.priority] - priorityOrder[a.priority]
    }
    return 0
  })

  return filtered
})

const paginatedAlerts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  return filteredAlerts.value.slice(start, end)
})

const totalPages = computed(() => {
  return Math.ceil(filteredAlerts.value.length / itemsPerPage.value)
})

const highPriorityAlertsCount = computed(() => {
  return alerts.value.filter(a => a.priority === 'high').length
})

const mediumPriorityAlertsCount = computed(() => {
  return alerts.value.filter(a => a.priority === 'medium').length
})

const lowPriorityAlertsCount = computed(() => {
  return alerts.value.filter(a => a.priority === 'low').length
})
</script>

<style scoped>
.alert-priority-high {
  border-left: 4px solid #ef4444; /* red-500 */
}
.alert-priority-medium {
  border-left: 4px solid #f59e0b; /* yellow-500 */
}
.alert-priority-low {
  border-left: 4px solid #10b981; /* green-500 */
}
</style>
