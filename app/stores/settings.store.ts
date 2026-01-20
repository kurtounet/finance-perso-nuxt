import { defineStore } from 'pinia'

export type Theme = 'light' | 'dark'
export interface SettingsState {
  theme: Theme
}

export const useSettingsStore = defineStore('Settings', {
  state: (): SettingsState => ({ theme: 'light' }),

  actions: {
    setTheme(theme: Theme) {
      this.theme = theme
      if (import.meta.client) {
        document.documentElement.classList.remove('light', 'dark')
        document.documentElement.classList.add(theme)
      }
    },
    // appelee une fois au montage (le state est deja hydrate par le plugin)
    initializeTheme() {
      if (import.meta.client) this.setTheme(this.theme)
    },
  },

  // persiste uniquement 'theme' sous une cle stable
  persist: { key: 'settings', paths: ['theme'] },
})
