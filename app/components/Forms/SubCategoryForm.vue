<script setup lang="ts">
import { ref } from 'vue'
import type { z } from 'zod'
import { insertSubCategorySchema } from '~~/shared/schemas/sub-category.schema'

type SubCategory = z.infer<typeof insertSubCategorySchema>

const formData = ref<Partial<SubCategory>>({})
const errors = ref<z.ZodError['formErrors']['fieldErrors'] | null>(null)

const handleSubmit = () => {
  const result = insertSubCategorySchema.safeParse(formData.value)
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
      <label for="categoryId">Category ID</label>
      <input id="categoryId" v-model.number="formData.categoryId" type="number" />
      <div v-if="errors?.categoryId">{{ errors.categoryId.join(', ') }}</div>
    </div>
    <div>
      <label for="name">Name</label>
      <input id="name" v-model="formData.name" type="text" />
      <div v-if="errors?.name">{{ errors.name.join(', ') }}</div>
    </div>
    <button type="submit">Submit</button>
  </form>
</template>
