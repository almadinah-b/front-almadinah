export default defineNuxtPlugin(async () => {
  // S'exécuter uniquement côté client
  if (process.server) return
  
  // Initialiser le store d'authentification client au chargement
  const customerAuthStore = useCustomerAuthStore()
  try {
    await customerAuthStore.checkAuth()
  } catch (error) {
    console.error('Erreur lors de l\'initialisation de l\'authentification client:', error)
  }
})

