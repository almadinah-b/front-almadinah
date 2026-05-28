<template>
  <header class="bg-white/95 backdrop-blur-sm shadow-md border-b border-[#DA9E19]/20 sticky top-0 z-40">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-20 gap-4">
        <!-- Logo à gauche -->
        <div class="flex items-center flex-shrink-0">
          <NuxtLink to="/boutique" class="flex items-center">
            <img
              src="/images/logo.jpeg"
              alt="Al Madina Boutique Logo"
              class="h-14 w-auto mr-3"
              @error="handleImageError"
            />
            <h1 class="text-xl font-bold" style="color: #DA9E19;">
              Al Madina Boutique
            </h1>
          </NuxtLink>
        </div>

        <!-- Barre de recherche au milieu (cachée sur mobile) -->
        <div class="hidden md:flex flex-1 max-w-2xl mx-4">
          <div class="relative w-full">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Rechercher un produit..."
              class="w-full px-4 py-2 pl-10 rounded-full border-2 border-gray-200 focus:border-[#DA9E19] focus:outline-none transition"
              @keyup.enter="handleSearch"
            />
            <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        <!-- Navigation et icônes à droite -->
        <div class="flex items-center space-x-4 lg:space-x-6 flex-shrink-0">
          <!-- Liens de navigation (cachés sur mobile) -->
          <NuxtLink to="/boutique" class="hidden lg:block text-sm font-semibold text-gray-800 hover:text-[#DA9E19] transition">Accueil</NuxtLink>
          <NuxtLink to="/boutique/catalogue" class="hidden lg:block text-sm font-semibold text-gray-800 hover:text-[#DA9E19] transition">Nos produits</NuxtLink>
          
          <!-- Bouton menu hamburger (visible uniquement sur mobile) -->
          <button
            @click.stop="toggleMobileMenu"
            class="lg:hidden p-2 text-gray-700 hover:text-[#DA9E19] transition"
            aria-label="Menu"
          >
            <svg
              v-if="!showMobileMenu"
              class="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg
              v-else
              class="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <!-- Icône Panier avec aperçu (cachée sur mobile) -->
          <ClientOnly>
            <div class="hidden lg:block relative group">
              <NuxtLink to="/boutique/panier" class="relative p-2 text-gray-700 hover:text-[#DA9E19] transition block">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span v-if="cartCount > 0" class="absolute top-0 right-0 bg-[#DA9E19] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{{ cartCount }}</span>
              </NuxtLink>
              
              <!-- Aperçu du panier -->
              <div
                v-if="cartCount > 0"
                class="absolute right-0 top-full mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200"
              >
                <div class="p-4 max-h-96 overflow-y-auto">
                  <!-- Titre -->
                  <h3 class="text-lg font-semibold text-black mb-4">Panier ({{ cartCount }})</h3>
                  
                  <!-- Liste des produits -->
                  <div class="space-y-3 mb-4">
                    <div
                      v-for="item in cartItems"
                      :key="item.productId"
                      class="flex items-center gap-3 pb-3 border-b border-gray-100 last:border-0"
                    >
                      <!-- Image du produit -->
                      <div class="flex-shrink-0">
                        <img
                          :src="item.image || '/images/placeholder.png'"
                          :alt="item.name"
                          class="w-16 h-16 object-cover rounded-lg"
                          @error="handleImageError"
                        />
                      </div>
                      
                      <!-- Détails du produit -->
                      <div class="flex-1 min-w-0">
                        <div class="flex items-center gap-1.5 mb-1">
                          <h4 class="text-sm font-medium text-black truncate">{{ item.name }}</h4>
                          <!-- Badge promotion -->
                          <span
                            v-if="item.promotion"
                            class="px-1 py-0.5 rounded text-[9px] font-semibold bg-red-500 text-white flex-shrink-0"
                          >
                            PROMO
                          </span>
                        </div>
                        <p class="text-xs text-gray-500">Quantité: {{ item.quantity }}</p>

                        <!-- Personnalisations choisies -->
                        <div
                          v-if="item.selectedCustomizations && Object.keys(item.selectedCustomizations).length"
                          class="mt-1"
                        >
                          <div class="flex flex-wrap gap-1">
                            <span
                              v-for="(value, name) in item.selectedCustomizations"
                              :key="name"
                              class="inline-flex items-center px-1.5 py-0.5 rounded-full bg-gray-100 text-[10px] text-gray-700"
                            >
                              <span class="font-semibold mr-0.5">{{ name }}:</span>
                              <span>{{ value }}</span>
                            </span>
                          </div>
                        </div>

                        <!-- Prix avec promotion -->
                        <div v-if="item.promoPrice !== undefined && item.promoPrice < item.originalPrice" class="mt-1">
                          <p class="text-sm font-semibold text-[#DA9E19]">
                            {{ formatPrice(Number(item.promoPrice) * item.quantity) }}
                          </p>
                          <p class="text-xs text-gray-400 line-through">
                            {{ formatPrice(Number(item.originalPrice) * item.quantity) }}
                          </p>
                        </div>
                        <!-- Prix normal -->
                        <div v-else class="mt-1">
                          <p class="text-sm font-semibold text-[#DA9E19]">
                            {{ formatPrice(Number(item.price) * item.quantity) }}
                          </p>
                        </div>
                      </div>
                      
                      <!-- Bouton supprimer -->
                      <button
                        @click.stop="removeItem(item.productId)"
                        class="flex-shrink-0 p-1 text-gray-400 hover:text-red-500 transition"
                        title="Retirer du panier"
                      >
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  
                  <!-- Total -->
                  <div class="border-t border-gray-200 pt-4 mt-4">
                    <div class="flex justify-between items-center mb-4">
                      <span class="text-base font-semibold text-black">Total:</span>
                      <span class="text-lg font-bold text-[#DA9E19]">
                        {{ formatPrice(cartTotalTTC) }}
                      </span>
                    </div>
                    
                    <!-- Bouton Voir le panier -->
                    <NuxtLink
                      to="/boutique/panier"
                      class="block w-full px-4 py-2 rounded-lg font-semibold text-black text-center transition-all duration-300 shadow-md hover:shadow-lg"
                      style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
                    >
                      Voir le panier
                    </NuxtLink>
                  </div>
                </div>
              </div>
            </div>
            <template #fallback>
              <NuxtLink to="/boutique/panier" class="hidden lg:block relative p-2 text-gray-700 hover:text-[#DA9E19] transition block">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </NuxtLink>
            </template>
          </ClientOnly>

          <!-- Icône Profil + menu (cachée sur mobile) -->
          <ClientOnly>
            <div class="hidden lg:block relative">
              <button
                @click="toggleProfileMenu"
                class="p-2 text-gray-700 hover:text-[#DA9E19] transition"
              >
                <img
                  v-if="customerProfile?.profilePicture"
                  :src="customerProfile.profilePicture"
                  :alt="`${customerProfile?.firstName || ''} ${customerProfile?.lastName || ''}`"
                  class="w-8 h-8 rounded-full object-cover"
                  @error="handleProfileImageError"
                />
                <svg
                  v-else
                  class="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </button>

              <!-- Menu déroulant -->
              <div
                v-if="showProfileMenu"
                class="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-50 p-4 space-y-3"
              >
                <template v-if="isCustomerAuthenticated">
                  <NuxtLink
                    to="/boutique/client"
                    class="block text-sm font-semibold text-gray-800 hover:text-[#DA9E19]"
                    @click="showProfileMenu = false"
                  >
                    Mon Espace
                  </NuxtLink>
                  <button
                    @click="handleLogout"
                    class="w-full px-4 py-2 rounded-lg font-semibold text-white bg-black hover:bg-gray-800 transition"
                  >
                    Se déconnecter
                  </button>
                </template>
                <template v-else>
                  <button
                    @click="openLogin"
                    class="w-full px-4 py-2 rounded-lg font-semibold text-white bg-black hover:bg-gray-800 transition"
                  >
                    Se connecter
                  </button>
                </template>
              </div>
            </div>
            <template #fallback>
              <div class="hidden lg:block relative">
                <button class="p-2 text-gray-700">
                  <svg
                    class="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </button>
              </div>
            </template>
          </ClientOnly>
        </div>
      </div>
      
      <!-- Menu mobile dropdown -->
      <Transition
        enter-active-class="transition ease-out duration-200"
        enter-from-class="opacity-0 transform -translate-y-2"
        enter-to-class="opacity-100 transform translate-y-0"
        leave-active-class="transition ease-in duration-150"
        leave-from-class="opacity-100 transform translate-y-0"
        leave-to-class="opacity-0 transform -translate-y-2"
      >
        <div
          v-if="showMobileMenu"
          key="mobile-menu"
          class="lg:hidden border-t border-gray-200 bg-white"
          @click.stop
        >
          <div class="px-4 py-4 space-y-4">
          <!-- Barre de recherche mobile -->
          <div class="relative">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Rechercher un produit..."
              class="w-full px-4 py-2 pl-10 rounded-full border-2 border-gray-200 focus:border-[#DA9E19] focus:outline-none transition"
              @keyup.enter="handleSearch"
            />
            <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          
          <!-- Liens de navigation mobile -->
          <div class="space-y-2">
            <NuxtLink
              to="/boutique"
              class="block px-4 py-2 text-base font-semibold text-gray-800 hover:text-[#DA9E19] hover:bg-gray-50 rounded-lg transition"
              @click="closeMobileMenu"
            >
              Accueil
            </NuxtLink>
            <NuxtLink
              to="/boutique/catalogue"
              class="block px-4 py-2 text-base font-semibold text-gray-800 hover:text-[#DA9E19] hover:bg-gray-50 rounded-lg transition"
              @click="closeMobileMenu"
            >
              Nos produits
            </NuxtLink>
          </div>
          
          <!-- Panier mobile -->
          <ClientOnly>
            <NuxtLink
              to="/boutique/panier"
              class="flex items-center justify-between px-4 py-2 text-base font-semibold text-gray-800 hover:text-[#DA9E19] hover:bg-gray-50 rounded-lg transition"
              @click="closeMobileMenu"
            >
              <span>Panier</span>
              <span v-if="cartCount > 0" class="bg-[#DA9E19] text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">{{ cartCount }}</span>
            </NuxtLink>
            <template #fallback>
              <NuxtLink
                to="/boutique/panier"
                class="flex items-center justify-between px-4 py-2 text-base font-semibold text-gray-800 hover:text-[#DA9E19] hover:bg-gray-50 rounded-lg transition"
                @click="closeMobileMenu"
              >
                <span>Panier</span>
              </NuxtLink>
            </template>
          </ClientOnly>
          
          <!-- Profil mobile -->
          <ClientOnly>
            <div class="border-t border-gray-200 pt-4">
              <template v-if="isCustomerAuthenticated">
                <NuxtLink
                  to="/boutique/client"
                  class="block px-4 py-2 text-base font-semibold text-gray-800 hover:text-[#DA9E19] hover:bg-gray-50 rounded-lg transition"
                  @click="closeMobileMenu"
                >
                  Mon Espace
                </NuxtLink>
                <button
                  @click="handleLogoutMobile"
                  class="w-full mt-2 px-4 py-2 rounded-lg font-semibold text-white bg-black hover:bg-gray-800 transition"
                >
                  Se déconnecter
                </button>
              </template>
              <template v-else>
                <button
                  @click="openLoginMobile"
                  class="w-full px-4 py-2 rounded-lg font-semibold text-white bg-black hover:bg-gray-800 transition"
                >
                  Se connecter
                </button>
              </template>
            </div>
            <template #fallback>
              <div class="border-t border-gray-200 pt-4">
                <button
                  @click="openLoginMobile"
                  class="w-full px-4 py-2 rounded-lg font-semibold text-white bg-black hover:bg-gray-800 transition"
                >
                  Se connecter
                </button>
              </div>
            </template>
          </ClientOnly>
          </div>
        </div>
      </Transition>
    </div>
  </header>

  <!-- Modal de connexion -->
  <LoginModal
    :is-open="showLoginModal"
    @close="showLoginModal = false"
    @login-success="handleLoginSuccess"
    @open-register="handleOpenRegister"
  />
  
  <!-- Modal d'inscription -->
  <RegisterModal
    :is-open="showRegisterModal"
    @close="showRegisterModal = false"
    @register-success="handleRegisterSuccess"
    @open-login="handleOpenLogin"
  />
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'

const searchQuery = ref('')

// Utiliser le composable useCart
const { cartCount, cartItems, removeFromCart, loadCart, cartTotalTTC } = useCart()
const showProfileMenu = ref(false)
const showMobileMenu = ref(false)
const showLoginModal = ref(false)
const showRegisterModal = ref(false)

// Utiliser le store d'authentification client
const customerAuthStore = useCustomerAuthStore()

// Utiliser storeToRefs pour garantir la réactivité
const { isAuthenticated: isCustomerAuthenticated, customer: customerProfile } = storeToRefs(customerAuthStore)

// @ts-ignore
const { apiBase } = useApi()

// Formater le prix
const formatPrice = (price: number | string) => {
  const numPrice = typeof price === 'string' ? parseFloat(price) : price
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XOF',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(numPrice).replace('XOF', 'FCFA')
}

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.src = '/images/placeholder.png'
}

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    navigateTo(`/boutique/catalogue?search=${encodeURIComponent(searchQuery.value)}`)
  }
}

// Retirer un produit du panier
const removeItem = (productId: number) => {
  removeFromCart(productId)
}

const toggleProfileMenu = () => {
  showProfileMenu.value = !showProfileMenu.value
}

const toggleMobileMenu = () => {
  showMobileMenu.value = !showMobileMenu.value
  // Fermer le menu profil si ouvert
  if (showProfileMenu.value) {
    showProfileMenu.value = false
  }
}

const closeMobileMenu = () => {
  showMobileMenu.value = false
}

const openLogin = () => {
  showProfileMenu.value = false
  showLoginModal.value = true
}

const openLoginMobile = () => {
  showMobileMenu.value = false
  showLoginModal.value = true
}

const handleLogout = () => {
  customerAuthStore.logout()
  showProfileMenu.value = false
  navigateTo('/boutique')
}

const handleLogoutMobile = () => {
  customerAuthStore.logout()
  showMobileMenu.value = false
  navigateTo('/boutique')
}

const handleLoginSuccess = async () => {
  // Le store est déjà mis à jour par LoginModal
  showLoginModal.value = false
  showProfileMenu.value = false
  showMobileMenu.value = false
  
  // Attendre le prochain tick pour que Vue mette à jour la réactivité
  await nextTick()
}

const handleOpenRegister = () => {
  showLoginModal.value = false
  showRegisterModal.value = true
}

const handleRegisterSuccess = async () => {
  // Le store est déjà mis à jour par RegisterModal
  showRegisterModal.value = false
  showProfileMenu.value = false
  showMobileMenu.value = false
  
  // Attendre le prochain tick pour que Vue mette à jour la réactivité
  await nextTick()
}

const handleOpenLogin = () => {
  showRegisterModal.value = false
  showLoginModal.value = true
}

const handleProfileImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.style.display = 'none'
}

// Fermer le menu mobile quand on clique en dehors
const handleClickOutside = (event: MouseEvent) => {
  const target = event.target as HTMLElement
  // Ne pas fermer si on clique sur le bouton hamburger ou dans le menu mobile
  if (target.closest('button[aria-label="Menu"]') || target.closest('.lg\\:hidden.border-t')) {
    return
  }
  if (showMobileMenu.value && !target.closest('header')) {
    showMobileMenu.value = false
  }
}

onMounted(async () => {
  // Vérifier l'authentification via le store
  await customerAuthStore.checkAuth()
  loadCart() // Charger le panier au montage
  
  // Fermer le menu mobile quand on change de route
  const router = useRouter()
  router.afterEach(() => {
    showMobileMenu.value = false
  })
  
  // Ajouter le listener pour fermer le menu en cliquant en dehors
  document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

