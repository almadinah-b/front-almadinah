export default defineNuxtRouteMiddleware(async (to, from) => {
  const authStore = useAuthStore()
  
  // Ne pas vérifier si on va vers la page de login caisse
  if (to.path === '/caisse/login') {
    return
  }
  
  // Ne pas vérifier côté serveur (SSR) - les cookies ne sont pas disponibles
  if (!process.client) {
    return
  }
  
  // Si le store indique déjà qu'on est authentifié et manager, continuer
  // Cette vérification doit être faite en premier pour éviter de refaire les vérifications
  // IMPORTANT: Vérifier aussi que ce n'est PAS un ADMIN ou SUPER_ADMIN
  if (authStore.isAuthenticated && authStore.isManager && !authStore.isAdmin && !authStore.isSuperAdmin && authStore.user && authStore.token) {
    return
  }
  
  // Lire les cookies directement
  const tokenCookie = useCookie('admin-token')
  const userCookie = useCookie('admin-user')
  
  // Si les cookies existent, restaurer le store directement SANS appel API
  // C'est crucial car checkAuth() nettoie les cookies si l'appel API échoue
  if (tokenCookie.value && userCookie.value) {
    try {
      // Parser le cookie utilisateur
      let userData: any
      if (typeof userCookie.value === 'string') {
        userData = JSON.parse(userCookie.value)
      } else {
        userData = userCookie.value
      }
      
      // Vérifier que c'est UNIQUEMENT un manager (pas ADMIN ou SUPER_ADMIN)
      // Les ADMIN et SUPER_ADMIN ne doivent PAS avoir accès à la caisse
      if (userData && userData.role === 'MANAGER' && userData.role !== 'ADMIN' && userData.role !== 'SUPER_ADMIN') {
        // Restaurer le store depuis les cookies
        authStore.user = userData
        authStore.token = tokenCookie.value
        authStore.isAuthenticated = true
        
        // IMPORTANT: Autoriser l'accès immédiatement sans faire d'appel API
        // Ne jamais appeler checkAuth() ici car il peut nettoyer les cookies
        // si l'appel API échoue (même temporairement)
        return
      } else {
        // Ce n'est pas un manager (c'est un ADMIN ou SUPER_ADMIN)
        // Les ADMIN et SUPER_ADMIN ne doivent PAS avoir accès à la caisse
        return navigateTo('/caisse/login')
      }
    } catch (e) {
      // Erreur de parsing JSON, rediriger
      console.error('Erreur lors du parsing des cookies:', e)
      return navigateTo('/caisse/login')
    }
  }
  
  // Si on arrive ici, c'est qu'il n'y a pas de cookies
  // Dans ce cas seulement, on peut essayer checkAuth()
  // Mais attention : checkAuth() nettoiera les cookies si l'appel API échoue
  if (!tokenCookie.value || !userCookie.value) {
    try {
      await authStore.checkAuth()
      
      // Vérifier que l'utilisateur est authentifié et est UNIQUEMENT un manager
      // Les ADMIN et SUPER_ADMIN ne doivent PAS avoir accès à la caisse
      if (!authStore.isAuthenticated || !authStore.isManager || authStore.isAdmin || authStore.isSuperAdmin) {
        return navigateTo('/caisse/login')
      }
    } catch (error) {
      // En cas d'erreur, rediriger vers login
      console.error('Erreur lors de la vérification de l\'authentification:', error)
      return navigateTo('/caisse/login')
    }
  }
})
