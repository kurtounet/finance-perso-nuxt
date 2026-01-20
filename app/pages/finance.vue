<template>
  <section class="space-y-6">
    <h1 class="text-2xl font-bold">Dashboard financier</h1>

    <!-- KPIs -->
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
      <KpiCard label="Solde courant" :value="fmt(kpis.currentBalance)" hint="Fin du dernier mois" />
      <KpiCard label="Revenus (mois)" :value="fmt(kpis.monthIncome)" />
      <KpiCard label="Depenses (mois)" :value="fmt(kpis.monthExpense)" />
      <KpiCard label="Taux d'epargne" :value="kpis.savingRate + '%'" />
      <KpiCard label="Respect budgets" :value="kpis.budgetRespectRate + '%'" />
    </div>

    <!-- Charts -->
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <ChartCard
        class="lg:col-span-2"
        title="Evolution du solde"
        type="line"
        :data="lineData"
        :options="lineOptions"
      />

      <ChartCard
        title="Depenses par categorie"
        type="doughnut"
        :data="doughnutData"
        :options="doughnutOptions"
      />
    </div>

    <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <ChartCard
        class="lg:col-span-3"
        title="Revenus vs Depenses (mois)"
        type="bar"
        :data="barData"
        :options="barOptions"
      />
    </div>

    <!-- Budgets & Goals -->
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div class="rounded-2xl border bg-white p-4 shadow-sm">
        <h3 class="mb-3 text-base font-semibold text-gray-800">Budgets (categories)</h3>
        <ul class="space-y-3">
          <li v-for="c in categoriesWithBudget" :key="c.category">
            <div class="flex justify-between text-sm">
              <span class="text-gray-600">{{ c.category }}</span>
              <span class="font-medium">{{ fmt(c.amount) }} / {{ fmt(c.budget!) }}</span>
            </div>
            <div class="h-2 w-full rounded-full bg-gray-100">
              <div
                class="h-2 rounded-full bg-gray-800"
                :style="{
                  width: Math.min(100, Math.round((c.amount / (c.budget || 1)) * 100)) + '%',
                }"
              />
            </div>
          </li>
        </ul>
      </div>

      <div class="rounded-2xl border bg-white p-4 shadow-sm">
        <h3 class="mb-3 text-base font-semibold text-gray-800">Objectifs</h3>
        <div class="space-y-4">
          <ProgressBar
            v-for="g in goals"
            :key="g.label"
            :label="g.label"
            :current="g.current"
            :target="g.target"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import KpiCard from '~/components/static/KpiCard.vue'
import ChartCard from '~/components/static/ChartCard.vue'
import ProgressBar from '~/components/static/ProgressBar.vue'
import { useFinanceStats } from '~/composables/useFinanceStats'

// Load data
const { monthly, categories, goals, kpis } = useFinanceStats()

// Helpers
function fmt(v: number) {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(v)
}
const COLORS = {
  income: '#16a34a', // green-600
  expense: '#dc2626', // red-600
  balance: '#2563eb', // blue-600
  categories: [
    '#2563eb', // blue
    '#16a34a', // green
    '#dc2626', // red
    '#f59e0b', // amber
    '#9333ea', // purple
    '#06b6d4', // cyan
  ],
}

// Chart datasets
const labels = monthly.map(m => m.month)
const lineData = {
  labels,
  datasets: [
    {
      label: 'Solde',
      data: monthly.map(m => m.balance),
      borderColor: '#2563eb', // blue-600
      backgroundColor: 'rgba(37, 99, 235, 0.2)',
      fill: true,
      tension: 0.35,
    },
    {
      label: 'Revenus',
      data: monthly.map(m => m.income),
      borderColor: '#16a34a', // green-600
      backgroundColor: 'rgba(22, 163, 74, 0.2)',
      fill: false,
      tension: 0.35,
    },
    {
      label: 'Dépenses',
      data: monthly.map(m => m.expense),
      borderColor: '#dc2626', // red-600
      backgroundColor: 'rgba(220, 38, 38, 0.2)',
      fill: false,
      tension: 0.35,
    },
  ],
}
const lineOptions = {
  responsive: true,
  plugins: { legend: { display: true } },
  scales: { y: { ticks: { callback: (v: any) => `${v}€` } } },
}

const barData = {
  labels,
  datasets: [
    {
      label: 'Revenus',
      data: monthly.map(m => m.income),
      backgroundColor: COLORS.income,
    },
    {
      label: 'Dépenses',
      data: monthly.map(m => m.expense),
      backgroundColor: COLORS.expense,
    },
  ],
}
const barOptions = {
  responsive: true,
  plugins: { legend: { display: true } },
  scales: { y: { ticks: { callback: (v: any) => `${v}€` } } },
}

const doughnutData = {
  labels: categories.map(c => c.category),
  datasets: [
    {
      data: categories.map(c => c.amount),
      backgroundColor: COLORS.categories,
    },
  ],
}
const doughnutOptions = {
  plugins: { legend: { position: 'right' } },
}

const categoriesWithBudget = categories.filter(c => c.budget)
</script>

<style scoped>
/* Optionnel: petit ajustement pour eviter le squish des charts */
:deep(canvas) {
  max-height: 320px;
}
</style>
