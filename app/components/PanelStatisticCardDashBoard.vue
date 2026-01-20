<template>
  <!-- Summary Cards -->
  <ul class="grid grid-cols-1 gap-4 md:grid-cols-3">
    <li v-for="item in items" :key="item.label"><statistic-card-dash-board :item="item" /></li>
  </ul>
</template>

<script setup lang="ts">
import type { ICardStat } from '~~/shared/models/card-stat.model'
const items = ref<ICardStat[]>([
  {
    label: 'Solde actuel',
    value: '3,450.00 €',
    colorValue: '',
    message: 'Message De la Card',
    messageValue: '+8',
    icon: 'fas fa-arrow-up',
    color: '',
    bgColor: '',
  },
  {
    label: 'dépense',
    value: '3,450.00 €',
    colorValue: '',
    message: 'Message De la Card',
    messageValue: '-8',
    icon: 'fas fa-arrow-down',
    color: '',
    bgColor: '',
  },
  {
    label: 'Revenue',
    value: '3,450.00 €',
    colorValue: '',
    message: 'Message De la Card',
    messageValue: '+8',
    icon: 'fas fa-money-bill-wave',
    color: '',
    bgColor: '',
  },
])
</script>
