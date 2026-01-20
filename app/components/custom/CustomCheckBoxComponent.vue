<template>
  <div class="flex items-start gap-3">
    <input
      :id="props.id"
      type="checkbox"
      :checked="isChecked"
      :disabled="disabled"
      class="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
      @change="onToggle"
    />
    <div class="flex-1">
      <label v-if="props.label" :for="id" class="text-sm font-medium text-gray-700">
        {{ props.label }}
        <span v-if="props.required" class="text-red-500">*</span>
      </label>
      <p v-if="props.error" class="mt-1 text-sm text-red-600">{{ props.error }}</p>
      <p v-else-if="props.hint" class="mt-1 text-sm text-gray-500">{{ props.hint }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  id?: string
  label?: string
  error?: string
  hint?: string
  required?: boolean
  disabled?: boolean
  // Mapping optionnel si tu stockes 0/1 au lieu de boolean
  trueValue?: boolean | number
  falseValue?: boolean | number
}>()

// v-model generique: boolean | number
const model = defineModel<boolean | number>({ default: false })
const trueVal = computed(() => props.trueValue ?? true)
const falseVal = computed(() => props.falseValue ?? false)
const isChecked = computed(() => model.value === trueVal.value)
function onToggle(e: Event) {
  const target = e.target as HTMLInputElement
  model.value = target.checked ? (trueVal.value as any) : (falseVal.value as any)
}
</script>
