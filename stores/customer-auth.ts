import { defineStore } from 'pinia'

interface Customer {
  id: number
  email: string
  firstName: string
  lastName: string
  phone?: string
  profilePicture?: string
}

interface CustomerAuthState {
  customer: Customer | null
  token: string | null
  isAuthenticated: boolean
}

export const useCustomerAuthStore = defineStore('customer-auth', {
  state: (): CustomerAuthState => ({
    customer: null,
    token: null,
    isAuthenticated: false,
  }),

  actions: {
    setAuth(customer: Customer, token: string) {
      // Mettre à jour l'état du store d'abord
      this.customer = customer
      this.token = token
      this.isAuthenticated = true
      
      // Sauvegarder les cookies pour la persistance
      const tokenCookie = useCookie('customer-token', {
        maxAge: 60 * 60 * 24 * 7, // 7 jours
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        httpOnly: false,
      })
      
      const userCookie = useCookie('customer-user', {
        maxAge: 60 * 60 * 24 * 7, // 7 jours
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        httpOnly: false,
      })
      
      // Définir les valeurs des cookies
      tokenCookie.value = token
      userCookie.value = JSON.stringify(customer)
    },

    logout() {
      this.customer = null
      this.token = null
      this.isAuthenticated = false
      
      // Supprimer les cookies
      const tokenCookie = useCookie('customer-token')
      const userCookie = useCookie('customer-user')
      tokenCookie.value = null
      userCookie.value = null
    },

    async checkAuth() {
      const tokenCookie = useCookie('customer-token')
      const userCookie = useCookie('customer-user')
      
      // Si les cookies existent, restaurer l'état du store
      if (tokenCookie.value && userCookie.value) {
        this.token = tokenCookie.value
        try {
          // Parser le cookie utilisateur
          let customerData: Customer
          if (typeof userCookie.value === 'string') {
            customerData = JSON.parse(userCookie.value) as Customer
          } else {
            customerData = userCookie.value as Customer
          }
          
          this.customer = customerData
          
          // Vérifier si le token est valide en appelant le backend
          try {
            const { apiBase } = useApi()
            const response = await fetch(`${apiBase}/api/auth/customer/me`, {
              method: 'GET',
              headers: {
                'Authorization': `Bearer ${this.token}`,
                'Content-Type': 'application/json',
              },
            })
            
            if (response.ok) {
              // Token valide - mettre à jour les infos client depuis le backend
              const customerDataFromBackend = await response.json()
              this.customer = customerDataFromBackend
              this.isAuthenticated = true
              // Mettre à jour le cookie avec les nouvelles données
              userCookie.value = JSON.stringify(customerDataFromBackend)
            } else {
              // Token expiré ou invalide - nettoyer tout
              this.isAuthenticated = false
              this.customer = null
              this.token = null
              tokenCookie.value = null
              userCookie.value = null
            }
          } catch (error) {
            // Erreur réseau - on considère que le token est invalide
            this.isAuthenticated = false
            this.customer = null
            this.token = null
            tokenCookie.value = null
            userCookie.value = null
          }
        } catch (e) {
          // Si erreur de parsing, nettoyer les cookies
          console.error('Erreur lors du parsing des cookies:', e)
          this.isAuthenticated = false
          this.customer = null
          this.token = null
          tokenCookie.value = null
          userCookie.value = null
        }
      } else {
        // Pas de cookies, client non authentifié
        this.isAuthenticated = false
        this.customer = null
        this.token = null
      }
    },
  },
})

