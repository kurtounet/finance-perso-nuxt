<template>
  <div>
    <label v-if="props.label" :for="id" class="mb-2 block text-sm font-medium text-gray-700">
      {{ props.label }} <span v-if="props.required" class="text-red-500">*</span>
    </label>

    <input
      :id="props.id"
      v-model="model"
      :type="props.type"
      :placeholder="props.placeholder"
      :required="props.required"
      :disabled="props.disabled"
      :autocomplete="props.autocomplete"
      class="w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
      :class="{ 'border-red-500': !!props.error }"
      :min="props.min"
      :max="props.max"
      :step="props.step"
      :inputmode="props.inputmode"
    />

    <p v-if="error" class="mt-1 text-sm text-red-600">{{ props.error }}</p>
    <p v-else-if="hint" class="mt-1 text-sm text-gray-500">{{ props.hint }}</p>
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineModel } from 'vue'

const props = defineProps<{
  id?: string
  label?: string
  placeholder?: string
  error?: string
  hint?: string
  required?: boolean
  disabled?: boolean
  type?: 'text' | 'number' | 'email' | 'password' | 'search' | 'tel' | 'url'
  autocomplete?: string
  min?: number | string
  max?: number | string
  step?: number | string
  inputmode?: 'text' | 'numeric' | 'decimal' | 'email' | 'search' | 'tel' | 'url'
}>()

// v-model generique: string | number | null
const model = defineModel<string | number | null>({ default: null })
</script>
