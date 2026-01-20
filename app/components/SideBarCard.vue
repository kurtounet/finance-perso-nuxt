<template>
  <div class="mt-8">
    <h3 class="mb-2 text-xs font-semibold uppercase text-gray-500">{{ title }}</h3>
    <ul class="space-y-2">
      <li v-for="(item, index) in items" :key="index">
        <ProgressBar :item="item" />
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import type { IItemProgress } from '~~/shared/models/item-progress.model'
defineProps<{
  title: string
  items: IItemProgress[]
}>()

// defineProps({
//   goals: {
//     type: Array as PropType<IItemProgress[]>,
//     required: true,
//   },
// })
</script>
<style scoped></style>
