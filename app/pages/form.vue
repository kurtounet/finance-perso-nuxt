<script setup lang="ts">
import TransactionForm from '@/components/forms/TransactionForm.vue'
import { insertTransactionSchema } from '~~/shared/schemas/transaction.schema'

function onSubmit(data: any) {
  // ici tu as des données *validées par Zod*
  console.log('SUBMIT OK:', data)
}
</script>

<template>
  <div class="mx-auto max-w-2xl p-6">
    <h1 class="mb-4 text-2xl font-bold">Dynamic Zod Form</h1>
    <TransactionForm
      :schema="insertTransactionSchema"
      submit-text="Create user"
      @submit="onSubmit"
    />
  </div>
</template>
