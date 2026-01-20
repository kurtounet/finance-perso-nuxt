<template>
  <section>
    <header-dash-board />
    <main class="flex w-full px-1 py-2">
      <!-- Sidebar -->
      <side-bar-container />
      <!-- Main Dashboard -->
      <div class="ml-1 w-fit flex-1">
        <slot />
      </div>
    </main>
  </section>
</template>

<script setup lang="ts">
// import { useAccountStore } from '@/stores/account.store'
// import { useCategoryStore } from '@/stores/category.store'

// console.log('categoryStore', useCategoryStore().categories)
// console.log('categoryStore', useAccountStore().accounts)
</script>
