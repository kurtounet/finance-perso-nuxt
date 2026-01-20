<template>
  <div class="mx-auto max-w-4xl rounded-lg bg-white p-6 shadow-lg">
    <h2 class="mb-6 text-2xl font-bold text-gray-900">
      {{ isEditing ? 'Modifier la transaction' : 'Nouvelle transaction' }}
    </h2>

    <form class="space-y-6" @submit.prevent="handleSubmit">
      <!-- Dates Section -->
      <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div>
          <custom-date-component
            id="operationDate"
            v-model="form.operationDate"
            label="Date d'opération"
            :required="true"
            :error="errors.operationDate"
          />
        </div>

        <div>
          <custom-date-component
            id="accountingDate"
            v-model="form.accountingDate"
            label="Date comptable"
            :required="true"
            :error="errors.accountingDate"
          />
        </div>

        <div>
          <custom-date-component
            id="valueDate"
            v-model="form.valueDate"
            label=" Date de valeur"
            :required="true"
            :error="errors.valueDate"
          />
        </div>
      </div>

      <!-- Account and Category Section -->
      <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <custom-select-component
            id="accountId"
            v-model="form.accountId"
            label="Comptes"
            :options="accounts.map(c => ({ value: c.id, label: c.name }))"
            placeholder="Sélectionner un compte"
            :error="errors.accountId"
          />
        </div>

        <div>
          <custom-select-component
            id="categoryId"
            v-model="form.categoryId"
            label="Catégorie"
            :options="categories.map(c => ({ value: c.id, label: c.name }))"
            placeholder="Aucune catégorie"
            :error="errors.categoryId"
          />
        </div>
      </div>

      <!-- Amount Section -->
      <div>
        <custom-input-component
          id="amount"
          v-model="form.amount"
          label="Montant"
          type="number"
          step="0.01"
          :required="true"
          :error="errors.amount"
        />
      </div>

      <!-- Labels and Reference Section -->
      <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <custom-input-component
            id="simplifiedLabel"
            v-model="form.simplifiedLabel"
            label="Libellé simplifié"
            type="text"
            :required="false"
            :error="errors.simplifiedLabel"
          />
        </div>

        <div>
          <custom-input-component
            id="reference"
            v-model="form.reference"
            label="Référence"
            type="text"
            :required="false"
            :error="errors.reference"
          />
        </div>
      </div>
      <!-- Additional Information -->
      <div>
        <custom-textarea-component
          id="additionalInfo"
          v-model="form.additionalInfo"
          label="Informations complémentaires"
          placeholder="Détails supplémentaires sur la transaction"
          :error="errors.additionalInfo"
        />
      </div>
      <!-- Operation Type and Type Section -->
      <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
        <custom-select-component
          id="operationTypeId"
          v-model="form.operationTypeId"
          label="Type d'opération"
          :options="operationTypes.map(c => ({ value: c.id, label: c.label }))"
          placeholder="Sélectionner un type"
          :error="errors.operationTypeId"
        />
        <custom-select-component
          id="type"
          v-model="form.type"
          label="Revenu/Dépense"
          :options="transactionTypes.map(c => ({ value: c.id, label: c.label }))"
          placeholder="Type de transaction"
          :error="errors.type"
        />
      </div>

      <!-- Options Section -->
      <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
        <custom-check-box-component
          id="operationPointing"
          v-model="form.operationPointing"
          label="Pointage"
          :true-value="1"
          :false-value="0"
        />

        <custom-check-box-component
          id="recurring"
          v-model="form.recurring"
          label="Récurrence"
          :true-value="1"
          :false-value="0"
        />
      </div>
      <!-- Form Actions -->
      <div class="flex justify-end space-x-4 border-t border-gray-200 pt-6">
        <button
          type="button"
          class="rounded-md border border-gray-300 bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          @click="resetForm"
        >
          Réinitialiser
        </button>
        <button
          type="button"
          class="rounded-md border border-gray-300 bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          @click="closeModal"
        >
          Annuler
        </button>
        <button
          type="submit"
          :disabled="isSubmitting"
          class="rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span v-if="isSubmitting">Enregistrement...</span>
          <span v-else>{{ isEditing ? 'Modifier' : 'Créer' }}</span>
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, watchEffect } from 'vue'
import { useAccountStore } from '@/stores/account.store'
import { useCategoryStore } from '@/stores/category.store'
import { useOperationTypeStore } from '@/stores/operations-type.store'
import { useTransactionStore } from '@/stores/transaction.store'
import type { Transaction, Account, Category, OperationType } from '~~/shared/types/db'
const { closeModal } = useModal()
// Import your types - adjust paths as needed

// Props
interface Props {
  transaction?: Transaction // Replace with your transaction type
  isEditing?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isEditing: false,
})

// Stores
const accountStore = useAccountStore()
const categoryStore = useCategoryStore()
const operationTypeStore = useOperationTypeStore()
const transactionStore = useTransactionStore()
const today = new Date().toISOString().split('T')[0] || ''
// Composables (if you're using them)
// const { closeModal } = useModal()
const transactionTypes = [
  { id: 1, label: 'Expense' },
  { id: 2, label: 'Income' },
  { id: 3, label: 'Transfer' },
]
// Reactive data
const form = ref<Partial<Transaction>>({
  id: 0,
  icon: '',
  color: '',
  type: 'expense', // valeur par défaut
  accountId: 0,
  accountingDate: today,
  categoryId: null,
  simplifiedLabel: null,
  reference: null,
  additionalInfo: null,
  operationTypeId: null,
  amount: '0.00',
  valueDate: today,
  operationDate: today,
  operationPointing: null,
  recurring: null,
  // createdAt: new Date(),
  // updatedAt: new Date(),
})

const errors = ref<Record<string, string>>({})
const isSubmitting = ref(false)

// Computed properties for data from stores
const accounts = computed(() => accountStore.accounts || [])
const categories = computed(() => categoryStore.categories || [])
const operationTypes = computed(() => operationTypeStore.operationTypes || [])

// Initialize form with transaction data
watchEffect(() => {
  if (props.transaction) {
    // Convert dates to proper format for date inputs
    const transaction = { ...props.transaction }

    if (transaction.accountingDate && typeof transaction.accountingDate === 'string') {
      transaction.accountingDate = new Date(transaction.accountingDate).toISOString().split('T')[0]
    }
    if (transaction.operationDate && typeof transaction.operationDate === 'string') {
      transaction.operationDate = new Date(transaction.operationDate).toISOString().split('T')[0]
    }
    if (transaction.valueDate && typeof transaction.valueDate === 'string') {
      transaction.valueDate = new Date(transaction.valueDate).toISOString().split('T')[0]
    }

    Object.assign(form.value, transaction)
  } else {
    // Set default dates to today
    const today = new Date().toISOString().split('T')[0]
    form.value.accountingDate = today
    form.value.operationDate = today
    form.value.valueDate = today
  }
})

// Enhanced validation function
const validateForm = (): boolean => {
  errors.value = {}
  let isValid = true

  // Required field validations
  if (!form.value.accountingDate) {
    errors.value.accountingDate = 'La date comptable est requise'
    isValid = false
  }

  if (!form.value.operationDate) {
    errors.value.operationDate = "La date d'opération est requise"
    isValid = false
  }

  if (!form.value.valueDate) {
    errors.value.valueDate = 'La date de valeur est requise'
    isValid = false
  }

  if (!form.value.accountId) {
    errors.value.accountId = 'Le compte est requis'
    isValid = false
  }

  if (!form.value.amount || form.value.amount === '') {
    errors.value.amount = 'Le montant est requis'
    isValid = false
  } else if (Number(form.value.amount) === 0) {
    errors.value.amount = 'Le montant ne peut pas être zéro'
    isValid = false
  }

  // Date validations
  if (form.value.accountingDate && form.value.operationDate && form.value.valueDate) {
    const accountingDate = new Date(form.value.accountingDate)
    const operationDate = new Date(form.value.operationDate)
    const valueDate = new Date(form.value.valueDate)

    if (operationDate > new Date()) {
      errors.value.operationDate = "La date d'opération ne peut pas être dans le futur"
      isValid = false
    }
  }

  return isValid
}

// Enhanced submit handler
const handleSubmit = async () => {
  if (!validateForm()) {
    return
  }

  isSubmitting.value = true

  try {
    // Clean and prepare data
    const cleanedData = { ...form.value }

    // Convert amount to number
    if (typeof cleanedData.amount === 'string') {
      cleanedData.amount = parseFloat(cleanedData.amount)
    }

    // Remove empty strings and undefined values
    Object.keys(cleanedData).forEach(key => {
      const value = cleanedData[key as keyof typeof cleanedData]
      if (value === '' || value === undefined) {
        delete cleanedData[key as keyof typeof cleanedData]
      }
    })

    // Call appropriate store method
    if (props.isEditing) {
      await transactionStore.update({ ...cleanedData, id: props.transaction?.id })
    } else {
      await transactionStore.create(cleanedData)
    }

    // Close modal if using one
    if (typeof closeModal === 'function') {
      closeModal()
    }
  } catch (error) {
    console.error('Erreur lors de la soumission:', error)
    // Handle error - maybe show a toast notification
  } finally {
    isSubmitting.value = false
  }
}

// Reset form to initial state
const resetForm = () => {
  form.value = {
    accountingDate: today,
    accountId: undefined,
    categoryId: null,
    simplifiedLabel: null,
    reference: null,
    additionalInfo: null,
    operationTypeId: null,
    type: null,
    amount: '',
    operationDate: today,
    valueDate: today,
    operationPointing: undefined,
    recurring: undefined,
  }
  errors.value = {}
}

// Real-time validation
watch(
  form,
  () => {
    // Only validate if there are existing errors
    if (Object.keys(errors.value).length > 0) {
      validateForm()
    }
  },
  { deep: true }
)

// Auto-set operation and value dates when accounting date changes
watch(
  () => form.value.accountingDate,
  newDate => {
    if (newDate && (!form.value.operationDate || !form.value.valueDate)) {
      if (!form.value.operationDate) {
        form.value.operationDate = newDate
      }
      if (!form.value.valueDate) {
        form.value.valueDate = newDate
      }
    }
  }
)
</script>
