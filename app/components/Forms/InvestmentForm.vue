<script setup lang="ts">
import { ref } from 'vue'
import type { z } from 'zod'
import { insertInvestmentSchema } from '~~/shared/schemas/investment.schema'

type Investment = z.infer<typeof insertInvestmentSchema>

const formData = ref<Partial<Investment>>({})
const errors = ref<z.ZodError['formErrors']['fieldErrors'] | null>(null)

const handleSubmit = () => {
  const result = insertInvestmentSchema.safeParse(formData.value)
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
      <label for="amountInvested">Amount Invested</label>
      <input
        id="amountInvested"
        v-model.number="formData.amountInvested"
        type="number"
        step="0.01"
      />
      <div v-if="errors?.amountInvested">{{ errors.amountInvested.join(', ') }}</div>
    </div>
    <div>
      <label for="currentValue">Current Value</label>
      <input id="currentValue" v-model.number="formData.currentValue" type="number" step="0.01" />
      <div v-if="errors?.currentValue">{{ errors.currentValue.join(', ') }}</div>
    </div>
    <div>
      <label for="investmentType">Investment Type</label>
      <select id="investmentType" v-model="formData.investmentType">
        <option value="stocks">Stocks</option>
        <option value="real_estate">Real Estate</option>
        <option value="bonds">Bonds</option>
        <option value="mutual_funds">Mutual Funds</option>
      </select>
      <div v-if="errors?.investmentType">{{ errors.investmentType.join(', ') }}</div>
    </div>
    <div>
      <label for="date">Date</label>
      <input id="date" v-model="formData.date" type="text" />
      <div v-if="errors?.date">{{ errors.date.join(', ') }}</div>
    </div>
    <button type="submit">Submit</button>
  </form>
</template>
