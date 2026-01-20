<template>
  <div class="transaction-card p-2 transition duration-150 ease-in-out hover:bg-gray-50">
    <div class="flex items-center justify-between">
      <div class="flex items-center space-x-3">
        <div
          :class="
            prop.transaction.type === 'expense'
              ? 'bg-red-100 text-red-600'
              : 'bg-green-100 text-green-600'
          "
          class="rounded-full p-2"
        >
          <i :class="transaction.icon" />
        </div>
        <div>
          <p class="font-medium">{{ prop.transaction.simplifiedLabel }}</p>
          <p class="text-sm text-gray-500">{{ prop.transaction.categoryId }}</p>
        </div>
      </div>
      <div class="text-right">
        <p
          :class="prop.transaction.type === 'expense' ? 'text-red-600' : 'text-green-600'"
          class="font-medium"
        >
          {{ prop.transaction.amount }} €
        </p>
        <p class="text-sm text-gray-500">{{ prop.transaction.amount }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// import type { ICardTransaction } from '~~/shared/models/card-transaction.model'

const prop = defineProps<{
  transaction: Transaction
}>()
</script>
