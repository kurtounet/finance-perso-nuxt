<script setup lang="ts">
import { ref } from 'vue'
import type { z } from 'zod'
import { insertUserSchema } from '~~/shared/schemas/user.schema'

type User = z.infer<typeof insertUserSchema>

const formData = ref<Partial<User>>({})
const errors = ref<z.ZodError['formErrors']['fieldErrors'] | null>(null)

const handleSubmit = () => {
  const result = insertUserSchema.safeParse(formData.value)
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
      <label for="username">Username</label>
      <input id="username" v-model="formData.username" type="text" />
      <div v-if="errors?.username">{{ errors.username.join(', ') }}</div>
    </div>
    <div>
      <label for="role">Role</label>
      <select id="role" v-model="formData.role">
        <option value="admin">Admin</option>
        <option value="user">User</option>
      </select>
      <div v-if="errors?.role">{{ errors.role.join(', ') }}</div>
    </div>
    <div>
      <label for="email">Email</label>
      <input id="email" v-model="formData.email" type="email" />
      <div v-if="errors?.email">{{ errors.email.join(', ') }}</div>
    </div>
    <div>
      <label for="password">Password</label>
      <input id="password" v-model="formData.password" type="password" />
      <div v-if="errors?.password">{{ errors.password.join(', ') }}</div>
    </div>
    <button type="submit">Submit</button>
  </form>
</template>
