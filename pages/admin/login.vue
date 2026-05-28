<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50">
    <div class="w-full max-w-3xl bg-white rounded-lg shadow-lg p-8 mx-4">
      <!-- Logo / Titre -->
      <div class="text-center mb-8">
        <div class="flex justify-center mb-4">
          <img
            src="/images/logo.jpeg"
            alt="Al Madina Boutique Logo"
            class="h-16 w-auto"
            @error="handleImageError"
          />
        </div>
        <h1 class="text-xl font-bold mb-2" style="color: #DA9E19;">
          Al Madina Boutique
        </h1>
        <p class="text-gray-600">Administration</p>
      </div>

      <!-- Formulaire -->
      <form @submit.prevent="handleLogin" class="space-y-6">
        <!-- Email -->
        <div>
          <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
            Email
          </label>
          <input
            id="email"
            v-model="email"
            type="email"
            required
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-offset-0 transition"
            :class="error ? 'border-red-500 focus:ring-red-500' : 'focus:ring-[#DA9E19]'"
            placeholder="admin@example.com"
          />
        </div>

        <!-- Mot de passe -->
        <div>
          <label for="password" class="block text-sm font-medium text-gray-700 mb-2">
            Mot de passe
          </label>
          <input
            id="password"
            v-model="password"
            type="password"
            required
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-offset-0 transition"
            :class="error ? 'border-red-500 focus:ring-red-500' : 'focus:ring-[#DA9E19]'"
            placeholder="••••••••"
          />
        </div>

        <!-- Message d'erreur -->
        <div v-if="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {{ error }}
        </div>

        <!-- Bouton de connexion -->
        <button
          type="submit"
          :disabled="loading || loadingMicrosoft"
          class="w-full py-3 px-4 rounded-lg font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
          style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
          :style="loading ? 'opacity: 0.7;' : ''"
          @mouseover="($event.target as HTMLButtonElement).style.opacity = loading ? '0.7' : '0.9'"
          @mouseleave="($event.target as HTMLButtonElement).style.opacity = loading ? '0.7' : '1'"
        >
          <span v-if="!loading">Se connecter</span>
          <span v-else class="flex items-center justify-center">
            <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Connexion...
          </span>
        </button>

        <!-- Divider -->
        <div class="relative my-6">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-gray-300"></div>
          </div>
          <div class="relative flex justify-center text-sm">
            <span class="px-2 bg-white text-gray-500">Ou</span>
          </div>
        </div>

        <!-- Bouton Microsoft -->
        <button
          type="button"
          @click="handleMicrosoftLogin"
          :disabled="loading || loadingMicrosoft"
          class="w-full py-3 px-4 rounded-lg font-semibold text-white bg-[#0078D4] hover:bg-[#006CBE] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg flex items-center justify-center"
        >
          <svg v-if="!loadingMicrosoft" class="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 23 23">
            <path fill="#F25022" d="M1 1h10v10H1z"/>
            <path fill="#7FBA00" d="M12 1h10v10H12z"/>
            <path fill="#00A4EF" d="M1 12h10v10H1z"/>
            <path fill="#FFB900" d="M12 12h10v10H12z"/>
          </svg>
          <svg v-else class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span>{{ loadingMicrosoft ? 'Connexion...' : 'Continuer avec Microsoft' }}</span>
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
// Les imports Vue (ref, onMounted) sont auto-importés par Nuxt
// @ts-ignore - definePageMeta and navigateTo are auto-imported by Nuxt
definePageMeta({
  layout: false,
})

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)
const loadingMicrosoft = ref(false)
// @ts-ignore - useAuthStore and useApi are auto-imported by Nuxt
const authStore = useAuthStore()
// @ts-ignore
const { apiBase } = useApi()

// Debug: afficher l'URL de l'API (à retirer en production)
if (process.client) {
  console.log('API Base URL:', apiBase)
}

// Rediriger si déjà connecté
// @ts-ignore - onMounted, useLoadingStore are auto-imported by Nuxt
onMounted(async () => {
  // @ts-ignore
  const loadingStore = useLoadingStore()
  
  // Afficher le loader pendant la vérification
  loadingStore.show('Vérification de la connexion...')
  
  try {
    // Vérifier l'authentification
    await authStore.checkAuth()
    
    // Si l'utilisateur est déjà authentifié et admin/super admin, rediriger vers le dashboard
    if (authStore.isAuthenticated && (authStore.isAdmin || authStore.isSuperAdmin)) {
      loadingStore.setMessage('Redirection vers le dashboard...')
      // @ts-ignore - navigateTo is auto-imported by Nuxt
      await navigateTo('/admin')
      return
    }
  } catch (error) {
    console.error('Erreur lors de la vérification de l\'authentification:', error)
  } finally {
    // Masquer le loader
    loadingStore.hide()
  }
})

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.style.display = 'none'
}

const handleLogin = async () => {
  error.value = ''
  loading.value = true
  // @ts-ignore - useLoadingStore is auto-imported by Nuxt
  const loadingStore = useLoadingStore()
  loadingStore.show('Connexion en cours...')

  try {
    const response = await fetch(`${apiBase}/api/auth/admin/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email.value,
        password: password.value,
      }),
    })

    // Vérifier si la réponse est OK avant de parser le JSON
    if (!response.ok) {
      let errorMessage = 'Erreur de connexion'
      try {
        const errorData = await response.json()
        errorMessage = errorData.message || errorMessage
      } catch {
        // Si on ne peut pas parser le JSON, utiliser le statut HTTP
        errorMessage = `Erreur ${response.status}: ${response.statusText}`
      }
      throw new Error(errorMessage)
    }

    const data = await response.json()

    // Vérifier que l'utilisateur est ADMIN ou SUPER_ADMIN (pas MANAGER)
    if (data.user.role === 'MANAGER') {
      throw new Error('Accès refusé. Les gestionnaires ne peuvent pas accéder à l\'espace admin.')
    }

    if (data.user.role !== 'ADMIN' && data.user.role !== 'SUPER_ADMIN') {
      throw new Error('Accès refusé. Seuls les administrateurs et super administrateurs peuvent accéder à cette section.')
    }

    // Stocker le token et les infos utilisateur
    authStore.setAuth(data.user, data.access_token)
    
    // Vérifier immédiatement que l'état du store est bien mis à jour
    if (!authStore.isAuthenticated || !authStore.user || (!authStore.isAdmin && !authStore.isSuperAdmin)) {
      throw new Error('Erreur lors de la sauvegarde de la session')
    }
    
    loadingStore.setMessage('Redirection...')
    
    // Attendre un peu pour que les cookies soient sauvegardés dans le navigateur
    await new Promise(resolve => setTimeout(resolve, 200))
    
    // Masquer le loader avant la redirection
    loadingStore.hide()
    
    // Utiliser navigateTo de Nuxt pour une navigation SPA (sans rechargement complet)
    // @ts-ignore - navigateTo is auto-imported by Nuxt
    await navigateTo('/admin', { replace: true })
  } catch (err: any) {
    // Gestion améliorée des erreurs
    if (err.name === 'TypeError' && err.message.includes('fetch')) {
      error.value = 'Impossible de se connecter au serveur. Vérifiez que le backend est démarré sur le port 3001.'
    } else {
      error.value = err.message || 'Une erreur est survenue lors de la connexion'
    }
    loadingStore.hide()
  } finally {
    loading.value = false
  }
}

const handleMicrosoftLogin = async () => {
  error.value = ''
  loadingMicrosoft.value = true
  // @ts-ignore
  const loadingStore = useLoadingStore()
  loadingStore.show('Connexion Microsoft en cours...')

  try {
    // Charger MSAL si ce n'est pas déjà fait
    await loadMSALScript()

    const config = useRuntimeConfig()
    const microsoftClientId = config.public.microsoftClientId || ''

    if (!microsoftClientId) {
      error.value = 'Configuration Microsoft manquante. Veuillez contacter le support.'
      loadingMicrosoft.value = false
      loadingStore.hide()
      return
    }

    // Initialiser MSAL PublicClientApplication
    if (typeof window !== 'undefined' && (window as any).msal) {
      const msalConfig = {
        auth: {
          clientId: microsoftClientId,
          authority: 'https://login.microsoftonline.com/common',
          redirectUri: window.location.origin + '/admin/login'
        },
        cache: {
          cacheLocation: 'sessionStorage',
          storeAuthStateInCookie: false
        }
      }

      const msalInstance = new (window as any).msal.PublicClientApplication(msalConfig)

      // Démarrer l'authentification
      const loginRequest = {
        scopes: ['User.Read'],
        prompt: 'select_account'
      }

      const response = await msalInstance.loginPopup(loginRequest)

      // Récupérer les informations de l'utilisateur
      const graphResponse = await fetch('https://graph.microsoft.com/v1.0/me', {
        headers: {
          'Authorization': `Bearer ${response.accessToken}`
        }
      })

      const userInfo = await graphResponse.json()

      // Envoyer au backend
      const backendResponse = await fetch(`${apiBase}/api/auth/microsoft/admin/callback`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          accessToken: response.accessToken,
          userId: response.account?.homeAccountId || userInfo.id,
          email: userInfo.mail || userInfo.userPrincipalName,
          name: userInfo.displayName,
          firstName: userInfo.givenName,
          lastName: userInfo.surname,
          picture: null, // Microsoft Graph nécessite une requête séparée pour la photo
        }),
      })

      if (backendResponse.ok) {
        const data = await backendResponse.json()
        authStore.setAuth(data.user, data.access_token)
        loadingStore.setMessage('Redirection...')
        await new Promise(resolve => setTimeout(resolve, 200))
        loadingStore.hide()
        await navigateTo('/admin', { replace: true })
      } else {
        const errorData = await backendResponse.json().catch(() => ({ message: 'Erreur de connexion Microsoft' }))
        error.value = errorData.message || 'Erreur lors de l\'authentification Microsoft'
        loadingStore.hide()
      }
    } else {
      error.value = 'Impossible de charger Microsoft Authentication Library. Veuillez réessayer.'
      loadingStore.hide()
    }
  } catch (err: any) {
    console.error('Erreur lors de l\'authentification Microsoft:', err)
    error.value = err.message || 'Une erreur est survenue avec l\'authentification Microsoft. Veuillez réessayer.'
    loadingStore.hide()
  } finally {
    loadingMicrosoft.value = false
  }
}

const loadMSALScript = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined') {
      reject(new Error('Window is not defined'))
      return
    }

    if ((window as any).msal) {
      resolve()
      return
    }

    const script = document.createElement('script')
    script.src = 'https://alcdn.msauth.net/browser/2.38.0/js/msal-browser.min.js'
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('Failed to load MSAL script'))
    document.head.appendChild(script)
  })
}
</script>

<style scoped>
input:focus {
  outline: none;
}
</style>

