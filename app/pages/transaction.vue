<template>
  <section class="section-page">
    <h1 class="pb-2 text-2xl font-bold">Transactions</h1>
    <!-- Transactions Main Content -->
    <div class="space-y-2">
      <!-- Header -->
      <div
        class="flex flex-col items-start justify-between gap-2 rounded-sm bg-white p-2 shadow md:flex-row md:items-center"
      >
        <div>
          <h2 class="text-xl font-bold">Historique des transactions</h2>
          <p class="text-sm text-gray-500">{{ totalItems }} transactions trouvées</p>
        </div>
        <div class="flex w-full flex-col gap-2 md:w-auto md:flex-row">
          <div class="relative">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Rechercher..."
              class="w-full rounded-md border py-1 pl-8 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500 md:w-64"
            />
            <i class="fas fa-search absolute left-3 top-3 text-gray-400"></i>
          </div>
          <button
            class="flex items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            @click="addTransaction()"
          >
            <i class="fas fa-plus"></i>
            <span>Ajouter</span>
          </button>
          <button
            class="flex items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            @click="importCSV()"
          >
            <i class="fas fa-file-upload"></i>
            <span>Importer CSV</span>
            <i v-if="bankTransactionsIsLoaded" class="fas fa-spinner fa-spin text-white-600"></i>
            <div class="flex flex-col items-center gap-2">
              <span v-if="bankTransactionsIsLoaded">{{ importedCount }} Importées</span>
            </div>
          </button>
          <p v-if="error" class="text-red-600">{{ error }}</p>
        </div>
      </div>
      <!-- Date filter -->
      <Datefilter :start-date="startDate" :end-date="endDate" @update-dates="handlerUpdateDates" />
      <Categoryfilter @update-categories="handlerUpdateCategories" />
      <!-- Transactions list -->
      <div class="overflow-hidden rounded-sm bg-white shadow">
        <div class="flex items-center justify-between p-4">
          <h3 class="font-semibold">Liste des transactions</h3>
          <div class="flex items-center gap-2">
            <span class="text-sm text-gray-500">Trier par :</span>
            <select v-model="sortBy" class="rounded-md border px-2 py-1 text-sm">
              <option value="date-desc">Date (récent)</option>
              <option value="date-asc">Date (ancien)</option>
              <option value="amount-desc">Montant (Décroissant)</option>
              <option value="amount-asc">Montant (Croissant)</option>
            </select>
            <select v-model="sortByType" class="rounded-md border px-2 py-1 text-sm">
              <option value="all">Tous</option>
              <option value="income">Revenu</option>
              <option value="expense">Depense</option>
            </select>
          </div>
        </div>
        <!-- Pagination -->
        <div class="flex flex-col items-center justify-between gap-4 p-4 md:flex-row">
          <div class="text-sm text-gray-500">
            Affichage
            <span>{{
              `${Math.min(
                (currentPage - 1) * itemsPerPage + 1,
                transactions.length
              )}-${Math.min(currentPage * itemsPerPage, transactions.length)}`
            }}</span>
            sur <span>{{ transactions.length }}</span> transactions
          </div>
          <Pagination
            v-model:current-page="currentPage"
            :total-items="totalItems"
            :items-per-page="itemsPerPage"
            :sibling-count="2"
            :show-edges="true"
            size="md"
            radius="full"
            :show-totals="true"
          />
          <div class="flex items-center gap-2">
            <span class="text-sm text-gray-500">Par page :</span>
            <select v-model="itemsPerPage" class="rounded-md border px-2 py-1 text-sm">
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
              <option value="100">100</option>
            </select>
          </div>
        </div>
        <!-- end Pagination -->
        <!-- Transactions summary -->
        <div
          class="flex flex-col items-start justify-between gap-2 border-b bg-gray-50 px-4 py-3 md:flex-row md:items-center"
        >
          <div class="flex items-center gap-4">
            <div>
              <span class="text-sm text-gray-500">Total revenus :</span>
              <span class="font-medium text-green-600">{{ totalRevenus.toFixed(2) }} €</span>
            </div>
            <div>
              <span class="text-sm text-gray-500">Total dépenses :</span>
              <span class="font-medium text-red-600">{{ totalDepenses.toFixed(2) }} €</span>
            </div>
            <div>
              <span class="text-sm text-gray-500">Solde :</span>
              <span
                :class="{ 'text-green-600': balance >= 0, 'text-red-600': balance < 0 }"
                class="font-medium"
                >{{ balance.toFixed(2) }} €</span
              >
            </div>
          </div>
          <button
            class="flex items-center gap-1 text-sm text-blue-600 hover:underline"
            @click="afaire"
          >
            >
            <i class="fas fa-download"></i>
            <span>Exporter en CSV</span>
          </button>
        </div>

        <!-- Transactions table -->
        <div class="divide-y">
          <template v-if="transactions.length === 0">
            <div class="p-8 text-center text-gray-500">
              <i class="fas fa-exchange-alt mb-2 text-4xl text-gray-300"></i>
              <p>Aucune transaction trouvée</p>
            </div>
          </template>

          <template v-for="transaction in transactions" :key="transaction.id">
            <div class="transaction-card p-2 transition duration-150 ease-in-out hover:bg-gray-50">
              <div class="flex items-center justify-between">
                <div class="flex items-center space-x-3">
                  <div
                    :class="
                      transaction.type === 'expense'
                        ? 'bg-red-100 text-red-600'
                        : 'bg-green-100 text-green-600'
                    "
                    class="rounded-full p-2"
                  >
                    <i
                      v-if="transaction.categoryId"
                      :class="categoryStore.getById(transaction.categoryId)?.icon || 'fas fa-tag'"
                    ></i>
                  </div>
                  <div>
                    <p>N°{{ transaction.id }}</p>
                    <p class="font-medium">{{ transaction.simplifiedLabel }}</p>
                    <div class="flex items-center gap-2">
                      <p v-if="transaction.categoryId" class="text-md text-gray-500">
                        {{ categoryStore.getById(transaction.categoryId)?.name }}
                      </p>
                      <p>>></p>
                      <p v-if="transaction.categoryId" class="text-sm text-gray-500">
                        {{ categoryStore.getById(transaction.categoryId)?.name }}
                      </p>
                    </div>
                  </div>
                </div>
                <div class="text-right">
                  <p class="text-sm text-gray-500">{{ transaction.operationDate }}</p>
                  <p
                    :class="transaction.type === 'expense' ? 'text-red-600' : 'text-green-600'"
                    class="font-medium"
                  >
                    {{ transaction.amount }} €
                  </p>
                </div>
              </div>
              <div class="mt-2 flex justify-end gap-2">
                <button
                  class="text-xs text-blue-600 hover:text-blue-800"
                  @click="editTransaction(transaction)"
                >
                  >
                  <i class="fas fa-edit"></i> Modifier
                </button>
                <button
                  class="text-xs text-red-600 hover:text-red-800"
                  @click="deleteTransaction(transaction.id)"
                >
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
              `${Math.min(
                (currentPage - 1) * itemsPerPage + 1,
                transactions.length
              )}-${Math.min(currentPage * itemsPerPage, transactions.length)}`
            }}</span>
            sur <span>{{ transactions.length }}</span> transactions
          </div>
          <Pagination
            v-model:current-page="currentPage"
            :total-items="totalItems"
            :items-per-page="itemsPerPage"
            :sibling-count="2"
            :show-edges="true"
            size="md"
            radius="full"
            :show-totals="true"
          />
          <div class="flex items-center gap-2">
            <span class="text-sm text-gray-500">Par page :</span>
            <select v-model="itemsPerPage" class="rounded-md border px-2 py-1 text-sm">
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
              <option value="100">100</option>
            </select>
          </div>
        </div>
        <!-- end Pagination -->
      </div>
    </div>
    <!-- Add/Edit Transaction Modal -->
    <ModalDashBoard v-if="showModal">
      <TransactionForm :transaction="transactionToEdit" />
    </ModalDashBoard>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useTransactionStore } from '@/stores/transaction.store'
import { useBankTransactionStore } from '@/stores/bank-transaction.store'
import TransactionForm from '@/components/Forms/TransactionForm.vue'
import { useCategoryStore } from '~/stores/category.store'

const { openModal, showModal } = useModal()
const transactionStore = useTransactionStore()
const categoryStore = useCategoryStore()
await transactionStore.getAll(null) // tu l'avais deja

// ✅ composable
const {
  error,
  // state & binds
  searchQuery,
  // dateRange,
  startDate,
  endDate,
  sortByType,
  sortBy,
  currentPage,
  itemsPerPage,
  // activeCategoryFilter,

  // derives
  //transactions,
  transactions,
  // paginatedTransactions,
  totalItems,
  totalRevenus,
  totalDepenses,
  balance,

  // actions
  handlerUpdateDates,
  handlerUpdateCategories,
  // formatDate,
  // exportCsv,
  importCSV,
  // setDefaultDates,
} = useTransactionFilterServer()

const transactionToEdit = ref<Transaction | NewTransaction>()
const importedCount = computed(() => useBankTransactionStore().bankTransactionsSuccess.length)
const bankTransactionsIsLoaded = computed(() => useBankTransactionStore().bankTransactionsIsLoaded)

function addTransaction() {
  transactionToEdit.value = { ...useTransactionStore().defaultTransaction }
  openModal('Nouvelle transaction', 'Ajouter')
}
function editTransaction(t: Transaction) {
  const transaction = useTransactionStore().transactions.find(tr => tr.id === t.id)
  if (transaction) {
    openModal('Modifier', 'Enregister')
    transactionToEdit.value = {
      ...transaction,
      accountingDate: formatDateForInput(transaction.accountingDate),
      operationDate: formatDateForInput(transaction.operationDate),
      valueDate: formatDateForInput(transaction.valueDate),
    }
  }
}
function deleteTransaction(id: number) {
  if (confirm('Êtes-vous sûr de vouloir supprimer cette transaction ?')) {
    useTransactionStore().delete(id)
  }
}
function afaire() {
  console.log('A faire')
}
definePageMeta({ layout: 'dashboard' })
</script>
