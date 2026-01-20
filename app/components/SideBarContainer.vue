<template>
  <div class="flex flex-col">
    <!-- Sidebar -->
    <div class="h-fit w-[200px] rounded-sm bg-white p-2 shadow">
      <ul class="space-y-2">
        <li v-for="(item, index) in items" :key="index">
          <NuxtLink
            :class="item.active ? 'bg-blue-100 text-blue-600' : ''"
            :to="item.link"
            class="flex items-center space-x-2 rounded-sm bg-blue-50 p-1 text-sm text-blue-600"
          >
            <i :class="item.icon" />
            <span>{{ item.name }}</span>
          </NuxtLink>
        </li>
      </ul>
      <side-bar-card title="Objectifs" :items="goals" />
      <side-bar-card title="Objectifs 2" :items="goals" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { NuxtLink } from '#components'
import type { IItemProgress } from '~~/shared/models/item-progress.model'
import type { IItemSideBar } from '~~/shared/models/item-side-bar.model'

const items = ref<IItemSideBar[]>([
  {
    name: 'Tableau de bord',
    icon: 'fas fa-home',
    link: '/',
    active: true,
  },
  {
    name: 'Transactions',
    icon: 'fas fa-exchange-alt',
    link: 'transaction',
    active: false,
  },
  {
    name: 'Épargne',
    icon: 'fas fa-piggy-bank',
    link: 'epargne',
    active: false,
  },
  {
    name: 'Catégories',
    icon: 'fas fa-tags',
    link: 'categorie',
    active: false,
  },
  {
    name: 'Alertes',
    icon: 'fas fa-bell',
    link: 'alert',
    active: false,
  },
  {
    name: 'Statistiques',
    icon: 'fas fa-chart-pie',
    link: 'statistique',
    active: false,
  },
  {
    name: 'Paramètres',
    icon: 'fas fa-cog',
    link: 'settings',
    active: false,
  },
])
const goals = ref<IItemProgress[]>([
  {
    label: 'Voyage',
    progress: 65,
  },
  {
    label: 'Nouvelle voiture',
    progress: 30,
  },
  {
    label: 'Nouveau PC',
    progress: 65,
  },
])
</script>
