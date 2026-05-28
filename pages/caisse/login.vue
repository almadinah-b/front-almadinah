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
        <p class="text-gray-600">Connexion Gestionnaire - Gestion de Caisse</p>
      </div>

      <!-- Formulaire -->
      <form @submit.prevent="handleLogin" @submit.stop class="space-y-6">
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
            placeholder="manager@example.com"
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
          :disabled="loading || loadingGoogle || loadingMicrosoft"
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

        <!-- Bouton Google -->
        <button
          type="button"
          @click="handleGoogleLogin"
          :disabled="loading || loadingGoogle"
          class="w-full py-3 px-4 rounded-lg font-semibold text-white bg-[#4285F4] hover:bg-[#357AE8] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg flex items-center justify-center mb-3"
        >
          <svg v-if="!loadingGoogle" class="w-5 h-5 mr-3" viewBox="0 0 24 24">
            <path fill="#ffffff" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#ffffff" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#ffffff" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#ffffff" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          <svg v-else class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span>{{ loadingGoogle ? 'Connexion...' : 'Continuer avec Google' }}</span>
        </button>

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
// @ts-ignore - definePageMeta and navigateTo are auto-imported by Nuxt
definePageMeta({
  layout: false,
})

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)
const loadingGoogle = ref(false)
const loadingMicrosoft = ref(false)
// @ts-ignore - useAuthStore and useApi are auto-imported by Nuxt
const authStore = useAuthStore()
// @ts-ignore
const { apiBase } = useApi()

// Rediriger si déjà connecté en tant que manager
onMounted(async () => {
  try {
    // Vérifier l'authentification
    await authStore.checkAuth()
    
    // Si l'utilisateur est déjà authentifié et manager, rediriger vers la caisse
    if (authStore.isAuthenticated && authStore.isManager) {
      await navigateTo('/caisse')
      return
    }
  } catch (error) {
    console.error('Erreur lors de la vérification de l\'authentification:', error)
  }
})

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.style.display = 'none'
}

const handleLogin = async () => {
  error.value = ''
  loading.value = true

  try {
    const response = await fetch(`${apiBase}/api/auth/caisse/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email.value,
        password: password.value,
      }),
    })

    if (!response.ok) {
      let errorMessage = 'Erreur de connexion'
      try {
        const errorData = await response.json()
        errorMessage = errorData.message || errorMessage
      } catch {
        errorMessage = `Erreur ${response.status}: ${response.statusText}`
      }
      throw new Error(errorMessage)
    }

    const data = await response.json()

    // Vérifier que l'utilisateur est un manager
    if (data.user.role !== 'MANAGER') {
      throw new Error('Accès réservé aux gestionnaires uniquement')
    }

    // Stocker le token et les infos utilisateur
    authStore.setAuth(data.user, data.access_token)
    
    // Attendre que le store soit mis à jour
    await nextTick()
    
    // Rediriger vers la page de la caisse
    if (process.client) {
      window.location.href = '/caisse'
    } else {
      await navigateTo('/caisse', { replace: true })
    }
  } catch (err: any) {
    if (err.name === 'TypeError' && err.message.includes('fetch')) {
      error.value = 'Impossible de se connecter au serveur. Vérifiez que le backend est démarré sur le port 3001.'
    } else {
      error.value = err.message || 'Une erreur est survenue lors de la connexion'
    }
  } finally {
    loading.value = false
  }
}

const handleMicrosoftLogin = async () => {
  error.value = ''
  loadingMicrosoft.value = true

  try {
    // Charger MSAL si ce n'est pas déjà fait
    await loadMSALScript()

    const config = useRuntimeConfig()
    const microsoftClientId = config.public.microsoftClientId || ''

    if (!microsoftClientId) {
      error.value = 'Configuration Microsoft manquante. Veuillez contacter le support.'
      loadingMicrosoft.value = false
      return
    }

    // Initialiser MSAL PublicClientApplication
    if (typeof window !== 'undefined' && (window as any).msal) {
      const msalConfig = {
        auth: {
          clientId: microsoftClientId,
          authority: 'https://login.microsoftonline.com/common',
          redirectUri: window.location.origin + '/caisse/login'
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
      const backendResponse = await fetch(`${apiBase}/api/auth/microsoft/caisse/callback`, {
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
          picture: null,
        }),
      })

      if (backendResponse.ok) {
        const data = await backendResponse.json()
        authStore.setAuth(data.user, data.access_token)
        await nextTick()
        
        if (process.client) {
          window.location.href = '/caisse'
        } else {
          await navigateTo('/caisse', { replace: true })
        }
      } else {
        const errorData = await backendResponse.json().catch(() => ({ message: 'Erreur de connexion Microsoft' }))
        error.value = errorData.message || 'Erreur lors de l\'authentification Microsoft'
      }
    } else {
      error.value = 'Impossible de charger Microsoft Authentication Library. Veuillez réessayer.'
    }
  } catch (err: any) {
    console.error('Erreur lors de l\'authentification Microsoft:', err)
    error.value = err.message || 'Une erreur est survenue avec l\'authentification Microsoft. Veuillez réessayer.'
  } finally {
    loadingMicrosoft.value = false
  }
}

const handleGoogleLogin = async () => {
  error.value = ''
  loadingGoogle.value = true

  try {
    // Charger le script Google si ce n'est pas déjà fait
    await loadGoogleScript()

    const config = useRuntimeConfig()
    const googleClientId = config.public.googleClientId || ''

    if (!googleClientId) {
      error.value = 'Configuration Google manquante. Veuillez contacter le support.'
      loadingGoogle.value = false
      return
    }

    if (typeof window !== 'undefined' && (window as any).google && (window as any).google.accounts) {
      // Initialiser Google Sign-In
      ;(window as any).google.accounts.id.initialize({
        client_id: googleClientId,
        callback: handleGoogleCallback,
      })

      // Créer un conteneur caché pour le bouton Google
      let buttonContainer = document.getElementById('google-signin-hidden-button')
      if (!buttonContainer) {
        buttonContainer = document.createElement('div')
        buttonContainer.id = 'google-signin-hidden-button'
        buttonContainer.style.position = 'fixed'
        buttonContainer.style.opacity = '0'
        buttonContainer.style.pointerEvents = 'none'
        buttonContainer.style.zIndex = '-1'
        document.body.appendChild(buttonContainer)
      } else {
        // Vider le conteneur s'il existe déjà
        buttonContainer.innerHTML = ''
      }

      // Rendre le bouton Google dans le conteneur caché
      ;(window as any).google.accounts.id.renderButton(buttonContainer, {
        type: 'standard',
        theme: 'filled_blue',
        size: 'large',
        text: 'signin_with',
        width: 300,
      })

      // Attendre que le bouton soit rendu
      await nextTick()
      
      // Trouver le bouton et simuler un clic
      const button = buttonContainer.querySelector('div[role="button"]') as HTMLElement
      if (button) {
        button.click()
      } else {
        // Fallback: essayer avec One Tap
        ;(window as any).google.accounts.id.prompt()
      }
    } else {
      error.value = 'Impossible de charger Google Sign-In. Veuillez réessayer.'
      loadingGoogle.value = false
    }
  } catch (err: any) {
    console.error('Erreur lors de l\'authentification Google:', err)
    error.value = err.message || 'Une erreur est survenue avec l\'authentification Google. Veuillez réessayer.'
    loadingGoogle.value = false
  }
}

const handleGoogleCallback = async (response: { credential: string }) => {
  try {
    // Envoyer le token Google au backend
    const backendResponse = await fetch(`${apiBase}/api/auth/google/caisse/callback`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        credential: response.credential,
      }),
    })

    if (backendResponse.ok) {
      const data = await backendResponse.json()
      
      // Vérifier que l'utilisateur est un manager
      if (data.user.role !== 'MANAGER') {
        error.value = 'Accès réservé aux gestionnaires uniquement'
        loadingGoogle.value = false
        return
      }

      authStore.setAuth(data.user, data.access_token)
      await nextTick()
      
      if (process.client) {
        window.location.href = '/caisse'
      } else {
        await navigateTo('/caisse', { replace: true })
      }
    } else {
      const errorData = await backendResponse.json().catch(() => ({ message: 'Erreur de connexion Google' }))
      error.value = errorData.message || 'Erreur lors de l\'authentification Google'
      loadingGoogle.value = false
    }
  } catch (err) {
    console.error('Erreur lors du callback Google:', err)
    error.value = 'Une erreur est survenue. Veuillez réessayer.'
    loadingGoogle.value = false
  }
}

const loadGoogleScript = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined') {
      reject(new Error('Window is not defined'))
      return
    }

    if ((window as any).google && (window as any).google.accounts) {
      resolve()
      return
    }

    const script = document.createElement('script')
    script.src = 'https://accounts.google.com/gsi/client'
    script.async = true
    script.defer = true
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('Failed to load Google script'))
    document.head.appendChild(script)
  })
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
