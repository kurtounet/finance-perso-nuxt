<template>
  <section class="section-page">
    <h1 class="pb-2 text-2xl font-bold">Épargne</h1>

    <!-- En-tête et création -->
    <div
      class="flex flex-col items-start justify-between gap-4 rounded-lg bg-white p-4 shadow md:flex-row md:items-center"
    >
      <div>
        <h2 class="text-xl font-bold">Objectifs d'épargne</h2>
        <p class="text-sm text-gray-500">Suivez la progression de vos projets.</p>
      </div>
      <button
        class="flex items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        @click="openAddModal()"
      >
        <i class="fas fa-plus"></i>
        <span>Nouvel objectif</span>
      </button>
    </div>

    <!-- Liste des objectifs -->
    <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      <div
        v-if="savingsGoals.length === 0"
        class="rounded-lg bg-white p-8 text-center text-gray-500 shadow md:col-span-2 lg:col-span-3"
      >
        <i class="fas fa-piggy-bank mb-2 text-4xl text-gray-300"></i>
        <p>Vous n'avez aucun objectif d'épargne pour le moment.</p>
      </div>

      <div
        v-for="goal in savingsGoals"
        :key="goal.id"
        class="flex flex-col rounded-lg bg-white p-5 shadow"
      >
        <div class="flex-grow">
          <div class="flex items-start justify-between">
            <h3 class="text-lg font-bold">{{ goal.name }}</h3>
            <span
              class="rounded-full px-2 py-1 text-xs font-semibold"
              :class="
                goal.currentAmount >= goal.targetAmount
                  ? 'bg-green-100 text-green-800'
                  : 'bg-blue-100 text-blue-800'
              "
            >
              {{ goal.currentAmount >= goal.targetAmount ? 'Atteint' : 'En cours' }}
            </span>
          </div>
          <p v-if="goal.deadline" class="mb-3 text-sm text-gray-500">
            Échéance: {{ formatDate(goal.deadline) }}
          </p>

          <!-- Barre de progression -->
          <div class="my-4 h-2.5 w-full rounded-full bg-gray-200">
            <div
              class="h-2.5 rounded-full bg-blue-600"
              :style="{ width: `${(goal.currentAmount / goal.targetAmount) * 100}%` }"
            ></div>
          </div>

          <div class="flex justify-between text-sm font-medium">
            <span class="text-gray-700">{{ goal.currentAmount.toFixed(2) }} €</span>
            <span class="text-gray-500">{{ goal.targetAmount.toFixed(2) }} €</span>
          </div>
        </div>

        <div class="mt-4 flex justify-end gap-2 border-t pt-4">
          <button
            class="text-xs font-semibold text-green-600 hover:text-green-800"
            @click="openAddFundsModal(goal)"
          >
            Ajouter des fonds
          </button>
          <button class="text-xs text-blue-600 hover:text-blue-800" @click="editGoal(goal)">
            Modifier
          </button>
          <button class="text-xs text-red-600 hover:text-red-800" @click="deleteGoal(goal.id)">
            Supprimer
          </button>
        </div>
      </div>
    </div>

    <!-- Modal Ajout/Modification Objectif -->
    <div
      v-if="showAddGoalModal"
      class="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto"
    >
      <!-- ... (modal content similar to other pages) ... -->
    </div>

    <!-- Modal Ajout Fonds -->
    <div
      v-if="showAddFundsModal"
      class="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto"
    >
      <!-- ... (modal content for adding funds) ... -->
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useEpargneStore, type SavingsGoal } from '@/stores/epargne.store'
import { storeToRefs } from 'pinia'

definePageMeta({ layout: 'dashboard' })

const epargneStore = useEpargneStore()
const { savingsGoals } = storeToRefs(epargneStore)

const showAddGoalModal = ref(false)
const showAddFundsModal = ref(false)
const editingGoal = ref<SavingsGoal | null>(null)
const goalInFocus = ref<SavingsGoal | null>(null)

const goalForm = ref({ name: '', targetAmount: null, deadline: '' })
const fundsForm = ref({ amount: null })

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function openAddModal() {
  editingGoal.value = null
  goalForm.value = { name: '', targetAmount: null, deadline: '' }
  showAddGoalModal.value = true
}

function editGoal(goal: SavingsGoal) {
  editingGoal.value = goal
  goalForm.value = {
    ...goal,
    targetAmount: goal.targetAmount,
    deadline: goal.deadline?.split('T')[0] || '',
  }
  showAddGoalModal.value = true
}

function saveGoal() {
  if (!goalForm.value.name || !goalForm.value.targetAmount) {
    alert('Le nom et le montant cible sont requis.')
    return
  }
  if (editingGoal.value) {
    epargneStore.updateGoal({ id: editingGoal.value.id, ...goalForm.value })
  } else {
    epargneStore.addGoal(goalForm.value)
  }
  showAddGoalModal.value = false
}

function deleteGoal(id: number) {
  if (confirm('Êtes-vous sûr de vouloir supprimer cet objectif ?')) {
    epargneStore.deleteGoal(id)
  }
}

function openAddFundsModal(goal: SavingsGoal) {
  goalInFocus.value = goal
  fundsForm.value.amount = null
  showAddFundsModal.value = true
}

function addFunds() {
  if (!fundsForm.value.amount || !goalInFocus.value) return
  epargneStore.addFunds(goalInFocus.value.id, fundsForm.value.amount)
  showAddFundsModal.value = false
}
</script>
