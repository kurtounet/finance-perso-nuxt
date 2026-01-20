<script setup lang="ts">
import { computed } from 'vue'

type Size = 'sm' | 'md' | 'lg'
type Radius = 'md' | 'lg' | 'full'

interface Props {
  totalItems: number
  itemsPerPage?: number
  currentPage?: number
  siblingCount?: number // nb de pages visibles autour de la page courante
  showEdges?: boolean // affiche toujours 1 et last
  disabled?: boolean
  size?: Size
  radius?: Radius
  showTotals?: boolean // "Affiche 21–30 sur 95"
}

const props = withDefaults(defineProps<Props>(), {
  itemsPerPage: 10,
  currentPage: 1,
  siblingCount: 1,
  showEdges: true,
  disabled: false,
  size: 'md',
  radius: 'lg',
  showTotals: true,
})

const emit = defineEmits<{
  (e: 'update:currentPage', value: number): void
}>()

const totalPages = computed(() => Math.max(1, Math.ceil(props.totalItems / props.itemsPerPage)))

const startItem = computed(() =>
  props.totalItems === 0 ? 0 : (props.currentPage - 1) * props.itemsPerPage + 1
)
const endItem = computed(() => Math.min(props.currentPage * props.itemsPerPage, props.totalItems))

function goto(page: number) {
  if (props.disabled) return
  const p = Math.min(Math.max(1, page), totalPages.value)
  if (p !== props.currentPage) emit('update:currentPage', p)
}

// construit la liste des pages (+ ellipses)
const pages = computed<(number | '…')[]>(() => {
  const total = totalPages.value
  const current = props.currentPage
  const sib = props.siblingCount

  if (total <= 1) return [1]

  const range: number[] = []
  const left = Math.max(2, current - sib)
  const right = Math.min(total - 1, current + sib)

  if (props.showEdges) range.push(1)

  for (let i = left; i <= right; i++) range.push(i)

  if (props.showEdges && total > 1) range.push(total)

  // insère ellipses
  const res: (number | '…')[] = []
  let prev: number | null = null
  for (const n of range) {
    if (prev && n - prev > 1) res.push('…')
    res.push(n)
    prev = n
  }

  // si pas showEdges, assure d’avoir current +/- sib
  if (!props.showEdges) {
    const r: (number | '…')[] = []
    const low = Math.max(1, current - sib)
    const high = Math.min(total, current + sib)
    let p: number | null = null
    for (let i = low; i <= high; i++) {
      if (p && i - p > 1) r.push('…')
      r.push(i)
      p = i
    }
    return r
  }

  return res
})

// styles Tailwind dynamiques
const sizeCls = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'h-8 min-w-8 px-2 text-sm'
    case 'lg':
      return 'h-11 min-w-11 px-4 text-base'
    default:
      return 'h-9 min-w-9 px-3 text-sm'
  }
})

const radiusCls = computed(() => {
  switch (props.radius) {
    case 'full':
      return 'rounded-full'
    case 'md':
      return 'rounded-md'
    default:
      return 'rounded-lg'
  }
})
/*
function prevPage() {
  if (currentPage.value > 1) {
    currentPage.value--
  }
}
function nextPage() {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
  }
}
function goToPage(page: any) {
  currentPage.value = page
}*/
</script>

<template>
  <div class="flex flex-col items-center justify-between gap-2">
    <nav class="inline-flex items-center gap-1" role="navigation" aria-label="Pagination">
      <!-- First -->
      <button
        class="border bg-white hover:bg-gray-50 text-gray-700 disabled:opacity-40 disabled:hover:bg-white
               inline-flex items-center justify-center select-none
               transition-colors duration-150
               {{ sizeCls }} {{ radiusCls }}"
        :disabled="currentPage === 1 || disabled"
        aria-label="Première page"
        title="Première page"
        @click="goto(1)"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="lucide lucide-chevrons-left-icon lucide-chevrons-left"
        >
          <path d="m11 17-5-5 5-5" />
          <path d="m18 17-5-5 5-5" />
        </svg>
      </button>

      <!-- Prev -->
      <button
        class="border bg-white hover:bg-gray-50 text-gray-700 disabled:opacity-40 disabled:hover:bg-white
               inline-flex items-center justify-center select-none
               transition-colors duration-150
               {{ sizeCls }} {{ radiusCls }}"
        :disabled="currentPage === 1 || disabled"
        aria-label="Page précédente"
        title="Précédent"
        @click="goto(currentPage - 1)"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="lucide lucide-chevron-left-icon lucide-chevron-left"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>

      <!-- Pages -->
      <template v-for="(p, i) in pages" :key="String(p) + '-' + i">
        <span
          v-if="p === '…'"
          class="inline-flex items-center justify-center px-2 text-gray-400"
          aria-hidden="true"
          >…</span
        >

        <button
          v-else
          class="border inline-flex items-center justify-center select-none transition-colors duration-150
                 {{ sizeCls }} {{ radiusCls }}
                 "
          :class="
            p === currentPage
              ? 'border-blue-600 bg-blue-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-50'
          "
          :aria-current="p === currentPage ? 'page' : undefined"
          :disabled="disabled"
          @click="goto(p as number)"
        >
          {{ p }}
        </button>
      </template>

      <!-- Next -->
      <button
        class="border bg-white hover:bg-gray-50 text-gray-700 disabled:opacity-40 disabled:hover:bg-white
               inline-flex items-center justify-center select-none
               transition-colors duration-150
               {{ sizeCls }} {{ radiusCls }}"
        :disabled="currentPage === totalPages || disabled"
        aria-label="Page suivante"
        title="Suivant"
        @click="goto(currentPage + 1)"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="lucide lucide-chevron-right-icon lucide-chevron-right"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>

      <!-- Last -->
      <button
        class="border bg-white hover:bg-gray-50 text-gray-700 disabled:opacity-40 disabled:hover:bg-white
               inline-flex items-center justify-center select-none
               transition-colors duration-150
               {{ sizeCls }} {{ radiusCls }}"
        :disabled="currentPage === totalPages || disabled"
        aria-label="Dernière page"
        title="Dernière page"
        @click="goto(totalPages)"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="lucide lucide-chevrons-right-icon lucide-chevrons-right"
        >
          <path d="m6 17 5-5-5-5" />
          <path d="m13 17 5-5-5-5" />
        </svg>
      </button>
    </nav>
    <div v-if="showTotals" class="text-sm text-gray-600">
      <span v-if="totalItems > 0">
        Affiche {{ startItem }}-{{ endItem }} sur {{ totalItems }}
      </span>
      <span v-else> Aucun élément </span>
    </div>
  </div>
  <!-- <div class="flex items-center gap-2 md:max-w-md">
            <button
              :disabled="currentPage === 1"
              :class="{
                'cursor-not-allowed text-gray-400': currentPage === 1,
                'text-blue-600': currentPage > 1,
              }"
              class="rounded-md px-3 py-1"
              @click="prevPage()"
            >
              <i class="fas fa-chevron-left"></i>
            </button>
            <template v-for="page in totalPages" :key="page">
              <button
                :class="{ 'bg-blue-100 text-blue-600': currentPage === page }"
                class="flex h-8 w-8 items-center justify-center rounded-md"
                @click="goToPage(page)"
              >
                <span>{{ page }}</span>
              </button>
            </template>
            <button
              :disabled="currentPage === totalPages"
              :class="{
                'cursor-not-allowed text-gray-400': currentPage === totalPages,
                'text-blue-600': currentPage < totalPages,
              }"
              class="rounded-md px-3 py-1"
              @click="nextPage()"
            >
              <i class="fas fa-chevron-right"></i>
            </button>
          </div> -->
</template>
