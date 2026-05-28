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
          <!-- Modal d'inscription -->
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
          Inscription
        </h2>
        <!-- Lien vers la connexion -->
        <p class="text-sm mt-2">
          <span class="text-gray-700">Déjà un compte ?</span>
          <button @click="openLogin" class="text-blue-600 font-bold hover:underline ml-1">
            Connectez-vous ici
          </button>
        </p>
      </div>

      <!-- Formulaire -->
      <form @submit.prevent="handleRegister" class="space-y-4 sm:space-y-6">
        <!-- Prénom -->
        <div>
          <label for="firstName" class="block text-sm font-medium text-gray-700 mb-2">
            Prénom
          </label>
          <input
            id="firstName"
            v-model="firstName"
            type="text"
            required
            minlength="2"
            class="w-full px-0 py-3 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] transition"
            :class="errors.firstName ? 'border-red-500' : ''"
            placeholder="Votre prénom"
          />
          <p v-if="errors.firstName" class="mt-1 text-sm text-red-500">{{ errors.firstName }}</p>
        </div>

        <!-- Nom -->
        <div>
          <label for="lastName" class="block text-sm font-medium text-gray-700 mb-2">
            Nom
          </label>
          <input
            id="lastName"
            v-model="lastName"
            type="text"
            required
            minlength="2"
            class="w-full px-0 py-3 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] transition"
            :class="errors.lastName ? 'border-red-500' : ''"
            placeholder="Votre nom"
          />
          <p v-if="errors.lastName" class="mt-1 text-sm text-red-500">{{ errors.lastName }}</p>
        </div>

        <!-- Email (optionnel) -->
        <div>
          <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
            Email <span class="text-gray-400 text-xs">(optionnel)</span>
          </label>
          <input
            id="email"
            v-model="email"
            type="email"
            class="w-full px-0 py-3 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] transition"
            :class="errors.email ? 'border-red-500' : ''"
            placeholder="email@example.com"
          />
          <p v-if="errors.email" class="mt-1 text-sm text-red-500">{{ errors.email }}</p>
        </div>

        <!-- Téléphone -->
        <div>
          <label for="phone" class="block text-sm font-medium text-gray-700 mb-2">
            Téléphone
          </label>
          <input
            id="phone"
            v-model="phone"
            type="tel"
            required
            minlength="8"
            class="w-full px-0 py-3 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] transition"
            :class="errors.phone ? 'border-red-500' : ''"
            placeholder="+221..."
          />
          <p v-if="errors.phone" class="mt-1 text-sm text-red-500">{{ errors.phone }}</p>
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
            minlength="6"
            class="w-full px-0 py-3 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] transition"
            :class="errors.password ? 'border-red-500' : ''"
            placeholder="••••••••"
          />
          <p v-if="errors.password" class="mt-1 text-sm text-red-500">{{ errors.password }}</p>
        </div>

        <!-- Confirmer le mot de passe -->
        <div>
          <label for="confirmPassword" class="block text-sm font-medium text-gray-700 mb-2">
            Confirmer le mot de passe
          </label>
          <input
            id="confirmPassword"
            v-model="confirmPassword"
            type="password"
            required
            minlength="6"
            class="w-full px-0 py-3 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] transition"
            :class="errors.confirmPassword ? 'border-red-500' : ''"
            placeholder="••••••••"
          />
          <p v-if="errors.confirmPassword" class="mt-1 text-sm text-red-500">{{ errors.confirmPassword }}</p>
        </div>

        <!-- Message d'erreur général -->
        <div v-if="generalError" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
          {{ generalError }}
        </div>

        <!-- Bouton d'inscription -->
        <button
          type="submit"
          :disabled="loading"
          class="w-full py-3 px-4 rounded-lg font-semibold text-black transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
          style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
        >
          <span v-if="!loading">S'inscrire</span>
          <span v-else class="flex items-center justify-center">
            <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Inscription...
          </span>
        </button>
      </form>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
// ref et reactive sont auto-importés par Nuxt
import { useAuthStore } from '~/stores/auth'

const props = defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits<{
  close: []
  registerSuccess: []
  openLogin: []
}>()

const firstName = ref('')
const lastName = ref('')
const email = ref('')
const phone = ref('')
const password = ref('')
const confirmPassword = ref('')
const loading = ref(false)
const generalError = ref('')
const errors = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
})

// @ts-ignore - useApi is auto-imported by Nuxt
const { apiBase } = useApi()

const closeModal = () => {
  emit('close')
  // Réinitialiser le formulaire
  firstName.value = ''
  lastName.value = ''
  email.value = ''
  phone.value = ''
  password.value = ''
  confirmPassword.value = ''
  generalError.value = ''
  Object.keys(errors).forEach(key => (errors[key as keyof typeof errors] = ''))
}

const openLogin = () => {
  emit('openLogin')
  closeModal()
}

const validateForm = () => {
  let isValid = true
  Object.keys(errors).forEach(key => (errors[key as keyof typeof errors] = ''))
  generalError.value = ''

  if (firstName.value.trim().length < 2) {
    errors.firstName = 'Le prénom doit contenir au moins 2 caractères.'
    isValid = false
  }
  if (lastName.value.trim().length < 2) {
    errors.lastName = 'Le nom doit contenir au moins 2 caractères.'
    isValid = false
  }
  if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    errors.email = 'Email invalide.'
    isValid = false
  }
  if (phone.value.trim().length < 8) {
    errors.phone = 'Le numéro de téléphone doit contenir au moins 8 caractères.'
    isValid = false
  }
  if (password.value.length < 6) {
    errors.password = 'Le mot de passe doit contenir au moins 6 caractères.'
    isValid = false
  }
  if (password.value !== confirmPassword.value) {
    errors.confirmPassword = 'Les mots de passe ne correspondent pas.'
    isValid = false
  }
  return isValid
}

const handleRegister = async () => {
  if (!validateForm()) {
    return
  }

  loading.value = true
  generalError.value = ''

  try {
    const payload = {
      firstName: firstName.value.trim(),
      lastName: lastName.value.trim(),
      email: email.value.trim() || undefined, // Envoyer undefined si vide
      phone: phone.value.trim(),
      password: password.value,
    }

    const response = await fetch(`${apiBase}/api/auth/customer/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })

    if (response.ok) {
      const data = await response.json()
      
      // Mettre à jour le store Pinia (qui gère aussi les cookies)
      const customerAuthStore = useCustomerAuthStore()
      customerAuthStore.setAuth(data.user, data.access_token)

      // Émettre l'événement de succès
      emit('registerSuccess')
      closeModal()
    } else {
      const errorData = await response.json().catch(() => ({ message: 'Erreur d\'inscription' }))
      generalError.value = errorData.message || 'Une erreur est survenue lors de l\'inscription.'
    }
  } catch (err) {
    console.error('Erreur lors de l\'inscription:', err)
    generalError.value = 'Une erreur réseau est survenue. Veuillez réessayer.'
  } finally {
    loading.value = false
  }
}
</script>

