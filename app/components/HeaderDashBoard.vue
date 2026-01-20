<template>
  <header class="gradient-bg text-white shadow-lg">
    <div class="mx-auto flex items-center justify-between px-4 py-2">
      <div class="flex items-center space-x-2">
        <i class="fas fa-wallet text-2xl" />
        <h1 class="text-xl font-bold">Mon Argent</h1>
      </div>
      <div class="flex items-center space-x-4">
        <button class="relative" @click="showNotification = !showNotification">
          <i class="fas fa-bell text-xl"></i>
          <span
            x-show="unreadNotifications"
            class="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white"
            >3</span
          >
        </button>
        <div class="relative">
          <button class="flex items-center space-x-2" @click="showProfileMenu = !showProfileMenu">
            <img
              src="https://randomuser.me/api/portraits/women/43.jpg"
              alt="Profile"
              class="h-8 w-8 rounded-full"
            />
            <span class="hidden md:inline">Sophie Martin</span>
          </button>
          <div
            v-if="showProfileMenu"
            class="absolute right-0 z-50 mt-2 w-48 rounded-md bg-white py-1 shadow-lg"
          >
            <NuxtLink
              to="profil"
              class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              @click="showProfileMenu = !showProfileMenu"
              >Profil</NuxtLink
            >
            <NuxtLink
              to="settings"
              class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              @click="showProfileMenu = !showProfileMenu"
              >Paramètres</NuxtLink
            >
            <div class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" @click="logout">
              Déconnexion
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
const showProfileMenu = ref<boolean>(false)
const showNotification = ref<boolean>(false)

function logout() {
  // Logic to log out the user
  showProfileMenu.value = !showProfileMenu.value
}
</script>
