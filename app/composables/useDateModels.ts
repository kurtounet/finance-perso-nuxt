// composables/useDateModels.ts
import { computed } from 'vue'

export function useDateModels<T extends Record<string, any>>(formData: T, fields: (keyof T)[]) {
  const models = {} as Record<string, any>
  for (const f of fields) {
    models[f as string] = computed<string>({
      get: () => frToIso(formData[f] as string | null | undefined),
      set: (iso: string) => {
        formData[f] = isoToFr(iso) as any
      },
    })
  }
  return models
}

function frToIso(s?: string | null) {
  if (!s) return ''
  const [d, m, y] = s.split('/')
  return d && m && y ? `${y.padStart(4, '0')}-${m.padStart(2, '0')}-${d.padStart(2, '0')}` : ''
}
function isoToFr(s?: string | null) {
  if (!s) return ''
  const [y, m, d] = s.split('-')
  return y && m && d ? `${d}/${m}/${y}` : ''
}
/*
<script setup lang="ts">
import { reactive } from 'vue'
import { useDateModels } from '@/composables/useDateModels'

const formData = reactive({
  operationDate: '06/07/2023',
  valueDate: '07/07/2023',
  accountingDate: '08/07/2023'
})

const dateModels = useDateModels(formData, ['operationDate','valueDate','accountingDate'])
</script>

<template>
  <input type="date" v-model="dateModels.operationDate" />
  <input type="date" v-model="dateModels.valueDate" />
  <input type="date" v-model="dateModels.accountingDate" />
</template>
*/
