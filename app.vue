<template>
  <div>
    <!-- Loader global -->
    <Loader
      :show="loadingStore.isLoading"
      :message="loadingStore.message"
    />
    
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
// @ts-ignore - useLoadingStore is auto-imported by Nuxt
const loadingStore = useLoadingStore()

// Éviter l'écran blanc en cas d'erreur JavaScript
if (process.client) {
  // @ts-ignore - onMounted and nextTick are auto-imported by Nuxt
  onMounted(async () => {
    try {
      // Attendre que tout soit monté (composants, layouts, etc.)
      await nextTick()
      
      // Masquer le loader après que tout soit prêt
      setTimeout(() => {
        if (loadingStore.isLoading) {
          loadingStore.hide()
        }
      }, 100)
    } catch (error) {
      console.error('Erreur lors du montage de l\'application:', error)
      // Masquer le loader même en cas d'erreur pour éviter l'écran blanc
      loadingStore.hide()
    }
  })
  
  // Gestion globale des erreurs JavaScript pour éviter l'écran blanc
  window.addEventListener('error', (event) => {
    console.error('Erreur JavaScript globale:', event.error)
    // Ne pas empêcher le rendu en cas d'erreur
  })
  
  window.addEventListener('unhandledrejection', (event) => {
    console.error('Promesse rejetée non gérée:', event.reason)
    // Ne pas empêcher le rendu en cas d'erreur de promesse
  })
}
</script>

