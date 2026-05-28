import { defineStore } from 'pinia'

interface User {
  id: number
  email: string
  firstName: string
  lastName: string
  role: 'CUSTOMER' | 'ADMIN' | 'MANAGER' | 'SUPER_ADMIN'
}

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    user: null,
    token: null,
    isAuthenticated: false,
  }),

  getters: {
    isAdmin: (state): boolean => {
      return state.user?.role === 'ADMIN'
    },
    isSuperAdmin: (state): boolean => {
      return state.user?.role === 'SUPER_ADMIN'
    },
    isManager: (state): boolean => {
      return state.user?.role === 'MANAGER'
    },
    // Rôles autorisés sur l'espace admin (ADMIN, SUPER_ADMIN ou MANAGER/Gestionnaire)
    isBackOfficeUser: (state): boolean => {
      return state.user?.role === 'ADMIN' || state.user?.role === 'SUPER_ADMIN' || state.user?.role === 'MANAGER'
    },
  },

  actions: {
    setAuth(user: User, token: string) {
      // Mettre à jour l'état du store d'abord
      this.user = user
      this.token = token
      this.isAuthenticated = true
      
      // Sauvegarder les cookies pour la persistance
      // IMPORTANT: Utiliser les mêmes options partout pour garantir la cohérence
      const tokenCookie = useCookie('admin-token', {
        maxAge: 60 * 60 * 24, // 24 heures en secondes
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        httpOnly: false,
        path: '/',
      })
      
      const userCookie = useCookie('admin-user', {
        maxAge: 60 * 60 * 24, // 24 heures en secondes
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        httpOnly: false,
        path: '/',
      })
      
      // Définir les valeurs des cookies de manière synchrone
      try {
        tokenCookie.value = token
        userCookie.value = JSON.stringify(user)
        
        // Vérifier que les cookies ont bien été définis
        if (!tokenCookie.value || tokenCookie.value !== token) {
          console.error('Erreur: le cookie token n\'a pas été correctement défini')
        }
        if (!userCookie.value) {
          console.error('Erreur: le cookie user n\'a pas été correctement défini')
        }
      } catch (error) {
        console.error('Erreur lors de la définition des cookies:', error)
        throw error
      }
    },

    logout() {
      this.user = null
      this.token = null
      this.isAuthenticated = false
      
      // Supprimer les cookies
      const tokenCookie = useCookie('admin-token')
      const userCookie = useCookie('admin-user')
      tokenCookie.value = null
      userCookie.value = null
      
      navigateTo('/admin/login')
    },

    async checkAuth() {
      const tokenCookie = useCookie('admin-token')
      const userCookie = useCookie('admin-user')
      
      // Si les cookies existent, restaurer l'état du store
      if (tokenCookie.value && userCookie.value) {
        this.token = tokenCookie.value
        try {
          // Parser le cookie utilisateur - il peut être une chaîne JSON ou déjà un objet
          let userData: User
          if (typeof userCookie.value === 'string') {
            userData = JSON.parse(userCookie.value) as User
          } else {
            // Si c'est déjà un objet, l'utiliser directement
            userData = userCookie.value as User
          }
          
          this.user = userData
          
          // Vérifier que l'utilisateur a bien un rôle back-office (ADMIN, SUPER_ADMIN ou MANAGER)
          if (this.user.role === 'ADMIN' || this.user.role === 'SUPER_ADMIN' || this.user.role === 'MANAGER') {
            // Vérifier si le token est expiré en appelant le backend
            // Utiliser le bon endpoint selon le rôle
            try {
              const { apiBase } = useApi()
              const endpoint = this.user.role === 'MANAGER' ? '/api/auth/caisse/me' : '/api/auth/admin/me'
              const response = await fetch(`${apiBase}${endpoint}`, {
                method: 'GET',
                headers: {
                  'Authorization': `Bearer ${this.token}`,
                  'Content-Type': 'application/json',
                },
              })
              
              if (response.ok) {
                // Token valide - mettre à jour les infos utilisateur depuis le backend
                const userDataFromBackend = await response.json()
                this.user = userDataFromBackend
                this.isAuthenticated = true
                // Mettre à jour le cookie avec les nouvelles données (toujours en JSON string)
                userCookie.value = JSON.stringify(userDataFromBackend)
              } else if (response.status === 401) {
                // Token expiré ou invalide (401 Unauthorized) - nettoyer tout
                this.isAuthenticated = false
                this.user = null
                this.token = null
                tokenCookie.value = null
                userCookie.value = null
              } else {
                // Autre erreur HTTP (500, 503, etc.) - ne pas nettoyer les cookies
                // Garder l'état actuel basé sur les cookies
                console.warn('Erreur HTTP lors de la vérification du token, gardant l\'état actuel:', response.status)
                this.isAuthenticated = true
              }
            } catch (error) {
              // Erreur réseau (timeout, connexion refusée, etc.) - NE PAS nettoyer les cookies
              // Car cela pourrait être une erreur réseau temporaire
              // On garde l'état actuel basé sur les cookies
              console.warn('Erreur réseau lors de la vérification du token, gardant l\'état actuel:', error)
              // On garde l'état basé sur les cookies
              this.isAuthenticated = true
            }
          } else {
            // Nettoyer si le rôle n'est pas ADMIN
            this.isAuthenticated = false
            this.user = null
            this.token = null
            tokenCookie.value = null
            userCookie.value = null
          }
        } catch (e) {
          // Si erreur de parsing, nettoyer les cookies
          console.error('Erreur lors du parsing des cookies:', e)
          this.isAuthenticated = false
          this.user = null
          this.token = null
          tokenCookie.value = null
          userCookie.value = null
        }
      } else {
        // Pas de cookies, utilisateur non authentifié
        this.isAuthenticated = false
        this.user = null
        this.token = null
      }
    },
  },
})

