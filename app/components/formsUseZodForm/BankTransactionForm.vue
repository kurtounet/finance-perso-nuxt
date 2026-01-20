<!-- components/forms/BankTransactionForm.vue -->
<script setup lang="ts">
import { insertBankTransactionSchema } from '~~/shared/schemas/bank-transaction.schema'
import { useZodForm } from '@/composables/useZodForm'

const emit = defineEmits<{
  (e: 'submit', data: any): void
}>()

const { fields, errors, getValue, setValue, bindConstraints, handleSubmit } = useZodForm(
  insertBankTransactionSchema
)

function onInput(path: string, e: Event) {
  const target = e.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
  const value =
    target.type === 'checkbox'
      ? (target as HTMLInputElement).checked
      : target.type === 'number'
        ? (target as HTMLInputElement).valueAsNumber
        : target.value
  setValue(path, value)
}
</script>

<template>
  <form class="space-y-4" @submit.prevent="handleSubmit(data => emit('submit', data))">
    <template v-for="f in fields" :key="f.path">
      <!-- Group header for nested objects -->
      <div v-if="f.type === 'group'" class="mb-1 border-t pt-4">
        <h3 class="font-semibold">{{ f.label }}</h3>
      </div>

      <div v-else class="flex flex-col gap-1">
        <label :for="f.path" class="text-sm font-medium">{{ f.label }}</label>

        <input
          v-if="f.type === 'text' || f.type === 'email' || f.type === 'number'"
          :id="f.path"
          class="rounded border px-3 py-2"
          :type="f.type"
          :value="getValue(f.path)"
          v-bind="bindConstraints(f)"
          @input="onInput(f.path, $event)"
        />

        <textarea
          v-else-if="f.type === 'textarea'"
          :id="f.path"
          class="rounded border px-3 py-2"
          :value="getValue(f.path)"
          v-bind="bindConstraints(f)"
          @input="onInput(f.path, $event)"
        />

        <select
          v-else-if="f.type === 'select'"
          :id="f.path"
          class="rounded border px-3 py-2"
          :value="getValue(f.path)"
          @change="onInput(f.path, $event)"
        >
          <option :value="undefined" disabled>Select…</option>
          <option v-for="opt in f.options" :key="opt.value" :value="opt.value">
            {{ opt.label }}
          </option>
        </select>

        <div v-else-if="f.type === 'checkbox'" class="flex items-center gap-2">
          <input
            :id="f.path"
            type="checkbox"
            :checked="!!getValue(f.path)"
            @change="onInput(f.path, $event)"
          />
          <span>Yes</span>
        </div>

        <p v-if="errors[f.path]" class="text-sm text-red-600">{{ errors[f.path] }}</p>
      </div>
    </template>

    <button type="submit" class="rounded bg-black px-4 py-2 text-white">Submit</button>
  </form>
</template>
