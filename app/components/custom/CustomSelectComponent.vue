<template>
  <div>
    <label v-if="props.label" :for="id" class="mb-2 block text-sm font-medium text-gray-700">
      {{ label }}
      <span v-if="props.required" class="text-red-500">*</span>
    </label>

    <select
      :id="id"
      v-model="model"
      :required="props.required"
      class="w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      :class="{ 'border-red-500': error }"
    >
      <option v-if="props.placeholder" :value="null">{{ props.placeholder }}</option>
      <option v-for="option in props.options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>

    <p v-if="props.error" class="mt-1 text-sm text-red-600">
      {{ props.error }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineModel } from 'vue'

interface Option<T = any> {
  value: T
  label: string
}

const props = defineProps<{
  id?: string //| number
  label?: string
  placeholder?: string
  options: Option[]
  error?: string
  required?: boolean
}>()

// le v-model est générique (string | number | null)
const model = defineModel<string | number | null>()
/*
<BaseSelect
  id="accountId"
  label="Compte"
  v-model="form.accountId"
  :options="accounts.map(a => ({ value: a.id, label: a.name }))"
  placeholder="Sélectionner un compte"
  :error="errors.accountId"
/>
*/
</script>
