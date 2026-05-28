export default defineNuxtPlugin((nuxtApp) => {
  const loadingStore = useLoadingStore()
  
  // Le loader est déjà affiché par défaut dans le store
  // On s'assure juste qu'il reste affiché pendant le chargement
  
  // Masquer le loader une fois que l'application est prête
  nuxtApp.hook('app:mounted', () => {
    // Attendre que tout soit complètement monté
    setTimeout(() => {
      loadingStore.hide()
    }, 300)
  })
  
  // Aussi masquer si la page est déjà chargée
  if (process.client && document.readyState === 'complete') {
    setTimeout(() => {
      loadingStore.hide()
    }, 200)
  }
})
