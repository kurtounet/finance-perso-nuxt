<template>
  <div class="rounded-lg bg-white p-4 shadow">
    <div class="flex items-start justify-between">
      <div>
        <p class="text-gray-500">{{ prop.item?.label }}</p>
        <h2 class="text-2xl font-bold">{{ prop.item.value }}</h2>
      </div>
      <div class="rounded-full bg-blue-100 p-2 text-blue-600">
        <i :class="prop.item.icon" />
      </div>
    </div>
    <div class="mt-4 text-sm text-gray-500">
      <span class="text-green-500">{{ prop.item.messageValue }}</span> {{ prop.item.message }}
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ICardStat } from '~~/shared/models/card-stat.model'

const prop = defineProps<{
  item: ICardStat
}>()
</script>
