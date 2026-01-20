<script setup lang="ts">
import { ref } from 'vue'
import type { z } from 'zod'
import { insertAlertSchema } from '~~/shared/schemas/alert.schema'

type Alert = z.infer<typeof insertAlertSchema>

const formData = ref<Partial<Alert>>({})
const errors = ref<z.ZodError['formErrors']['fieldErrors'] | null>(null)

const handleSubmit = () => {
  const result = insertAlertSchema.safeParse(formData.value)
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
      <label for="title">Title</label>
      <input id="title" v-model="formData.title" type="text" />
      <div v-if="errors?.title">{{ errors.title.join(', ') }}</div>
    </div>
    <div>
      <label for="description">Description</label>
      <input id="description" v-model="formData.description" type="text" />
      <div v-if="errors?.description">{{ errors.description.join(', ') }}</div>
    </div>
    <div>
      <label for="category">Category</label>
      <input id="category" v-model.number="formData.category" type="number" />
      <div v-if="errors?.category">{{ errors.category.join(', ') }}</div>
    </div>
    <div>
      <label for="threshold">Threshold</label>
      <input id="threshold" v-model.number="formData.threshold" type="number" step="0.01" />
      <div v-if="errors?.threshold">{{ errors.threshold.join(', ') }}</div>
    </div>
    <div>
      <label for="condition">Condition</label>
      <input id="condition" v-model="formData.condition" type="text" />
      <div v-if="errors?.condition">{{ errors.condition.join(', ') }}</div>
    </div>
    <div>
      <label for="priority">Priority</label>
      <input id="priority" v-model="formData.priority" type="text" />
      <div v-if="errors?.priority">{{ errors.priority.join(', ') }}</div>
    </div>
    <div>
      <label for="frequency">Frequency</label>
      <input id="frequency" v-model="formData.frequency" type="text" />
      <div v-if="errors?.frequency">{{ errors.frequency.join(', ') }}</div>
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
      <label for="active">Active</label>
      <input id="active" v-model="formData.active" type="checkbox" />
      <div v-if="errors?.active">{{ errors.active.join(', ') }}</div>
    </div>
    <button type="submit">Submit</button>
  </form>
</template>
