export default defineNuxtPlugin(async (nuxtApp) => {
  // S'exécuter uniquement côté client
  if (process.server) return
  
  const authStore = useAuthStore()
  
  // Initialiser l'authentification depuis les cookies au démarrage de l'application
  // Cela garantit que le store est à jour même après un rechargement de page
  try {
    await authStore.checkAuth()
  } catch (error) {
    console.error('Erreur lors de l\'initialisation de l\'authentification:', error)
  }
})

