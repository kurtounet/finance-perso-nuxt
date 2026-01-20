<template>
  <div class="mb-1 flex justify-between text-sm">
    <span>{{ prop.item.label }}</span>
    <span>{{ prop.item.progress }}%</span>
  </div>
  <div class="h-2 w-full rounded-full bg-gray-200">
    <div class="h-2 rounded-full bg-blue-500" :style="{ width: prop.item.progress + '%' }"></div>
  </div>
</template>
<script setup lang="ts">
import type { IItemProgress } from '~~/shared/models/item-progress.model'

const prop = defineProps<{ item: IItemProgress }>()
</script>
