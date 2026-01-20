<template>
  <section class="section-page">
    <h1 class="pb-2 text-2xl font-bold">Statistiques</h1>

    <!-- Filtres -->
    <div class="flex items-center justify-end gap-4 rounded-lg bg-white p-4 shadow">
      <select v-model="selectedPeriod" class="rounded-md border px-3 py-2 text-sm">
        <option value="week">Cette semaine</option>
        <option value="month">Ce mois</option>
        <option value="year">Cette année</option>
        <option value="all">Toujours</option>
      </select>
    </div>

    <!-- Cartes résumé -->
    <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
      <div class="rounded-lg bg-white p-6 shadow">
        <h3 class="text-gray-500">Revenus Totaux</h3>
        <p class="text-3xl font-bold text-green-600">{{ stats.income.toFixed(2) }} €</p>
      </div>
      <div class="rounded-lg bg-white p-6 shadow">
        <h3 class="text-gray-500">Dépenses Totales</h3>
        <p class="text-3xl font-bold text-red-600">{{ stats.expense.toFixed(2) }} €</p>
      </div>
      <div class="rounded-lg bg-white p-6 shadow">
        <h3 class="text-gray-500">Solde</h3>
        <p
          class="text-3xl font-bold"
          :class="stats.balance >= 0 ? 'text-gray-800' : 'text-red-600'"
        >
          {{ stats.balance.toFixed(2) }} €
        </p>
      </div>
    </div>

    <!-- Graphiques -->
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div class="rounded-lg bg-white p-6 shadow">
        <h3 class="mb-4 font-semibold">Dépenses par Catégorie</h3>
        <DoughnutChart :chart-data="spendingByCategoryChartData" />
      </div>
      <div class="rounded-lg bg-white p-6 shadow">
        <h3 class="mb-4 font-semibold">Revenus vs Dépenses</h3>
        <LineChart :chart-data="incomeVsExpenseChartData" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useTransactionStore } from '@/stores/transaction.store'
import { useCategoryStore } from '@/stores/category.store'
import { storeToRefs } from 'pinia'
// import { DoughnutChart, LineChart } from 'vue-chartjs';
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
} from 'chart.js'

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler
)

definePageMeta({ layout: 'dashboard' })

const transactionStore = useTransactionStore()
const { transactions } = storeToRefs(transactionStore)
const categoryStore = useCategoryStore()
const { categories } = storeToRefs(categoryStore)

const selectedPeriod = ref('month')

const filteredTransactions = computed(() => {
  const now = new Date()
  let startDate = new Date(0)

  if (selectedPeriod.value === 'week') {
    startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay())
  } else if (selectedPeriod.value === 'month') {
    startDate = new Date(now.getFullYear(), now.getMonth(), 1)
  } else if (selectedPeriod.value === 'year') {
    startDate = new Date(now.getFullYear(), 0, 1)
  }

  return transactions.value.filter(t => new Date(t.date) >= startDate)
})

const stats = computed(() => {
  const income = filteredTransactions.value
    .filter(t => t.type === 'revenu')
    .reduce((sum, t) => sum + t.amount, 0)
  const expense = filteredTransactions.value
    .filter(t => t.type === 'depense')
    .reduce((sum, t) => sum + t.amount, 0)
  return { income, expense, balance: income - expense }
})

const spendingByCategoryChartData = computed(() => {
  const spending = filteredTransactions.value
    .filter(t => t.type === 'depense')
    .reduce(
      (acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount
        return acc
      },
      {} as Record<string, number>
    )

  const labels = Object.keys(spending)
  const data = Object.values(spending)
  const backgroundColors = labels.map(
    label => categories.value.find(c => c.name === label)?.color || '#cccccc'
  )

  return {
    labels,
    datasets: [{ data, backgroundColor: backgroundColors }],
  }
})

const incomeVsExpenseChartData = computed(() => {
  // Simplified: grouping by month for the last year
  const labels = Array.from({ length: 12 }, (_, i) =>
    new Date(0, i).toLocaleString('fr-FR', { month: 'short' })
  )
  const incomeData = Array(12).fill(0)
  const expenseData = Array(12).fill(0)

  filteredTransactions.value.forEach(t => {
    const month = new Date(t.date).getMonth()
    if (t.type === 'revenu') incomeData[month] += t.amount
    else expenseData[month] += t.amount
  })

  return {
    labels,
    datasets: [
      {
        label: 'Revenus',
        data: incomeData,
        borderColor: '#10B981',
        tension: 0.1,
        fill: true,
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
      },
      {
        label: 'Dépenses',
        data: expenseData,
        borderColor: '#EF4444',
        tension: 0.1,
        fill: true,
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
      },
    ],
  }
})
</script>
