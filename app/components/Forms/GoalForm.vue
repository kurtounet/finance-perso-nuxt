<script setup lang="ts">
import { ref } from 'vue'
import type { z } from 'zod'
import { insertGoalSchema } from '~~/shared/schemas/goal.schema'

type Goal = z.infer<typeof insertGoalSchema>

const formData = ref<Partial<Goal>>({})
const errors = ref<z.ZodError['formErrors']['fieldErrors'] | null>(null)

const handleSubmit = () => {
  const result = insertGoalSchema.safeParse(formData.value)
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
      <label for="targetAmount">Target Amount</label>
      <input id="targetAmount" v-model.number="formData.targetAmount" type="number" step="0.01" />
      <div v-if="errors?.targetAmount">{{ errors.targetAmount.join(', ') }}</div>
    </div>
    <div>
      <label for="currentAmount">Current Amount</label>
      <input id="currentAmount" v-model.number="formData.currentAmount" type="number" step="0.01" />
      <div v-if="errors?.currentAmount">{{ errors.currentAmount.join(', ') }}</div>
    </div>
    <div>
      <label for="dueDate">Due Date</label>
      <input id="dueDate" v-model="formData.dueDate" type="text" />
      <div v-if="errors?.dueDate">{{ errors.dueDate.join(', ') }}</div>
    </div>
    <button type="submit">Submit</button>
  </form>
</template>
