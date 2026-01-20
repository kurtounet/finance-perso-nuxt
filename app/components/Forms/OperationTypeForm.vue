<script setup lang="ts">
import { ref } from 'vue'
import type { z } from 'zod'
import { insertOperationTypeSchema } from '~~/shared/schemas/operation-type.schema'

type OperationType = z.infer<typeof insertOperationTypeSchema>

const formData = ref<Partial<OperationType>>({})
const errors = ref<z.ZodError['formErrors']['fieldErrors'] | null>(null)

const handleSubmit = () => {
  const result = insertOperationTypeSchema.safeParse(formData.value)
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
      <label for="label">Label</label>
      <input id="label" v-model="formData.label" type="text" />
      <div v-if="errors?.label">{{ errors.label.join(', ') }}</div>
    </div>
    <button type="submit">Submit</button>
  </form>
</template>
