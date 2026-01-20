<template>
  <section class="section-page">
    <h1 class="pb-2 text-2xl font-bold">Categories</h1>
    <!-- Categories Main Content -->
    <div class="space-y-6 lg:col-span-3">
      <!-- Header with search and add button -->
      <div
        class="flex flex-col items-start justify-between gap-4 rounded-lg bg-white p-4 shadow md:flex-row md:items-center"
      >
        <div>
          <h2 class="text-xl font-bold">Gestion des catégories</h2>
          <p class="text-sm text-gray-500">{{ filteredCategories.length }} catégories trouvées</p>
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
            @click="openAddModal()"
          >
            <i class="fas fa-plus"></i>
            <span>Nouvelle catégorie</span>
          </button>
        </div>
      </div>

      <!-- Categories summary -->
      <div class="rounded-lg bg-white p-4 shadow">
        <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div class="rounded-lg bg-blue-50 p-4">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-500">Catégories totales</p>
                <p class="text-2xl font-bold">{{ categories.length }}</p>
              </div>
              <i class="fas fa-tags text-xl text-blue-500"></i>
            </div>
          </div>
          <div class="rounded-lg bg-green-50 p-4">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-500">Catégories revenus</p>
                <p class="text-2xl font-bold text-green-600">{{ incomeCategoriesCount }}</p>
              </div>
              <i class="fas fa-money-bill-wave text-xl text-green-500"></i>
            </div>
          </div>
          <div class="rounded-lg bg-red-50 p-4">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-500">Catégories dépenses</p>
                <p class="text-2xl font-bold text-red-600">{{ expenseCategoriesCount }}</p>
              </div>
              <i class="fas fa-shopping-cart text-xl text-red-500"></i>
            </div>
          </div>
        </div>
      </div>

      <!-- Categories list -->
      <div class="overflow-hidden rounded-lg bg-white shadow">
        <div class="flex items-center justify-between border-b p-4">
          <h3 class="font-semibold">Liste des catégories</h3>
          <div class="flex items-center gap-2">
            <span class="text-sm text-gray-500">Trier par :</span>
            <select v-model="sortBy" class="rounded-md border px-2 py-1 text-sm">
              <option value="name-asc">Nom (A-Z)</option>
              <option value="name-desc">Nom (Z-A)</option>
              <option value="transactions-desc">Transactions (haut)</option>
              <option value="transactions-asc">Transactions (bas)</option>
            </select>
          </div>
        </div>

        <!-- Categories table -->
        <div class="divide-y">
          <template v-if="filteredCategories.length === 0">
            <div class="p-8 text-center text-gray-500">
              <i class="fas fa-tags mb-2 text-4xl text-gray-300"></i>
              <p>Aucune catégorie trouvée</p>
              <button
                class="mt-4 rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                @click="openAddModal()"
              >
                Créer une catégorie
              </button>
            </div>
          </template>

          <template v-for="category in paginatedCategories" :key="category.id">
            <div class="category-card p-4 transition duration-150 ease-in-out hover:bg-gray-50">
              <div class="flex items-center justify-between">
                <div class="flex items-center space-x-3">
                  <div
                    :style="{ backgroundColor: category.color }"
                    class="h-4 w-4 rounded-full"
                  ></div>
                  <div>
                    <p class="font-medium">{{ category.name }}</p>
                    <p
                      :class="category.type === 'depense' ? 'text-red-500' : 'text-green-500'"
                      class="text-sm"
                    >
                      {{ category.type === 'depense' ? 'Dépense' : 'Revenu' }}
                    </p>
                  </div>
                </div>
                <div class="text-right">
                  <p class="text-sm text-gray-500">{{ category.transactionCount }} transactions</p>
                  <p class="text-sm font-medium">
                    {{ category.budget ? category.budget + ' €' : 'Aucun budget' }}
                  </p>
                </div>
              </div>
              <div class="mt-2 flex justify-end gap-2">
                <button
                  class="text-xs text-blue-600 hover:text-blue-800"
                  @click="editCategory(category)"
                >
                  <i class="fas fa-edit"></i> Modifier
                </button>
                <button
                  class="text-xs text-red-600 hover:text-red-800"
                  @click="deleteCategory(category.id)"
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
            Affichage <span>{{ paginationSummary }}</span> sur
            <span>{{ filteredCategories.length }}</span> catégories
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
    <!-- Add/Edit Category Modal -->
    <div v-if="showAddCategory" class="fixed inset-0 z-50 overflow-y-auto">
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
                  {{ editingCategory ? 'Modifier catégorie' : 'Nouvelle catégorie' }}
                </h3>
                <div class="space-y-4">
                  <div>
                    <label for="categoryName" class="block text-sm font-medium text-gray-700"
                      >Nom de la catégorie</label
                    >
                    <input
                      id="categoryName"
                      v-model="categoryForm.name"
                      type="text"
                      class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                      placeholder="Ex: Alimentation"
                    />
                  </div>
                  <div>
                    <label for="categoryType" class="block text-sm font-medium text-gray-700"
                      >Type</label
                    >
                    <select
                      id="categoryType"
                      v-model="categoryForm.type"
                      class="mt-1 block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                    >
                      <option value="depense">Dépense</option>
                      <option value="revenu">Revenu</option>
                    </select>
                  </div>
                  <div>
                    <label for="categoryColor" class="block text-sm font-medium text-gray-700"
                      >Couleur</label
                    >
                    <div class="mt-1 flex items-center">
                      <input
                        id="categoryColor"
                        v-model="categoryForm.color"
                        type="color"
                        class="h-10 w-10 rounded border border-gray-300 p-1"
                      />
                      <span class="ml-2 text-sm">{{ categoryForm.color }}</span>
                    </div>
                  </div>
                  <div>
                    <label for="categoryBudget" class="block text-sm font-medium text-gray-700"
                      >Budget mensuel (optionnel)</label
                    >
                    <input
                      id="categoryBudget"
                      v-model="categoryForm.budget"
                      type="number"
                      class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                      placeholder="Ex: 300"
                    />
                  </div>
                  <div>
                    <label for="categoryIcon" class="block text-sm font-medium text-gray-700"
                      >Icône</label
                    >
                    <select
                      id="categoryIcon"
                      v-model="categoryForm.icon"
                      class="mt-1 block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                    >
                      <option value="fas fa-shopping-cart">Courses</option>
                      <option value="fas fa-home">Logement</option>
                      <option value="fas fa-car">Transport</option>
                      <option value="fas fa-utensils">Restaurant</option>
                      <option value="fas fa-film">Loisirs</option>
                      <option value="fas fa-heartbeat">Santé</option>
                      <option value="fas fa-money-bill-wave">Revenu</option>
                      <option value="fas fa-gift">Cadeaux</option>
                      <option value="fas fa-tag">Autres</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
            <button
              type="button"
              class="inline-flex w-full justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:ml-3 sm:w-auto sm:text-sm"
              @click="saveCategory()"
            >
              <span>{{ editingCategory ? 'Enregistrer' : 'Ajouter' }}</span>
            </button>
            <button
              type="button"
              class="mt-3 inline-flex w-full justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-base font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:ml-3 sm:mt-0 sm:w-auto sm:text-sm"
              @click="closeModal()"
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
import { useCategoryStore, type Category } from '@/stores/category.store'
import { useTransactionStore } from '@/stores/transaction.store'
import { storeToRefs } from 'pinia'

definePageMeta({
  layout: 'dashboard',
})

const categoryStore = useCategoryStore()
const { categories } = storeToRefs(categoryStore)

const transactionStore = useTransactionStore()
const { transactions } = storeToRefs(transactionStore)

const showAddCategory = ref(false)
const editingCategory = ref<number | null>(null)
const searchQuery = ref('')
const sortBy = ref('name-asc')
const currentPage = ref(1)
const itemsPerPage = ref(10)

const initialFormState = {
  name: '',
  type: 'depense' as 'depense' | 'revenu',
  color: '#3b82f6',
  budget: '',
  icon: 'fas fa-tag',
}

const categoryForm = ref({ ...initialFormState })

const categoriesWithTransactionCount = computed(() => {
  return categories.value.map(category => ({
    ...category,
    transactionCount: transactions.value.filter(t => t.category === category.name).length,
  }))
})

const filteredCategories = computed(() => {
  let filtered = [...categoriesWithTransactionCount.value]

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(c => c.name.toLowerCase().includes(query))
  }

  const [sortField, sortDirection] = sortBy.value.split('-')
  filtered.sort((a, b) => {
    if (sortField === 'name') {
      return sortDirection === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
    } else if (sortField === 'transactions') {
      return sortDirection === 'asc'
        ? a.transactionCount - b.transactionCount
        : b.transactionCount - a.transactionCount
    }
    return 0
  })

  return filtered
})

const paginatedCategories = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  return filteredCategories.value.slice(start, end)
})

const totalPages = computed(() => {
  return Math.ceil(filteredCategories.value.length / itemsPerPage.value)
})

const incomeCategoriesCount = computed(() => {
  return categories.value.filter(c => c.type === 'revenu').length
})

const expenseCategoriesCount = computed(() => {
  return categories.value.filter(c => c.type === 'depense').length
})

const paginationSummary = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value + 1
  const end = Math.min(start + itemsPerPage.value - 1, filteredCategories.value.length)
  return `${start}-${end}`
})

function closeModal() {
  showAddCategory.value = false
  editingCategory.value = null
  categoryForm.value = { ...initialFormState }
}

function openAddModal() {
  editingCategory.value = null
  categoryForm.value = { ...initialFormState }
  showAddCategory.value = true
}

function editCategory(category: Category) {
  editingCategory.value = category.id
  categoryForm.value = {
    name: category.name,
    type: category.type,
    color: category.color,
    budget: category.budget || '',
    icon: category.icon,
  }
  showAddCategory.value = true
}

function saveCategory() {
  if (!categoryForm.value.name) {
    alert('Veuillez saisir un nom pour la catégorie')
    return
  }

  const payload = {
    ...categoryForm.value,
    budget: categoryForm.value.budget === '' ? undefined : Number(categoryForm.value.budget),
  }

  if (editingCategory.value) {
    categoryStore.updateCategory({ id: editingCategory.value, ...payload })
  } else {
    categoryStore.addCategory(payload)
  }

  closeModal()
}

function deleteCategory(id: number) {
  if (
    confirm(
      'Êtes-vous sûr de vouloir supprimer cette catégorie ? Les transactions associées ne seront pas supprimées.'
    )
  ) {
    categoryStore.deleteCategory(id)
  }
}

function prevPage() {
  if (currentPage.value > 1) currentPage.value--
}

function nextPage() {
  if (currentPage.value < totalPages.value) currentPage.value++
}

function goToPage(page: number) {
  currentPage.value = page
}
</script>

<style scoped>
.color-preview {
  width: 1.25rem;
  height: 1.25rem;
  border-radius: 9999px;
  border: 1px solid #e5e7eb;
}
</style>
