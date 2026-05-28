<template>
  <div class="min-h-screen bg-white">
    <!-- Header -->
    <Header :favorites-count="0" />

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-6 sm:py-8 lg:py-12">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        <!-- Colonne gauche : Liste des produits -->
        <div class="lg:col-span-2 order-2 lg:order-1">
          <h1 class="text-2xl sm:text-3xl font-bold text-black mb-6 sm:mb-8">Panier</h1>

          <!-- Panier vide -->
          <div v-if="cartItems.length === 0" class="text-center py-12">
            <svg class="w-24 h-24 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <p class="text-gray-500 text-lg mb-4">Votre panier est vide</p>
            <NuxtLink
              to="/boutique/catalogue"
              class="inline-block px-6 py-3 rounded-lg font-semibold text-black transition-all duration-300 shadow-md hover:shadow-lg"
              style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
            >
              Continuer vos achats
            </NuxtLink>
          </div>

          <!-- Liste des produits -->
          <div v-else class="space-y-0">
            <div
              v-for="(item, index) in cartItems"
              :key="item.productId"
              class="relative flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 py-4 sm:py-6"
              :class="{ 'border-b border-gray-200': index < cartItems.length - 1 }"
            >
              <!-- Photo du produit -->
              <div class="flex-shrink-0 w-full sm:w-auto">
                <img
                  :src="item.image || '/images/placeholder.png'"
                  :alt="item.name"
                  class="w-full sm:w-20 h-48 sm:h-20 object-cover rounded-lg"
                  @error="handleImageError"
                />
              </div>

              <!-- Nom du produit + personnalisations + quantité -->
              <div class="flex-1 min-w-0 w-full sm:w-auto">
                <div class="flex items-center gap-2 mb-1.5">
                  <h3 class="text-base sm:text-lg font-medium text-black truncate">{{ item.name }}</h3>
                  <!-- Badge promotion -->
                  <span
                    v-if="item.promotion"
                    class="px-2 py-1 rounded text-xs font-semibold bg-red-500 text-white"
                  >
                    PROMO
                  </span>
                </div>

                <!-- Personnalisations choisies -->
                <div
                  v-if="item.selectedCustomizations && Object.keys(item.selectedCustomizations).length"
                  class="mb-2"
                >
                  <div class="flex flex-wrap gap-1.5">
                    <span
                      v-for="(value, name) in item.selectedCustomizations"
                      :key="name"
                      class="inline-flex items-center px-2 py-0.5 rounded-full bg-gray-100 text-[11px] text-gray-700"
                    >
                      <span class="font-semibold mr-1">{{ name }}:</span>
                      <span>{{ value }}</span>
                    </span>
                  </div>
                </div>
                
                <!-- Système de quantité -->
                <div class="flex items-center gap-3">
                  <button
                    @click="decreaseQuantity(item.productId)"
                    class="w-8 h-8 flex items-center justify-center rounded-lg border-2 border-gray-300 text-gray-600 hover:border-[#DA9E19] hover:text-[#DA9E19] transition"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4" />
                    </svg>
                  </button>
                  
                  <span class="text-lg font-semibold text-black min-w-[3rem] text-center">
                    {{ item.quantity }}
                  </span>
                  
                  <button
                    @click="increaseQuantity(item.productId)"
                    class="w-8 h-8 flex items-center justify-center rounded-lg border-2 border-gray-300 text-gray-600 hover:border-[#DA9E19] hover:text-[#DA9E19] transition"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              </div>

              <!-- Prix -->
              <div class="flex-shrink-0 text-left sm:text-right w-full sm:w-auto flex sm:block justify-between sm:justify-end items-center sm:items-end">
                <!-- Prix total avec promotion -->
                <div v-if="item.promoPrice !== undefined && item.promoPrice < item.originalPrice">
                  <p class="text-lg font-semibold text-black mb-1">
                    {{ formatPrice(Number(item.promoPrice) * item.quantity) }}
                  </p>
                  <p class="text-sm text-gray-400 line-through mb-1">
                    {{ formatPrice(Number(item.originalPrice) * item.quantity) }}
                  </p>
                  <p class="text-xs text-red-500 font-semibold">
                    {{ item.promotion?.type === 'PERCENTAGE' 
                      ? `-${item.promotion.value}%` 
                      : `-${formatPrice(item.promotion.value)}` }}
                  </p>
                </div>
                <!-- Prix normal sans promotion -->
                <div v-else>
                  <p class="text-lg font-semibold text-black mb-2">
                    {{ formatPrice(Number(item.price) * item.quantity) }}
                  </p>
                  <p class="text-sm text-gray-500">
                    {{ formatPrice(Number(item.price)) }} / unité
                  </p>
                </div>
              </div>

              <!-- Icône X pour supprimer -->
              <button
                @click="removeFromCart(item.productId)"
                class="flex-shrink-0 p-2 text-gray-400 hover:text-red-500 transition absolute top-4 right-4 sm:relative sm:top-0 sm:right-0"
                title="Retirer du panier"
              >
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Colonne droite : Récapitulatif -->
        <div class="lg:col-span-1 order-1 lg:order-2">
          <div class="bg-black rounded-lg p-4 sm:p-6 sticky top-20 lg:top-24">
            <h2 class="text-lg sm:text-xl font-bold text-white mb-4 sm:mb-6">Récapitulatif</h2>
            
            <div class="space-y-4 mb-6">
              <!-- Séparateur -->
              <div class="border-t border-gray-700 pt-4">
                <div class="flex justify-between items-center">
                  <span class="text-white font-bold text-lg">Total</span>
                  <span class="text-white font-bold text-lg">{{ formatPrice(totalTTC) }}</span>
                </div>
              </div>
            </div>

            <!-- Bouton Passer la commande -->
            <button
              @click="handleCheckout"
              class="w-full px-6 py-3 rounded-lg font-semibold text-black text-center transition-all duration-300 shadow-md hover:shadow-lg mb-3"
              style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
            >
              Passer la commande
            </button>

            <!-- Bouton Partager le panier -->
            <button
              v-if="cartItems.length > 0"
              @click="handleShareCart"
              class="w-full px-6 py-2.5 rounded-lg font-medium text-[#DA9E19] text-center border-2 border-[#DA9E19] hover:bg-[#DA9E19]/20 hover:text-white transition mb-4"
            >
              Partager ce panier
            </button>

            <!-- Lien Continuer les achats -->
            <NuxtLink
              to="/boutique/catalogue"
              class="block w-full text-center text-gray-300 hover:text-white transition text-sm"
            >
              Continuer vos achats
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <Footer />

    <!-- Modal partage panier -->
    <div
      v-if="showShareModal"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
      @click.self="showShareModal = false"
    >
      <div class="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
        <h3 class="text-lg font-bold text-black mb-2">Partager ce panier</h3>
        <p class="text-sm text-gray-600 mb-4">
          Envoyez ce lien à quelqu'un pour qu'il puisse terminer la commande. Le lien expire dans 2 jours et ne peut être utilisé qu'une seule fois.
        </p>
        <div class="flex gap-2 mb-4">
          <input
            :value="shareUrl"
            readonly
            class="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
          />
          <button
            @click="copyShareLink"
            class="px-4 py-2 rounded-lg font-medium text-white bg-black hover:bg-gray-800 transition"
          >
            {{ copiedLink ? 'Copié !' : 'Copier' }}
          </button>
        </div>
        <button
          @click="showShareModal = false"
          class="w-full py-2 text-gray-600 hover:text-black"
        >
          Fermer
        </button>
      </div>
    </div>

    <!-- Modal de connexion -->
    <LoginModal 
      :is-open="showLoginModal" 
      @close="showLoginModal = false" 
      @login-success="handleLoginSuccess"
      @open-register="handleOpenRegister"
    />
    <RegisterModal 
      :is-open="showRegisterModal" 
      @close="showRegisterModal = false" 
      @register-success="handleRegisterSuccess"
      @open-login="handleOpenLogin"
    />
  </div>
</template>

<script setup lang="ts">
// @ts-ignore - definePageMeta is auto-imported by Nuxt
definePageMeta({
  layout: 'default'
})

// Utiliser le composable useCart
const { cartItems, removeFromCart, updateQuantity, cartTotalHT, cartTotalTTC } = useCart()
const { apiBase } = useApi()

// Partage du panier
const showShareModal = ref(false)
const shareUrl = ref('')
const copiedLink = ref(false)

// État d'authentification
const showLoginModal = ref(false)
const showRegisterModal = ref(false)
// Utiliser le store d'authentification client
const customerAuthStore = useCustomerAuthStore()
const isCustomerAuthenticated = computed(() => customerAuthStore.isAuthenticated)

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

// Utiliser les computed du store pour les totaux
const totalTTC = cartTotalHT

// Augmenter la quantité
const increaseQuantity = (productId: number) => {
  const item = cartItems.value.find(item => item.productId === productId)
  if (item) {
    updateQuantity(productId, item.quantity + 1)
  }
}

// Diminuer la quantité
const decreaseQuantity = (productId: number) => {
  const item = cartItems.value.find(item => item.productId === productId)
  if (item && item.quantity > 1) {
    updateQuantity(productId, item.quantity - 1)
  } else if (item && item.quantity === 1) {
    removeFromCart(productId)
  }
}

// Gérer les erreurs d'image
const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.src = '/images/placeholder.png'
}

// Vérifier l'authentification du client via le store
const checkCustomerAuth = async () => {
  await customerAuthStore.checkAuth()
}

// Gérer le clic sur "Passer la commande"
const handleCheckout = () => {
  if (customerAuthStore.isAuthenticated) {
    // Si connecté, rediriger vers la page de paiement
    navigateTo('/boutique/paiement')
  } else {
    // Sinon, afficher le modal de connexion
    showLoginModal.value = true
  }
}

// Gérer le succès de la connexion
const handleLoginSuccess = async () => {
  // Le store est déjà mis à jour par LoginModal
  // Rediriger vers la page de paiement après connexion
  navigateTo('/boutique/paiement')
}

// Gérer l'ouverture du modal d'inscription
const handleOpenRegister = () => {
  showRegisterModal.value = true
}

// Gérer l'ouverture du modal de connexion
const handleOpenLogin = () => {
  showLoginModal.value = true
}

// Gérer le succès de l'inscription
const handleRegisterSuccess = async () => {
  // Le store est déjà mis à jour par RegisterModal
  // Rediriger vers la page de paiement après inscription
  navigateTo('/boutique/paiement')
}

// Partager le panier
const handleShareCart = async () => {
  if (cartItems.value.length === 0) {
    alert('Votre panier est vide')
    return
  }

  try {
    const items = cartItems.value.map((item: any) => ({
      productId: item.productId,
      quantity: item.quantity,
      price: item.price,
      promoPrice: item.promoPrice,
      originalPrice: item.originalPrice,
      selectedCustomizations: item.selectedCustomizations,
      name: item.name,
      image: item.image,
    }))

    const response = await fetch(`${apiBase}/api/carts/share`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items }),
    })

    const data = await response.json()

    if (!response.ok) {
      alert(data.message || 'Erreur lors du partage du panier')
      return
    }

    const origin = typeof window !== 'undefined' ? window.location.origin : ''
    shareUrl.value = `${origin}/boutique/partage-panier/${data.shareToken}`
    copiedLink.value = false
    showShareModal.value = true
  } catch (e) {
    console.error('Erreur partage panier:', e)
    alert('Erreur lors du partage du panier')
  }
}

const copyShareLink = async () => {
  try {
    await navigator.clipboard.writeText(shareUrl.value)
    copiedLink.value = true
    setTimeout(() => { copiedLink.value = false }, 2000)
  } catch {
    alert('Impossible de copier le lien')
  }
}

// Charger le panier au montage
onMounted(() => {
  const { loadCart } = useCart()
  loadCart()
  // L'authentification est vérifiée par le plugin customer-auth.client.ts
})
</script>

