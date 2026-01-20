<script setup lang="ts">
const { title } = useModal()
</script>

<template>
  <section class="fixed inset-0 z-50 overflow-y-auto">
    <div
      class="flex min-h-screen items-center justify-center px-2 pb-20 pt-4 text-center sm:block sm:p-0"
    >
      <div class="fixed inset-0 transition-opacity" aria-hidden="true">
        <div class="absolute inset-0 bg-gray-500 opacity-75"></div>
      </div>
      <span class="hidden sm:inline-block sm:h-screen sm:align-middle" aria-hidden="true"
        >&#8203;</span
      >
      <div
        class="inline-block transform overflow-hidden rounded-md bg-white text-left align-bottom shadow-xl transition-all sm:my-2 sm:w-full sm:max-w-lg sm:align-middle"
      >
        <div class="bg-white px-2 pb-2 pt-2 sm:p-4 sm:pb-2">
          <div class="sm:flex sm:items-start">
            <div class="mt-3 w-full text-center sm:ml-4 sm:mt-0 sm:text-left">
              <h3 class="mb-4 text-lg font-medium leading-6 text-gray-900">
                {{ title }}
              </h3>
              <div class="space-y-1">
                <slot />
              </div>
            </div>
          </div>
        </div>
        <!-- <div class="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
           
          <button
            type="button"
            class="inline-flex w-full justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:ml-3 sm:w-auto sm:text-sm"
            @click="save()"
          >
            {{ editing }}
          </button>
          <button
            type="button"
            class="mt-3 inline-flex w-full justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-base font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:ml-3 sm:mt-0 sm:w-auto sm:text-sm"
            @click="close()"
          >
            Annuler
          </button>
        </div> -->
      </div>
    </div>
  </section>
  <!-- <div>
                  <label for="transactionType" class="block text-sm font-medium text-gray-700"
                    >Type</label
                  >
                  <select
                    id="transactionType"
                    v-model="transactionForm.type"
                    class="mt-1 block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                  >
                    <option value="depense">Dépense</option>
                    <option value="revenu">Revenu</option>
                  </select>
                </div>
                <div>
                  <label for="transactionAmount" class="block text-sm font-medium text-gray-700"
                    >Montant</label
                  >
                  <input
                    id="transactionAmount"
                    v-model="transactionForm.amount"
                    type="number"
                    class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                    placeholder="0,00 €"
                  />
                </div>
                <div>
                  <label
                    for="transactionDescription"
                    class="block text-sm font-medium text-gray-700"
                    >Description</label
                  >
                  <input
                    id="transactionDescription"
                    v-model="transactionForm.description"
                    type="text"
                    class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                    placeholder="Ex: Courses"
                  />
                </div>
                <div>
                  <label for="transactionCategory" class="block text-sm font-medium text-gray-700"
                    >Catégorie</label
                  >
                  <select
                    id="transactionCategory"
                    v-model="transactionForm.category"
                    class="mt-1 block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                  >
                    <option value="alimentation">Alimentation</option>
                    <option value="transport">Transport</option>
                    <option value="logement">Logement</option>
                    <option value="loisirs">Loisirs</option>
                    <option value="santé">Santé</option>
                    <option value="autres">Autres</option>
                  </select>
                </div>
                <div>
                  <label for="transactionDate" class="block text-sm font-medium text-gray-700"
                    >Date</label
                  >
                  <input
                    id="transactionDate"
                    v-model="transactionForm.date"
                    type="date"
                    class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                  />
                </div> -->
</template>
