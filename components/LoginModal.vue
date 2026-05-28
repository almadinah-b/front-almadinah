<template>
  <!-- Overlay avec filtre transparent -->
  <Teleport to="body">
    <Transition
      enter-active-class="transition ease-out duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition ease-in duration-200"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isOpen"
        class="fixed inset-0 z-[100] flex items-start sm:items-center justify-center bg-black bg-opacity-50 p-4 pt-8 sm:pt-4 overflow-y-auto"
        @click.self="closeModal"
      >
        <Transition
          enter-active-class="transition ease-out duration-300"
          enter-from-class="opacity-0 transform scale-95 -translate-y-4"
          enter-to-class="opacity-100 transform scale-100 translate-y-0"
          leave-active-class="transition ease-in duration-200"
          leave-from-class="opacity-100 transform scale-100 translate-y-0"
          leave-to-class="opacity-0 transform scale-95 -translate-y-4"
        >
          <!-- Modal de connexion -->
          <div
            v-if="isOpen"
            class="bg-white rounded-lg shadow-xl w-full max-w-md mx-auto p-4 sm:p-6 md:p-8 relative max-h-[90vh] overflow-y-auto mt-4 sm:mt-0"
          >
      <!-- Bouton fermer -->
      <button
        @click="closeModal"
        class="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <!-- Titre -->
      <div class="text-center mb-6 sm:mb-8">
        <h2 class="text-xl sm:text-2xl font-semibold text-black mb-2">
          Connexion
        </h2>
        <!-- Lien vers l'inscription -->
        <p class="text-sm mt-2">
          <span class="text-gray-700">Pas de compte ?</span>
          <button @click="openRegister" class="text-blue-600 font-bold hover:underline ml-1">
            Inscrivez-vous ici
          </button>
        </p>
      </div>

      <!-- Formulaire -->
      <form @submit.prevent="handleLogin" class="space-y-4 sm:space-y-6">
        <!-- Email ou Téléphone -->
        <div>
          <label for="emailOrPhone" class="block text-sm font-medium text-gray-700 mb-2">
            Email ou Téléphone
          </label>
          <input
            id="emailOrPhone"
            v-model="emailOrPhone"
            type="text"
            required
            class="w-full px-0 py-3 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] transition"
            :class="error ? 'border-red-500' : ''"
            placeholder="email@example.com ou +221..."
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
            class="w-full px-0 py-3 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] transition"
            :class="error ? 'border-red-500' : ''"
            placeholder="••••••••"
          />
          <!-- Mot de passe oublié -->
          <div class="mt-2">
            <a href="#" class="text-black font-normal hover:underline">Mot de passe oublié</a>
          </div>
        </div>

        <!-- Message d'erreur -->
        <div v-if="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
          {{ error }}
        </div>

        <!-- Bouton de connexion -->
        <button
          type="submit"
          :disabled="loading"
          class="w-full py-3 px-4 rounded-lg font-semibold text-black transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
          style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
        >
          <span v-if="!loading">Se connecter</span>
          <span v-else class="flex items-center justify-center">
            <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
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

        <!-- Boutons de connexion sociale -->
        <div class="space-y-3">
          <!-- Bouton Google -->
          <div id="google-signin-button" class="w-full flex justify-center"></div>
          
          <!-- Bouton Facebook -->
          <button
            type="button"
            @click="handleFacebookLogin"
            :disabled="loadingFacebook"
            class="w-full py-3 px-4 rounded-lg font-semibold text-white bg-[#1877F2] hover:bg-[#166FE5] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg flex items-center justify-center"
          >
            <svg v-if="!loadingFacebook" class="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
            <svg v-else class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>{{ loadingFacebook ? 'Connexion...' : 'Continuer avec Facebook' }}</span>
          </button>
        </div>
      </form>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
const props = defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits<{
  close: []
  loginSuccess: []
  openRegister: []
}>()

const emailOrPhone = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)
const loadingGoogle = ref(false)
const loadingFacebook = ref(false)
const googleButtonLoaded = ref(false)
const facebookSDKLoaded = ref(false)

// @ts-ignore - useApi is auto-imported by Nuxt
const { apiBase } = useApi()

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.style.display = 'none'
}

const closeModal = () => {
  emit('close')
  error.value = ''
  emailOrPhone.value = ''
  password.value = ''
}

const openRegister = () => {
  emit('openRegister')
  closeModal()
}

const handleLogin = async () => {
  error.value = ''
  loading.value = true

  try {
    const response = await fetch(`${apiBase}/api/auth/customer/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        emailOrPhone: emailOrPhone.value,
        password: password.value,
      }),
    })

    if (response.ok) {
      const data = await response.json()
      
      // Mettre à jour le store Pinia (qui gère aussi les cookies)
      const customerAuthStore = useCustomerAuthStore()
      customerAuthStore.setAuth(data.user, data.access_token)
      
      // Émettre l'événement de succès
      emit('loginSuccess')
      closeModal()
    } else {
      const errorData = await response.json().catch(() => ({ message: 'Erreur de connexion' }))
      error.value = errorData.message || 'Email/téléphone ou mot de passe incorrect'
    }
  } catch (err) {
    console.error('Erreur lors de la connexion:', err)
    error.value = 'Une erreur est survenue. Veuillez réessayer.'
  } finally {
    loading.value = false
  }
}

const initGoogleSignIn = async () => {
  if (googleButtonLoaded.value || typeof window === 'undefined') return

  try {
    await loadGoogleScript()

    const config = useRuntimeConfig()
    const googleClientId = config.public.googleClientId || ''

    if (!googleClientId) {
      console.warn('Google Client ID not configured')
      return
    }

    if ((window as any).google && (window as any).google.accounts) {
      (window as any).google.accounts.id.initialize({
        client_id: googleClientId,
        callback: handleGoogleCallback,
      })

      await nextTick()
      const buttonContainer = document.getElementById('google-signin-button')
      if (buttonContainer && !googleButtonLoaded.value) {
        (window as any).google.accounts.id.renderButton(buttonContainer, {
          type: 'standard',
          theme: 'outline',
          size: 'large',
          text: 'signin_with',
          width: 350,
        })
        googleButtonLoaded.value = true
      }
    }
  } catch (err) {
    console.error('Erreur lors de l\'initialisation Google Sign-In:', err)
  }
}

// Initialiser Google Sign-In quand le modal s'ouvre
watch(() => props.isOpen, async (newVal) => {
  if (newVal) {
    await nextTick()
    await initGoogleSignIn()
  }
}, { immediate: true })

const handleGoogleCallback = async (response: { credential: string }) => {
  try {
    // Envoyer le token Google au backend
    const backendResponse = await fetch(`${apiBase}/api/auth/google/callback`, {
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
      
      // Mettre à jour le store Pinia
      const customerAuthStore = useCustomerAuthStore()
      customerAuthStore.setAuth(data.user, data.access_token)
      
      // Émettre l'événement de succès
      emit('loginSuccess')
      closeModal()
    } else {
      const errorData = await backendResponse.json().catch(() => ({ message: 'Erreur de connexion Google' }))
      error.value = errorData.message || 'Erreur lors de l\'authentification Google'
    }
  } catch (err) {
    console.error('Erreur lors du callback Google:', err)
    error.value = 'Une erreur est survenue. Veuillez réessayer.'
  } finally {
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

const initFacebookSDK = async (): Promise<boolean> => {
  if (facebookSDKLoaded.value || typeof window === 'undefined') {
    return !!((window as any).FB)
  }

  try {
    // Attendre que le script SDK soit chargé (il est maintenant dans le head)
    await waitForFacebookSDK()

    const config = useRuntimeConfig()
    const facebookAppId = config.public.facebookAppId || ''

    if (!facebookAppId) {
      console.warn('Facebook App ID not configured')
      return false
    }

    // Initialiser Facebook SDK une seule fois
    if ((window as any).FB && !facebookSDKLoaded.value) {
      (window as any).FB.init({
        appId: facebookAppId,
        cookie: true,
        xfbml: true,
        version: 'v18.0'
      })
      facebookSDKLoaded.value = true
      return true
    }

    return !!((window as any).FB)
  } catch (err) {
    console.error('Erreur lors de l\'initialisation Facebook SDK:', err)
    return false
  }
}

const waitForFacebookSDK = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined') {
      reject(new Error('Window is not defined'))
      return
    }

    // Si FB est déjà disponible
    if ((window as any).FB) {
      resolve()
      return
    }

    // Attendre que le script SDK se charge (max 10 secondes)
    let attempts = 0
    const maxAttempts = 100 // 10 secondes max (100 * 100ms)
    
    const checkFB = setInterval(() => {
      attempts++
      if ((window as any).FB) {
        clearInterval(checkFB)
        resolve()
      } else if (attempts >= maxAttempts) {
        clearInterval(checkFB)
        reject(new Error('Facebook SDK failed to load within timeout'))
      }
    }, 100)
  })
}

const handleFacebookLogin = async () => {
  error.value = ''
  loadingFacebook.value = true

  try {
    // Initialiser Facebook SDK si nécessaire
    const sdkReady = await initFacebookSDK()

    if (!sdkReady || !(window as any).FB) {
      error.value = 'Impossible de charger Facebook SDK. Veuillez réessayer.'
      loadingFacebook.value = false
      return
    }

    // Lancer la connexion Facebook
    (window as any).FB.login((response: any) => {
      if (response.authResponse) {
        // Récupérer les informations de l'utilisateur
        (window as any).FB.api('/me', { fields: 'id,name,email,picture' }, async (userInfo: any) => {
          try {
            // Envoyer le token d'accès et les informations utilisateur au backend
            const backendResponse = await fetch(`${apiBase}/api/auth/facebook/callback`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                accessToken: response.authResponse.accessToken,
                userId: userInfo.id,
                email: userInfo.email,
                name: userInfo.name,
                picture: userInfo.picture?.data?.url || null,
              }),
            })

            if (backendResponse.ok) {
              const data = await backendResponse.json()
              
              // Mettre à jour le store Pinia
              const customerAuthStore = useCustomerAuthStore()
              customerAuthStore.setAuth(data.user, data.access_token)
              
              // Émettre l'événement de succès
              emit('loginSuccess')
              closeModal()
            } else {
              const errorData = await backendResponse.json().catch(() => ({ message: 'Erreur de connexion Facebook' }))
              error.value = errorData.message || 'Erreur lors de l\'authentification Facebook'
            }
          } catch (err) {
            console.error('Erreur lors du callback Facebook:', err)
            error.value = 'Une erreur est survenue. Veuillez réessayer.'
          } finally {
            loadingFacebook.value = false
          }
        })
      } else {
        error.value = 'Connexion Facebook annulée'
        loadingFacebook.value = false
      }
    }, { scope: 'email,public_profile' })
  } catch (err) {
    console.error('Erreur lors de l\'authentification Facebook:', err)
    error.value = 'Une erreur est survenue avec l\'authentification Facebook. Veuillez réessayer.'
    loadingFacebook.value = false
  }
}

// Note: Le script Facebook SDK est maintenant chargé directement dans le <head> via nuxt.config.ts
// Cette fonction n'est plus nécessaire mais conservée pour référence
</script>

