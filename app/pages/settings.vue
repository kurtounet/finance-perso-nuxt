<template>
  <div class="section-page">
    <h1 class="pb-2 text-2xl font-bold">Paramètres</h1>

    <!-- Section Apparence -->
    <div class="rounded-lg bg-white p-6 shadow">
      <h2 class="mb-4 text-xl font-semibold">Apparence</h2>
      <div class="flex items-center justify-between">
        <label for="theme-toggle" class="text-gray-700">Thème de l'application</label>
        <div class="flex items-center">
          <span class="mr-2 text-sm text-gray-500">Clair</span>
          <label for="theme-toggle" class="relative inline-flex cursor-pointer items-center">
            <input
              id="theme-toggle"
              type="checkbox"
              :checked="settingsStore.theme === 'dark'"
              class="peer sr-only"
              @change="toggleTheme"
            />
            <div
              class="peer h-6 w-11 rounded-full bg-gray-200 after:absolute after:left-[2px] after:top-0.5 after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-blue-600 peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:ring-4 peer-focus:ring-blue-300 dark:border-gray-600 dark:bg-gray-700 dark:peer-focus:ring-blue-800"
            ></div>
          </label>
          <span class="ml-2 text-sm text-gray-500">Sombre</span>
        </div>
      </div>
    </div>

    <!-- Section Données -->
    <div class="rounded-lg bg-white p-6 shadow">
      <h2 class="mb-4 text-xl font-semibold">Gestion des données</h2>
      <div class="space-y-4">
        <button
          class="flex w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 md:w-auto"
          @click="exportData"
        >
          <i class="fas fa-download"></i>
          <span>Exporter mes données</span>
        </button>
        <p class="text-sm text-gray-500">
          Téléchargez une copie de toutes vos données (transactions, catégories, etc.) dans un
          fichier JSON.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useSettingsStore } from '@/stores/settings.store'
import { useTransactionStore } from '@/stores/transaction.store'
import { useCategoryStore } from '@/stores/category.store'
import { useAlertStore } from '@/stores/alert.store'
import { useEpargneStore } from '@/stores/epargne.store'

definePageMeta({
  layout: 'dashboard',
})

const settingsStore = useSettingsStore()

function toggleTheme() {
  const newTheme = settingsStore.theme === 'light' ? 'dark' : 'light'
  settingsStore.setTheme(newTheme)
}

function exportData() {
  const dataToExport = {
    transactions: useTransactionStore().$state.transactions,
    categories: useCategoryStore().$state.categories,
    alerts: useAlertStore().$state.alerts,
    savingsGoals: useEpargneStore().$state.savingsGoals,
  }

  const dataStr = JSON.stringify(dataToExport, null, 2)
  const blob = new Blob([dataStr], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `finance-data-export-${new Date().toISOString().split('T')[0]}.json`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
</script>
