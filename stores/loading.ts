import { defineStore } from 'pinia'

interface LoadingState {
  isLoading: boolean
  message: string
}

export const useLoadingStore = defineStore('loading', {
  state: (): LoadingState => ({
    isLoading: true, // Commencer avec isLoading à true pour afficher dès le début
    message: 'Chargement de l\'application...',
  }),

  actions: {
    show(message = 'Chargement...') {
      this.isLoading = true
      this.message = message
    },

    hide() {
      this.isLoading = false
      this.message = ''
    },

    setMessage(message: string) {
      this.message = message
    },
  },
})

