import { defineStore } from 'pinia'

export const useLoadStore = defineStore('LoadStore', {
  state: () => ({
    isLoading: false,
    message: '' as string | '',
  }),
  actions: {
    startLoading(message: string = 'Chargement...') {
      this.isLoading = true
      this.message = message
    },
    stopLoading() {
      this.isLoading = false
      this.message = ''
    },
  },
})
