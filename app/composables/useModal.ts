export const useModal = () => {
  const showModal = useState('showModal', () => false)
  const title = useState('title', () => '')
  const editing = useState('editing', () => '')

  function openModal(t: string, e: string) {
    title.value = t
    editing.value = e
    showModal.value = true
  }

  function closeModal() {
    showModal.value = false
  }

  return { showModal, title, editing, openModal, closeModal }
}

// import { ref, computed } from 'vue'

// export type ModalMode = 'create' | 'edit' | 'view'

// export interface ModalOptions {
//   title?: string
//   mode?: ModalMode
// }

// export const useModal = <T = unknown>() => {
//   const showModal = ref(false)
//   const title = ref('')
//   const mode = ref<ModalMode>('create')
//   const payload = ref<T | null>(null)

//   function open(opts: ModalOptions = {}, data?: T) {
//     if (opts.title !== undefined) title.value = opts.title
//     if (opts.mode !== undefined) mode.value = opts.mode
//     payload.value = data ?? null
//     showModal.value = true
//   }

//   function close() {
//     showModal.value = false
//   }

//   function reset() {
//     showModal.value = false
//     title.value = ''
//     mode.value = 'create'
//     payload.value = null
//   }

//   function toggle() {
//     showModal.value = !showModal.value
//   }

//   const isEditing = computed(() => mode.value === 'edit')

//   // pratique pour v-model="showModal"
//   const bind = {
//     get modelValue() {
//       return showModal.value
//     },
//     'onUpdate:modelValue': (v: boolean) => (showModal.value = v),
//   }

//   return {
//     // state
//     showModal,
//     title,
//     mode,
//     payload,
//     isEditing,
//     // actions
//     open,
//     close,
//     toggle,
//     reset,
//     // binding
//     bind,
//   }
// }
