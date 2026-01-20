<template>
  <div class="rounded-sms bg-white p-4 shadow">
    <h2>Filtre de date</h2>
    <div class="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
      <div class="flex items-center gap-2">
        <button
          :class="{ 'bg-blue-100 text-blue-600': dateRange === 'all' }"
          class="rounded-md px-3 py-1 text-sm"
          @click="changeDateRange('all')"
        >
          Tout
        </button>
        <button
          :class="{ 'bg-blue-100 text-blue-600': dateRange === 'month' }"
          class="rounded-md px-3 py-1 text-sm"
          @click="changeDateRange('month')"
        >
          Ce mois
        </button>
        <button
          :class="{ 'bg-blue-100 text-blue-600': dateRange === 'year' }"
          class="rounded-md px-3 py-1 text-sm"
          @click="changeDateRange('year')"
        >
          Cette année
        </button>
      </div>
      <div class="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div class="flex w-full justify-center gap-2 p-2 ring-1 ring-gray-300">
          <button
            v-for="m in MONTHS_FR"
            :key="m.id"
            :class="{ 'bg-blue-100 text-blue-600': dateRange === m.label }"
            class="rounded-md px-3 py-1 text-sm"
            @click="changeDateRange(m.label)"
          >
            {{ m.label }}
          </button>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <input
          v-model="startDate"
          type="date"
          class="rounded-md border px-2 py-1 text-sm"
          @change="update"
        />
        <span>à</span>
        <input
          v-model="endDate"
          type="date"
          class="rounded-md border px-2 py-1 text-sm"
          @change="update"
        />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
const MONTHS_FR = [
  { id: 0, label: 'Janvier' },
  { id: 1, label: 'Février' },
  { id: 2, label: 'Mars' },
  { id: 3, label: 'Avril' },
  { id: 4, label: 'Mai' },
  { id: 5, label: 'Juin' },
  { id: 6, label: 'Juillet' },
  { id: 7, label: 'Aout' },
  { id: 8, label: 'Septembre' },
  { id: 9, label: 'Octobre' },
  { id: 10, label: 'Novembre' },
  { id: 11, label: 'Décembre' },
]
// Définition du type de la fonction emit
type EmitFn = (e: 'update-dates', payload: IUpdateDates) => void
// Utilisation avec defineEmits
const emit = defineEmits<EmitFn>()
export interface IUpdateDates {
  dateRange: string | null
  startDate: string | null
  endDate: string | null
}

const props = defineProps<{
  startDate: string
  endDate: string
}>()
type Range = 'all' | 'month' | 'year' | (typeof MONTHS_FR)[number]['label'] // ex: 'Janvier', 'Fevrier', etc.
const dateRange = ref('all')
const startDate = ref(props.startDate)
const endDate = ref(props.endDate)
// function changeDateRange(range: string) {
//   dateRange.value = range
//   const today = new Date()

//   if (range === 'month') {
//     const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1)
//     startDate.value = firstDayOfMonth.toISOString().split('T')[0] || ''
//     endDate.value = today.toISOString().split('T')[0] || ''
//   } else if (range === 'year') {
//     const firstDayOfYear = new Date(today.getFullYear(), 0, 1)
//     startDate.value = firstDayOfYear.toISOString().split('T')[0] || ''
//     endDate.value = today.toISOString().split('T')[0] || ''
//   } else if (MONTHS_FR.some(m => m.label === range)) {
//     const id = MONTHS_FR.find(m => m.label === range)?.id
//     if (!id) return
//     const firstDayOfMonth = new Date(today.getFullYear(), id, 1)
//     const endDateOfMonth = new Date(today.getFullYear(), id, 31)
//     startDate.value = firstDayOfMonth.toISOString().split('T')[0] || ''
//     endDate.value = endDateOfMonth.toISOString().split('T')[0] || ''
//     console.log(startDate.value, endDate.value)
//   } else {
//     // All time - set to first transaction date and today
//     startDate.value = ''
//     endDate.value = today.toISOString().split('T')[0] || ''
//   }
//   update()
// }
const formatDateLocal = (d: Date) => {
  // retire le decalage timezone pour obtenir YYYY-MM-DD local sans shift
  const tzo = d.getTimezoneOffset() * 60000
  return new Date(d.getTime() - tzo).toISOString().slice(0, 10)
}
const startOfMonth = (y: number, m: number) => new Date(y, m, 1)
const endOfMonth = (y: number, m: number) => new Date(y, m + 1, 0) // 0 = dernier jour du mois precedent

function changeDateRange(range: Range) {
  dateRange.value = range
  const today = new Date()
  const y = today.getFullYear()
  const m = today.getMonth()

  if (range === 'month') {
    // mois courant: 1er -> aujourd’hui
    startDate.value = formatDateLocal(startOfMonth(y, m))
    endDate.value = formatDateLocal(today)
  } else if (range === 'year') {
    // annee courante: 1er jan -> aujourd’hui
    startDate.value = formatDateLocal(new Date(y, 0, 1))
    endDate.value = formatDateLocal(today)
  } else if (MONTHS_FR.some(mm => mm.label === range)) {
    // mois specifique par label
    const id = MONTHS_FR.find(mm => mm.label === range)!.id // id attendu 0..11
    startDate.value = formatDateLocal(startOfMonth(y, id))
    endDate.value = formatDateLocal(endOfMonth(y, id))
  } else {
    // tout le temps: pas de borne min, fin = aujourd’hui
    startDate.value = ''
    endDate.value = formatDateLocal(today)
  }

  update()
}
const update = () => {
  const payload: IUpdateDates = {
    dateRange: dateRange.value,
    startDate: startDate.value,
    endDate: endDate.value,
  }
  emit('update-dates', payload)
}
</script>
