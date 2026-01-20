<template>
  <div class="section-page">
    <h1 class="pb-2 text-2xl font-bold">Profil Utilisateur</h1>

    <div class="rounded-lg bg-white p-6 shadow">
      <div class="flex items-center space-x-6">
        <img
          class="h-24 w-24 rounded-full object-cover"
          src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
          alt="Photo de profil"
        />
        <div>
          <h2 class="text-xl font-bold">John Doe</h2>
          <p class="text-gray-500">john.doe@example.com</p>
          <button class="mt-2 text-sm text-blue-600 hover:underline">Changer la photo</button>
        </div>
      </div>
    </div>

    <div class="rounded-lg bg-white p-6 shadow">
      <h3 class="mb-4 font-semibold">Informations personnelles</h3>
      <form class="space-y-4" @submit.prevent="saveProfile">
        <div>
          <label for="name" class="block text-sm font-medium text-gray-700">Nom complet</label>
          <input
            id="name"
            v-model="profileForm.name"
            type="text"
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          />
        </div>
        <div>
          <label for="email" class="block text-sm font-medium text-gray-700">Adresse e-mail</label>
          <input
            id="email"
            v-model="profileForm.email"
            type="email"
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          />
        </div>
        <div class="text-right">
          <button
            type="submit"
            class="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            Enregistrer les modifications
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

definePageMeta({
  layout: 'dashboard',
})

const profileForm = ref({
  name: 'John Doe',
  email: 'john.doe@example.com',
})

function saveProfile() {
  // Ici, vous appelleriez une action de store pour sauvegarder le profil
  alert('Profil sauvegardé ! (Simulation)')
}
</script>
