<script setup lang="ts">
import { ref } from 'vue'
import type { z } from 'zod'
import { insertBudgetSchema } from '~~/shared/schemas/budget.schema'

type Budget = z.infer<typeof insertBudgetSchema>

const formData = ref<Partial<Budget>>({})
const errors = ref<z.ZodError['formErrors']['fieldErrors'] | null>(null)

const handleSubmit = () => {
  const result = insertBudgetSchema.safeParse(formData.value)
  if (!result.success) {
    errors.value = result.error.formErrors.fieldErrors
  } else {
    errors.value = null
    // Handle successful submission
    console.log('Form submitted successfully:', result.data)
  }
}
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <div>
      <label for="userId">User ID</label>
      <input id="userId" v-model.number="formData.userId" type="number" />
      <div v-if="errors?.userId">{{ errors.userId.join(', ') }}</div>
    </div>
    <div>
      <label for="name">Name</label>
      <input id="name" v-model="formData.name" type="text" />
      <div v-if="errors?.name">{{ errors.name.join(', ') }}</div>
    </div>
    <div>
      <label for="amount">Amount</label>
      <input id="amount" v-model.number="formData.amount" type="number" step="0.01" />
      <div v-if="errors?.amount">{{ errors.amount.join(', ') }}</div>
    </div>
    <div>
      <label for="startDate">Start Date</label>
      <input id="startDate" v-model="formData.startDate" type="text" />
      <div v-if="errors?.startDate">{{ errors.startDate.join(', ') }}</div>
    </div>
    <div>
      <label for="endDate">End Date</label>
      <input id="endDate" v-model="formData.endDate" type="text" />
      <div v-if="errors?.endDate">{{ errors.endDate.join(', ') }}</div>
    </div>
    <div>
      <label for="categoryId">Category ID</label>
      <input id="categoryId" v-model.number="formData.categoryId" type="number" />
      <div v-if="errors?.categoryId">{{ errors.categoryId.join(', ') }}</div>
    </div>
    <button type="submit">Submit</button>
  </form>
</template>
