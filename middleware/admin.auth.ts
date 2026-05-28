export default defineNuxtRouteMiddleware(async (to, from) => {
  const authStore = useAuthStore()
  const loadingStore = useLoadingStore()
  
  // Ne pas vérifier si on va vers la page de login
  if (to.path === '/admin/login') {
    return
  }
  
  // Ne pas vérifier les routes de la caisse (elles ont leur propre middleware)
  if (to.path.startsWith('/caisse')) {
    return
  }
  
  // Si on vient de la page de login et que le store indique qu'on est authentifié
  // avec un rôle ADMIN ou SUPER_ADMIN, on peut faire confiance au store
  // (les cookies sont en train d'être sauvegardés)
  if (from.path === '/admin/login' && authStore.isAuthenticated && (authStore.isAdmin || authStore.isSuperAdmin)) {
    // Les cookies sont en train d'être sauvegardés, mais le store est déjà à jour
    // On peut continuer sans vérifier les cookies
    return
  }
  
  // Afficher le loader pendant la vérification
  loadingStore.show('Vérification de l\'authentification...')
  
  try {
    // Vérifier l'authentification (lit depuis les cookies et vérifie le token)
    await authStore.checkAuth()
    
    // Si l'utilisateur n'est pas authentifié, rediriger vers la page de login
    if (!authStore.isAuthenticated) {
      loadingStore.hide()
      return navigateTo('/admin/login')
    }
    
    // Si l'utilisateur n'est pas ADMIN ou SUPER_ADMIN, rediriger vers la page de login
    // Les MANAGER ne doivent PAS avoir accès à l'espace admin
    if (!authStore.isAdmin && !authStore.isSuperAdmin) {
      loadingStore.hide()
      return navigateTo('/admin/login')
    }
  } catch (error) {
    // En cas d'erreur, rediriger vers la page de login
    console.error('Erreur lors de la vérification de l\'authentification:', error)
    loadingStore.hide()
    return navigateTo('/admin/login')
  } finally {
    // Masquer le loader après la vérification
    loadingStore.hide()
  }
  
  // Si tout est OK, continuer vers la page
})

