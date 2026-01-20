<template>
  <div class="rounded-sm bg-white p-4 shadow">
    <h2>Filtre par catégorie</h2>
    <div class="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
      <div class="flex items-center gap-2">
        <custom-select-component
          id="accountId"
          v-model="category"
          label="Categorie"
          :options="arrayCategories.map(a => ({ value: a.id, label: a.name }))"
          placeholder="Sélectionner une catégorie"
          :error="undefined"
          @change="update"
          @clear="subCategories = null"
        >
          Tout
        </custom-select-component>
        <custom-select-component
          id="subCategories"
          v-model="subCategories"
          label="Sous catégorie"
          :options="arraySubCategories.map(a => ({ value: a.id, label: a.name }))"
          placeholder="Toutes"
          :error="undefined"
          @change="update"
        >
          Ce mois
        </custom-select-component>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { useCategoryStore } from '~/stores/category.store'
import type { IUpdateCategoriesFilter } from '~~/shared/models/update-categories-filter.model'
const categoryStore = useCategoryStore()
// Définition du type de la fonction emit
type EmitFn = (event: 'update-categories', payload: IUpdateCategoriesFilter) => void
// Utilisation avec defineEmits
const emit = defineEmits<EmitFn>()

const category = ref(null)
const selectedCategory = ref(null)
const subCategories = ref(null)

const arrayCategories = categoryStore.categories
const arraySubCategories = ref<Category[]>([])

const update = () => {
  arraySubCategories.value = arrayCategories.filter(c => {
    return c.parentId === category.value
  })
  if (category.value != selectedCategory.value) {
    subCategories.value = null
  }
  selectedCategory.value = category.value
  const payload: IUpdateCategoriesFilter = {
    categories: selectedCategory.value,
    subCategories: subCategories.value,
  }

  emit('update-categories', payload)
}
</script>
