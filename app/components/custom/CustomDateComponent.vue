<template>
  <div>
    <label v-if="props.label" :for="id" class="mb-2 block text-sm font-medium text-gray-700">
      {{ props.label }} <span v-if="props.required" class="text-red-500">*</span>
    </label>

    <input
      :id="props.id"
      v-model="model"
      type="date"
      :required="props.required"
      :disabled="props.disabled"
      :min="props.min"
      :max="props.max"
      class="w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
      :class="{ 'border-red-500': !!props.error }"
    />

    <p v-if="props.error" class="mt-1 text-sm text-red-600">{{ props.error }}</p>
    <p v-else-if="props.hint" class="mt-1 text-sm text-gray-500">{{ props.hint }}</p>
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineModel } from 'vue'

const props = defineProps<{
  id?: string
  label?: string
  error?: string
  hint?: string
  required?: boolean
  disabled?: boolean
  min?: string // 'YYYY-MM-DD'
  max?: string // 'YYYY-MM-DD'
}>()

// v-model en string ISO local (YYYY-MM-DD) ou null
const model = defineModel<string | null>({ default: null })
</script>
