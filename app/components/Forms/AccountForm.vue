<script setup lang="ts">
import { ref } from 'vue'
import type { z } from 'zod'
import { insertAccountSchema } from '~~/shared/schemas/account.schema'

type Account = z.infer<typeof insertAccountSchema>

const formData = ref<Partial<Account>>({})
const errors = ref<z.ZodError['formErrors']['fieldErrors'] | null>(null)

const handleSubmit = () => {
  const result = insertAccountSchema.safeParse(formData.value)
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
      <label for="type">Type</label>
      <select id="type" v-model="formData.type">
        <option value="checking">Checking</option>
        <option value="savings">Savings</option>
        <option value="credit">Credit</option>
      </select>
      <div v-if="errors?.type">{{ errors.type.join(', ') }}</div>
    </div>
    <div>
      <label for="balance">Balance</label>
      <input id="balance" v-model.number="formData.balance" type="number" step="0.01" />
      <div v-if="errors?.balance">{{ errors.balance.join(', ') }}</div>
    </div>
    <div>
      <label for="currency">Currency</label>
      <input id="currency" v-model="formData.currency" type="text" />
      <div v-if="errors?.currency">{{ errors.currency.join(', ') }}</div>
    </div>
    <button type="submit">Submit</button>
  </form>
</template>
