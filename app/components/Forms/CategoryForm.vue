<script setup lang="ts">
import { ref } from 'vue'
import type { z } from 'zod'
import { insertCategorySchema } from '~~/shared/schemas/category.schema'

type Category = z.infer<typeof insertCategorySchema>

const formData = ref<Partial<Category>>({})
const errors = ref<z.ZodError['formErrors']['fieldErrors'] | null>(null)

const handleSubmit = () => {
  const result = insertCategorySchema.safeParse(formData.value)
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
      <label for="name">Name</label>
      <input id="name" v-model="formData.name" type="text" />
      <div v-if="errors?.name">{{ errors.name.join(', ') }}</div>
    </div>
    <div>
      <label for="userId">User ID</label>
      <input id="userId" v-model.number="formData.userId" type="number" />
      <div v-if="errors?.userId">{{ errors.userId.join(', ') }}</div>
    </div>
    <div>
      <label for="type">Type</label>
      <select id="type" v-model="formData.type">
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <div v-if="errors?.type">{{ errors.type.join(', ') }}</div>
    </div>
    <div>
      <label for="color">Color</label>
      <input id="color" v-model="formData.color" type="text" />
      <div v-if="errors?.color">{{ errors.color.join(', ') }}</div>
    </div>
    <div>
      <label for="icon">Icon</label>
      <input id="icon" v-model="formData.icon" type="text" />
      <div v-if="errors?.icon">{{ errors.icon.join(', ') }}</div>
    </div>
    <div>
      <label for="parentId">Parent ID</label>
      <input id="parentId" v-model.number="formData.parentId" type="number" />
      <div v-if="errors?.parentId">{{ errors.parentId.join(', ') }}</div>
    </div>
    <button type="submit">Submit</button>
  </form>
</template>
