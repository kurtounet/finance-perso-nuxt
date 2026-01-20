<script setup lang="ts">
import { ref } from 'vue'
import type { z } from 'zod'
import { insertLoanSchema } from '~~/shared/schemas/loan.schema'

type Loan = z.infer<typeof insertLoanSchema>

const formData = ref<Partial<Loan>>({})
const errors = ref<z.ZodError['formErrors']['fieldErrors'] | null>(null)

const handleSubmit = () => {
  const result = insertLoanSchema.safeParse(formData.value)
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
      <label for="amount">Amount</label>
      <input id="amount" v-model.number="formData.amount" type="number" step="0.01" />
      <div v-if="errors?.amount">{{ errors.amount.join(', ') }}</div>
    </div>
    <div>
      <label for="interestRate">Interest Rate</label>
      <input id="interestRate" v-model.number="formData.interestRate" type="number" step="0.01" />
      <div v-if="errors?.interestRate">{{ errors.interestRate.join(', ') }}</div>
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
      <label for="monthlyPayment">Monthly Payment</label>
      <input
        id="monthlyPayment"
        v-model.number="formData.monthlyPayment"
        type="number"
        step="0.01"
      />
      <div v-if="errors?.monthlyPayment">{{ errors.monthlyPayment.join(', ') }}</div>
    </div>
    <div>
      <label for="remainingBalance">Remaining Balance</label>
      <input
        id="remainingBalance"
        v-model.number="formData.remainingBalance"
        type="number"
        step="0.01"
      />
      <div v-if="errors?.remainingBalance">{{ errors.remainingBalance.join(', ') }}</div>
    </div>
    <button type="submit">Submit</button>
  </form>
</template>
