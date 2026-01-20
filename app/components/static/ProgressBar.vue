<template>
  <div>
    <div class="mb-1 flex justify-between text-sm">
      <span class="text-gray-600">{{ label }}</span>
      <span class="font-medium">{{ percent }}%</span>
    </div>
    <div class="h-3 w-full rounded-full bg-gray-100">
      <div
        class="h-2 rounded-full"
        :class="{
          'bg-green-500': percent < 25,
          'bg-amber-500': percent >= 25 && percent < 100,
          'bg-red-500': percent >= 100,
        }"
        :style="{ width: percent + '%' }"
      />
    </div>
    <div class="mt-1 text-xs text-gray-500">{{ current }} / {{ target }}</div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  label: string
  current: number
  target: number
}>()
const percent = Math.min(100, Math.round((props.current / props.target) * 100))
</script>
