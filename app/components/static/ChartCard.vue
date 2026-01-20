<template>
  <div class="rounded-2xl border bg-white p-4 shadow-sm">
    <div class="mb-2 flex items-center justify-between">
      <h3 class="text-base font-semibold text-gray-800">{{ title }}</h3>
      <slot name="actions" />
    </div>
    <ClientOnly>
      <component :is="chartComp" v-bind="chartProps" />
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import { defineAsyncComponent, computed } from 'vue'

const props = defineProps<{
  title: string
  type: 'line' | 'bar' | 'doughnut'
  data: any
  options?: any
}>()

const chartComp = computed(() => {
  if (props.type === 'line')
    return defineAsyncComponent(() => import('vue-chartjs').then(m => m.Line))
  if (props.type === 'bar')
    return defineAsyncComponent(() => import('vue-chartjs').then(m => m.Bar))
  return defineAsyncComponent(() => import('vue-chartjs').then(m => m.Doughnut))
})

const chartProps = computed(() => ({
  data: props.data,
  options: props.options ?? { responsive: true, maintainAspectRatio: false },
  height: 280,
}))
</script>
