<template>
  <div class="grid grid-cols-1 gap-6 lg:grid-cols-4">
    <!-- Main Dashboard -->
    <div class="space-y-6 lg:col-span-3">
      <!-- Summary Cards -->
      <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div class="rounded-lg bg-white p-4 shadow">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-gray-500">Solde actuel</p>
              <h2 class="text-2xl font-bold">4,850.50 €</h2>
            </div>
            <div class="rounded-full bg-green-100 p-2 text-green-600">
              <i class="fas fa-arrow-up"></i>
            </div>
          </div>
          <div class="mt-4 text-sm text-gray-500">
            <span class="text-green-500">+12%</span> par rapport au mois dernier
          </div>
        </div>
        <div class="rounded-lg bg-white p-4 shadow">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-gray-500">Dépenses</p>
              <h2 class="text-2xl font-bold">1,230.75 €</h2>
            </div>
            <div class="rounded-full bg-red-100 p-2 text-red-600">
              <i class="fas fa-arrow-down"></i>
            </div>
          </div>
          <div class="mt-4 text-sm text-gray-500">
            <span class="text-red-500">-5%</span> par rapport au mois dernier
          </div>
        </div>
        <div class="rounded-lg bg-white p-4 shadow">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-gray-500">Revenus</p>
              <h2 class="text-2xl font-bold">3,450.00 €</h2>
            </div>
            <div class="rounded-full bg-blue-100 p-2 text-blue-600">
              <i class="fas fa-money-bill-wave"></i>
            </div>
          </div>
          <div class="mt-4 text-sm text-gray-500">
            <span class="text-green-500">+8%</span> par rapport au mois dernier
          </div>
        </div>
      </div>

      <!-- Charts -->
      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div class="rounded-lg bg-white p-4 shadow">
          <h3 class="mb-4 font-semibold">Dépenses par catégorie</h3>
          <div class="chart-container">
            <canvas id="categoryChart"></canvas>
          </div>
        </div>
        <div class="rounded-lg bg-white p-4 shadow">
          <h3 class="mb-4 font-semibold">Évolution mensuelle</h3>
          <div class="chart-container">
            <canvas id="monthlyChart"></canvas>
          </div>
        </div>
      </div>

      <!-- Recent Transactions -->
      <div class="overflow-hidden rounded-lg bg-white shadow">
        <div class="flex items-center justify-between border-b p-4">
          <h3 class="font-semibold">Dernières transactions</h3>
          <button
            class="flex items-center rounded-md bg-blue-600 px-3 py-1 text-sm text-white hover:bg-blue-700"
            @click="showAddTransaction = true"
          >
            <i class="fas fa-plus mr-1"></i> Ajouter
          </button>
        </div>
        <div class="divide-y">
          <template :key="transaction.id" x-for="transaction in transactions">
            <div class="transaction-card p-4 transition duration-150 ease-in-out hover:bg-gray-50">
              <div class="flex items-center justify-between">
                <div class="flex items-center space-x-3">
                  <div
                    :class="
                      transaction.type === 'depense'
                        ? 'bg-red-100 text-red-600'
                        : 'bg-green-100 text-green-600'
                    "
                    class="rounded-full p-2"
                  >
                    <i :class="transaction.icon"></i>
                  </div>
                  <div>
                    <p x-text="transaction.description" class="font-medium"></p>
                    <p x-text="transaction.category" class="text-sm text-gray-500"></p>
                  </div>
                </div>
                <div class="text-right">
                  <p
                    :class="transaction.type === 'depense' ? 'text-red-600' : 'text-green-600'"
                    x-text="transaction.amount + ' €'"
                    class="font-medium"
                  ></p>
                  <p x-text="transaction.date" class="text-sm text-gray-500"></p>
                </div>
              </div>
            </div>
          </template>
        </div>
        <div class="border-t p-4 text-center">
          <a href="#" class="text-blue-600 hover:underline">Voir toutes les transactions</a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts"></script>
