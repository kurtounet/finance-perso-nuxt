<template>
  <section class="section-page">
    <h1 class="pb-2 text-2xl font-bold">Home</h1>
    <panel-statistic-card-dash-board />
    <charts-panel-dash-board />
    <div class="overflow-hidden rounded-lg bg-white shadow">
      <div class="flex items-center justify-between border-b p-4">
        <h3 class="font-semibold">Dernières transactions</h3>
        <button
          class="flex items-center rounded-md bg-blue-600 px-3 py-1 text-sm text-white hover:bg-blue-700"
          @click="showAddTransaction = true"
        >
          <i class="fas fa-plus mr-1" /> Ajouter
        </button>
      </div>
      <div class="divide-y">
        <template v-for="transaction in transactions" :key="transaction.id">
          <TransactionCard :transaction="transaction" />
        </template>
      </div>
      <div class="border-t p-4 text-center">
        <NuxtLink to="/transaction" class="text-blue-600 hover:underline"
          >Voir toutes les transactions</NuxtLink
        >
      </div>
    </div>
    <!-- Add Transaction Modal -->
    <div v-if="showAddTransaction" class="fixed inset-0 z-50 overflow-y-auto">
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
                  Nouvelle transaction
                </h3>
                <div class="space-y-4">
                  <div>
                    <label for="transactionType" class="block text-sm font-medium text-gray-700"
                      >Type</label
                    >
                    <select
                      id="transactionType"
                      v-model="form.type"
                      class="mt-1 block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                    >
                      <option value="depense">Dépense</option>
                      <option value="revenu">Revenu</option>
                    </select>
                  </div>
                  <div>
                    <label for="transactionAmount" class="block text-sm font-medium text-gray-700"
                      >Montant</label
                    >
                    <input
                      id="transactionAmount"
                      v-model="form.amount"
                      type="number"
                      class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                      placeholder="0,00 €"
                    />
                  </div>
                  <div>
                    <label
                      for="transactionDescription"
                      class="block text-sm font-medium text-gray-700"
                      >Description</label
                    >
                    <input
                      id="transactionDescription"
                      v-model="form.description"
                      type="text"
                      class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                      placeholder="Ex: Courses"
                    />
                  </div>
                  <div>
                    <label for="transactionCategory" class="block text-sm font-medium text-gray-700"
                      >Catégorie</label
                    >
                    <select
                      id="transactionCategory"
                      v-model="form.category"
                      class="mt-1 block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                    >
                      <option
                        v-for="category in categories"
                        :key="category.id"
                        :value="category.name"
                      >
                        {{ category.name }}
                      </option>
                    </select>
                  </div>
                  <div>
                    <label for="transactionDate" class="block text-sm font-medium text-gray-700"
                      >Date</label
                    >
                    <input
                      id="transactionDate"
                      v-model="form.date"
                      type="date"
                      class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
            <button
              type="button"
              class="inline-flex w-full justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:ml-3 sm:w-auto sm:text-sm"
              @click="saveTransaction"
            >
              Enregistrer
            </button>
            <button
              type="button"
              class="mt-3 inline-flex w-full justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-base font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:ml-3 sm:mt-0 sm:w-auto sm:text-sm"
              @click="showAddTransaction = false"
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
import { useCategoryStore } from '@/stores/category.store'
import { useTransactionStore } from '@/stores/transaction.store'
import { storeToRefs } from 'pinia'

definePageMeta({ layout: 'dashboard' })

const showAddTransaction = ref(false)

const transactionStore = useTransactionStore()
const { transactions } = storeToRefs(transactionStore)

const categoryStore = useCategoryStore()
const { categories } = storeToRefs(categoryStore)

// const recentTransactions: Transaction[] = computed(() =>
//   [...transactions.value]
//     .sort((a, b) => new Date(b.accountingDate).getTime() - new Date(a.accountingDate).getTime())
//     .slice(0, 5)
// )

const form = ref({
  type: 'expense',
  amount: null,
  description: '',
  category: categories.value.find(c => c.type === 'expense')?.name || '',
  date: new Date().toISOString().split('T')[0],
})

function saveTransaction() {
  if (!form.value.description || !form.value.amount || !form.value.category) {
    alert('Veuillez remplir tous les champs.')
    return
  }
  const category = categories.value.find(c => c.name === form.value.category)

  // transactionStore.create({
  //   ...form.value,
  //   amount: form.value.amount,
  //   icon: category?.icon || 'fas fa-tag',
  // })
  showAddTransaction.value = false
  // Reset form
  form.value = {
    type: 'expense',
    amount: null,
    description: '',
    category: categories.value.find(c => c.type === 'expense')?.name || '',
    date: new Date().toISOString().split('T')[0],
  }
}
</script>
