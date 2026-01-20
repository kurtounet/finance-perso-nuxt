<template>
  <div>
    <label v-if="props.label" :for="id" class="mb-1 block gap-2 text-sm font-medium text-gray-700">
      {{ props.label }}
      <span v-if="props.required" class="text-red-500">*</span>
    </label>

    <!-- slot = champ (Input, Select, Date, etc.) -->
    <slot />

    <p v-if="props.error" class="mt-1 text-sm text-red-600">{{ props.error }}</p>
    <p v-else-if="props.hint" class="mt-1 text-sm text-gray-500">{{ props.hint }}</p>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  id?: string
  label?: string
  error?: string
  hint?: string
  required?: boolean
}>()
</script>
