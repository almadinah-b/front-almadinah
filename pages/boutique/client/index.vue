<template>
  <div class="min-h-screen bg-white">
    <Header :favorites-count="0" />
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Section Photo de profil -->
      <div class="bg-white rounded-lg p-6 mb-6">
        
        <div class="flex flex-col items-center">
          <!-- Conteneur relatif pour la photo et l'icône -->
          <div class="relative mb-4">
            <!-- Cercle noir ou photo de profil -->
            <div
              v-if="!hasValidProfilePicture"
              class="w-32 h-32 rounded-full bg-black flex items-center justify-center"
            >
            </div>
            <img
              v-else
              :src="getProfilePictureUrl()"
              alt="Photo de profil"
              class="w-32 h-32 rounded-full object-cover"
              @error="handleImageError"
              @load="handleImageLoad"
            />
            
            <!-- Icône appareil photo en bas à droite -->
            <label
              for="profile-picture-input"
              class="absolute bottom-0 right-0 w-10 h-10 bg-black rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-800 transition shadow-lg"
            >
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </label>
            <input
              id="profile-picture-input"
              type="file"
              accept="image/*"
              class="hidden"
              @change="handleFileSelect"
            />
          </div>
          
          <!-- Nom du client -->
          <p v-if="customerProfile" class="text-lg font-semibold text-black">
            {{ customerProfile.firstName }} {{ customerProfile.lastName }}
          </p>
        </div>
        
        <!-- Messages d'état -->
        <div class="text-center mt-4">
          <p v-if="uploading" class="text-sm text-gray-600">Upload en cours...</p>
          <p v-if="uploadError" class="text-sm text-red-600">{{ uploadError }}</p>
        </div>
      </div>

      <!-- Section Informations personnelles -->
      <div class="bg-white rounded-lg p-6">
        <!-- Bloc d'affichage des informations -->
        <div v-if="!isEditingProfile" class="bg-[#F6F6F6] rounded-lg p-6 flex items-center justify-between">
          <div class="flex-1 space-y-2">
            <p class="text-black">
             {{ customerProfile?.firstName || 'Non renseigné' }} {{ customerProfile?.lastName || 'Non renseigné' }}
            </p>
            <p class="text-black">
              {{ customerProfile?.email || 'Non renseigné' }}
            </p>
            <p class="text-[#6C6C6C]">
              {{ customerProfile?.phone || 'Non renseigné' }}
            </p>
          </div>
          <button
            @click="startEditingProfile"
            class="ml-4 p-2 text-gray-700 hover:text-[#DA9E19] transition"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
        </div>

        <!-- Formulaire de modification -->
        <form v-else @submit.prevent="updateProfile" class="space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Prénom -->
            <div>
              <label for="firstName" class="block text-sm font-medium text-gray-700 mb-2">
                Prénom
              </label>
              <input
                id="firstName"
                v-model="formData.firstName"
                type="text"
                required
                class="w-full px-0 py-2 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] outline-none transition"
              />
            </div>

            <!-- Nom -->
            <div>
              <label for="lastName" class="block text-sm font-medium text-gray-700 mb-2">
                Nom
              </label>
              <input
                id="lastName"
                v-model="formData.lastName"
                type="text"
                required
                class="w-full px-0 py-2 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] outline-none transition"
              />
            </div>
          </div>

          <!-- Email -->
          <div>
            <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              id="email"
              v-model="formData.email"
              type="email"
              class="w-full px-0 py-2 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] outline-none transition"
              placeholder="email@example.com"
            />
          </div>

          <!-- Téléphone -->
          <div>
            <label for="phone" class="block text-sm font-medium text-gray-700 mb-2">
              Téléphone
            </label>
            <input
              id="phone"
              v-model="formData.phone"
              type="tel"
              class="w-full px-0 py-2 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] outline-none transition"
              placeholder="+221 77 123 45 67"
            />
          </div>

          <!-- Message d'erreur -->
          <div v-if="updateError" class="bg-red-50 text-red-700 px-4 py-3 rounded-lg text-sm">
            {{ updateError }}
          </div>

          <!-- Message de succès -->
          <div v-if="updateSuccess" class="bg-green-50 text-green-700 px-4 py-3 rounded-lg text-sm">
            Profil mis à jour avec succès !
          </div>

          <!-- Boutons -->
          <div class="flex justify-end gap-3">
            <button
              type="button"
              @click="cancelEditingProfile"
              class="px-6 py-2 bg-[#F6F6F6] text-black rounded-lg font-semibold hover:bg-gray-300 transition"
            >
              Annuler
            </button>
            <button
              type="submit"
              :disabled="updating"
              class="px-6 py-2 bg-black text-white rounded-lg font-semibold hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span v-if="!updating">Enregistrer</span>
              <span v-else class="flex items-center gap-2">
                <svg class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Enregistrement...
              </span>
            </button>
          </div>
        </form>
      </div>

      <!-- Section Adresses de livraison -->
      <div class="bg-white rounded-lg p-6 mt-6">
        <h2 class="text-xl font-semibold text-black mb-4">Mes adresses de livraison</h2>
        
        <div v-if="loadingAddresses" class="text-center py-8">
          <p class="text-gray-600">Chargement des adresses...</p>
        </div>
        
        <div v-else-if="shippingAddresses.length === 0" class="text-center py-8">
          <p class="text-gray-600">Vous n'avez pas encore d'adresse de livraison enregistrée.</p>
        </div>
        
        <div v-else class="overflow-x-auto" style="scrollbar-width: none; -ms-overflow-style: none;">
          <div class="flex gap-4 pb-4" style="scrollbar-width: none; -ms-overflow-style: none;">
            <div
              v-for="address in shippingAddresses"
              :key="address.id"
              class="flex-shrink-0 w-[500px] bg-[#F6F6F6] rounded-lg p-6"
            >
              <div class="flex items-start justify-between gap-4">
                <!-- Informations à gauche -->
                <div class="flex-1 flex flex-col space-y-3">
                  <!-- Label dans un rectangle noir -->
                  <div class="flex items-center gap-2">
                    <span class="text-sm text-gray-600">Adresse</span>
                    <span
                      v-if="address.label"
                      class="bg-black text-white px-3 py-1 rounded text-sm font-medium"
                    >
                      {{ address.label }}
                    </span>
                  <span
                    v-if="address.isDefault"
                    class="bg-[#DA9E19] text-black px-4 py-1.5 rounded text-sm font-medium"
                  >
                    Par défaut
                  </span>
                  </div>
                  
                  <!-- Nom et prénom -->
                  <div class="text-lg font-semibold text-black">
                    {{ address.firstName }} {{ address.lastName }}
                  </div>
                  
                  <!-- Téléphone -->
                  <div v-if="address.phone" class="text-base text-gray-700">
                    {{ address.phone }}
                  </div>
                  
                  <!-- Adresse complète -->
                  <div class="text-sm text-gray-600">
                    {{ address.address }}, {{ address.city }}, {{ address.postalCode }}, {{ address.country }}
                  </div>
                  
                  <!-- Zone de livraison -->
                  <div v-if="address.deliveryZone" class="text-sm font-semibold text-[#DA9E19] mt-2">
                    Zone: {{ address.deliveryZone.name }} (+{{ typeof address.deliveryZone.price === 'number' ? address.deliveryZone.price.toFixed(0) : Number(address.deliveryZone.price).toFixed(0) }} FCFA)
                  </div>
                </div>
                
                <!-- Actions à droite -->
                <div class="flex items-center gap-2 flex-shrink-0">
                  <button
                    @click="editShippingAddress(address)"
                    class="p-2 text-gray-600 hover:text-[#DA9E19] transition"
                    title="Modifier l'adresse"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  
                  <button
                    @click="deleteShippingAddress(address.id)"
                    class="p-2 text-gray-600 hover:text-red-500 transition"
                    title="Supprimer l'adresse"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Section Tabbar : Mes favoris et Mes commandes -->
      <div class="bg-white rounded-lg p-6 mt-6">
        <!-- Tabbar -->
        <div class="border-b border-gray-200 mb-6">
          <div class="flex space-x-4">
            <button
              @click="activeTab = 'favorites'"
              class="px-4 py-2 text-sm font-semibold transition"
              :class="activeTab === 'favorites' 
                ? 'text-[#DA9E19] border-b-2 border-[#DA9E19]' 
                : 'text-gray-500 hover:text-gray-700'"
            >
              Mes favoris
            </button>
            <button
              @click="activeTab = 'orders'"
              class="px-4 py-2 text-sm font-semibold transition"
              :class="activeTab === 'orders' 
                ? 'text-[#DA9E19] border-b-2 border-[#DA9E19]' 
                : 'text-gray-500 hover:text-gray-700'"
            >
              Mes commandes
            </button>
          </div>
        </div>

        <!-- Tab 1: Mes favoris -->
        <div v-if="activeTab === 'favorites'">
          <div v-if="loadingFavorites" class="text-center py-8">
            <p class="text-gray-600">Chargement des favoris...</p>
          </div>
          
          <div v-else-if="favoriteProducts.length === 0" class="text-center py-8">
            <p class="text-gray-600">Vous n'avez pas encore de produits favoris.</p>
          </div>
          
          <div v-else>
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-6">
              <div
                v-for="product in paginatedFavorites"
                :key="product.id"
                class="bg-[#F6F6F6] rounded-lg p-4 hover:shadow-lg transition"
              >
              <!-- Icône favoris -->
              <div class="flex justify-end mb-2">
                <button
                  @click="toggleFavorite(product.id)"
                  class="p-1 text-red-500 hover:text-red-600 transition"
                  title="Retirer des favoris"
                >
                  <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </button>
              </div>
              
              <!-- Image du produit -->
              <NuxtLink :to="`/boutique/produit/${product.id}`" class="block mb-4">
                <img
                  :src="getProductImage(product)"
                  :alt="product.name"
                  class="w-full h-48 object-cover rounded-lg"
                  @error="handleImageError"
                />
              </NuxtLink>
              
              <!-- Nom du produit -->
              <NuxtLink :to="`/boutique/produit/${product.id}`">
                <h3 class="text-center font-normal text-black mb-4 line-clamp-2">
                  {{ product.name }}
                </h3>
              </NuxtLink>
              
              <!-- Prix -->
              <div class="text-center mb-4">
                <span v-if="getPromoPrice(product)" class="text-sm text-gray-500 line-through mr-2">
                  {{ formatPrice(product.price) }}
                </span>
                <span class="text-lg font-semibold text-black">
                  {{ formatPrice(getPromoPrice(product) || product.price) }}
                </span>
              </div>
              
              <!-- Bouton Ajouter au panier -->
              <button
                @click="handleAddToCart(product)"
                class="w-full px-4 py-2 rounded-lg font-semibold text-xs text-black transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Ajouter au panier
              </button>
            </div>
            </div>
            
            <!-- Pagination favoris -->
            <div v-if="totalFavoritesPages > 1" class="flex justify-center items-center gap-2 mt-6">
              <button
                @click="currentFavoritesPage = Math.max(1, currentFavoritesPage - 1)"
                :disabled="currentFavoritesPage === 1"
                class="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Précédent
              </button>
              <span class="px-4 py-2 text-sm text-gray-700">
                Page {{ currentFavoritesPage }} sur {{ totalFavoritesPages }}
              </span>
              <button
                @click="currentFavoritesPage = Math.min(totalFavoritesPages, currentFavoritesPage + 1)"
                :disabled="currentFavoritesPage === totalFavoritesPages"
                class="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Suivant
              </button>
            </div>
          </div>
        </div>

        <!-- Tab 2: Mes commandes -->
        <div v-else-if="activeTab === 'orders'">
          <div v-if="loadingOrders" class="text-center py-8">
            <p class="text-gray-600">Chargement des commandes...</p>
          </div>
          
          <div v-else-if="customerOrders.length === 0" class="text-center py-8">
            <p class="text-gray-600">Vous n'avez pas encore de commandes.</p>
          </div>
          
          <div v-else>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <NuxtLink
                v-for="order in paginatedOrders"
                :key="order.id"
                :to="`/boutique/client/commandes/${order.id}`"
                class="bg-[#F6F6F6] rounded-lg p-6 hover:shadow-lg transition cursor-pointer block"
              >
              <!-- En-tête de la commande -->
              <div class="flex justify-between items-start mb-4">
                <div>
                  <h3 class="text-lg font-semibold text-black">Commande #{{ order.id }}</h3>
                  <p class="text-sm text-gray-600">{{ formatDate(order.createdAt) }}</p>
                </div>
                <span
                  class="px-3 py-1 rounded-full text-xs font-semibold"
                  :class="getStatusClass(order.status)"
                >
                  {{ getStatusLabel(order.status) }}
                </span>
              </div>

              <!-- Produits de la commande -->
              <div class="space-y-3 mb-4">
                <div
                  v-for="item in order.items"
                  :key="item.id"
                  class="flex items-center gap-3"
                >
                  <img
                    :src="getOrderItemImage(item)"
                    :alt="item.product.name"
                    class="w-16 h-16 object-cover rounded-lg"
                    @error="handleImageError"
                  />
                  <div class="flex-1">
                    <p class="text-sm font-medium text-black">{{ item.product.name }}</p>
                    <p class="text-xs text-gray-600">Quantité: {{ item.quantity }}</p>
                    <p class="text-sm font-semibold text-black">{{ formatPrice(Number(item.price)) }} CFA</p>
                  </div>
                </div>
              </div>

              <!-- Total et informations -->
              <div class="border-t border-gray-300 pt-4">
                <div class="flex justify-between items-center mb-2">
                  <span class="text-sm text-gray-600">Total</span>
                  <span class="text-lg font-semibold text-black">{{ formatPrice(Number(order.total)) }} CFA</span>
                </div>
                <div v-if="order.shippingAddress" class="text-xs text-gray-500">
                  <p>{{ order.shippingAddress.address }}, {{ order.shippingAddress.city }}</p>
                </div>
              </div>
            </NuxtLink>
            </div>
            
            <!-- Pagination commandes -->
            <div v-if="totalOrdersPages > 1" class="flex justify-center items-center gap-2 mt-6">
              <button
                @click="currentOrdersPage = Math.max(1, currentOrdersPage - 1)"
                :disabled="currentOrdersPage === 1"
                class="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Précédent
              </button>
              <span class="px-4 py-2 text-sm text-gray-700">
                Page {{ currentOrdersPage }} sur {{ totalOrdersPages }}
              </span>
              <button
                @click="currentOrdersPage = Math.min(totalOrdersPages, currentOrdersPage + 1)"
                :disabled="currentOrdersPage === totalOrdersPages"
                class="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Suivant
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <Footer />
  </div>
</template>

<style scoped>
/* Masquer la scrollbar pour WebKit (Chrome, Safari, Edge) */
.overflow-x-auto::-webkit-scrollbar {
  display: none;
}
</style>

<script setup lang="ts">
// Les imports de Vue sont auto-importés par Nuxt, pas besoin de les importer explicitement

// @ts-ignore - definePageMeta is auto-imported by Nuxt
definePageMeta({
  layout: 'default',
  ssr: false
})

const customerProfile = ref<any>(null)
const profilePicturePreview = ref<string | null>(null)
const selectedFile = ref<File | null>(null)
const uploading = ref(false)
const uploadError = ref('')
const updating = ref(false)
const updateError = ref('')
const updateSuccess = ref(false)
const imageLoadError = ref(false)
const isEditingProfile = ref(false)
const shippingAddresses = ref<any[]>([])
const loadingAddresses = ref(false)
const favoriteProducts = ref<any[]>([])
const loadingFavorites = ref(false)
const activeTab = ref<'favorites' | 'orders'>('favorites')
const customerOrders = ref<any[]>([])
const loadingOrders = ref(false)

// Pagination
const itemsPerPage = 6
const currentFavoritesPage = ref(1)
const currentOrdersPage = ref(1)

// Computed pour les favoris paginés
const paginatedFavorites = computed(() => {
  const start = (currentFavoritesPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return favoriteProducts.value.slice(start, end)
})

const totalFavoritesPages = computed(() => {
  return Math.ceil(favoriteProducts.value.length / itemsPerPage)
})

// Computed pour les commandes paginées
const paginatedOrders = computed(() => {
  const start = (currentOrdersPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return customerOrders.value.slice(start, end)
})

const totalOrdersPages = computed(() => {
  return Math.ceil(customerOrders.value.length / itemsPerPage)
})

// Computed pour vérifier si on a une photo valide
const hasValidProfilePicture = computed(() => {
  const profilePic = profilePicturePreview.value || customerProfile.value?.profilePicture
  return profilePic && profilePic.trim() !== '' && !imageLoadError.value
})

const formData = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
})

// @ts-ignore
const { apiBase } = useApi()

const loadCustomerProfile = async () => {
  const tokenCookie = useCookie('customer-token')
  if (!tokenCookie.value) {
    navigateTo('/boutique')
    return
  }

  try {
    const response = await fetch(`${apiBase}/api/auth/customer/me`, {
      headers: {
        'Authorization': `Bearer ${tokenCookie.value}`,
      },
    })

    if (response.ok) {
      customerProfile.value = await response.json()
      formData.firstName = customerProfile.value.firstName || ''
      formData.lastName = customerProfile.value.lastName || ''
      formData.email = customerProfile.value.email || ''
      formData.phone = customerProfile.value.phone || ''
      // Réinitialiser l'erreur d'image quand on charge un nouveau profil
      imageLoadError.value = false
      // Debug: afficher la photo de profil chargée
      if (customerProfile.value?.profilePicture) {
        console.log('Photo de profil chargée:', customerProfile.value.profilePicture)
      }
    } else {
      navigateTo('/boutique')
    }
  } catch (error) {
    console.error('Erreur lors du chargement du profil:', error)
    navigateTo('/boutique')
  }
}

const handleFileSelect = (event: Event) => {
  const input = event.target as HTMLInputElement
  if (input.files && input.files.length > 0 && input.files[0]) {
    const file = input.files[0]
    selectedFile.value = file
    
    // Créer un aperçu
    const reader = new FileReader()
    reader.onload = (e) => {
      if (e.target?.result) {
        profilePicturePreview.value = e.target.result as string
      }
    }
    reader.readAsDataURL(file)
    
    // Uploader immédiatement
    uploadProfilePicture()
  }
}

const uploadProfilePicture = async () => {
  if (!selectedFile.value) return

  uploading.value = true
  uploadError.value = ''

  const tokenCookie = useCookie('customer-token')
  if (!tokenCookie.value) {
    uploadError.value = 'Vous devez être connecté'
    uploading.value = false
    return
  }

  try {
    const formData = new FormData()
    formData.append('files', selectedFile.value)

    const response = await fetch(`${apiBase}/api/uploads/profile-picture`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${tokenCookie.value}`,
      },
      body: formData,
    })

    if (response.ok) {
      const data = await response.json()
      if (data.url) {
        // Mettre à jour le profil avec la nouvelle URL
        await updateProfilePicture(data.url)
      }
    } else {
      const errorData = await response.json().catch(() => ({ message: 'Erreur lors de l\'upload' }))
      uploadError.value = errorData.message || 'Erreur lors de l\'upload de la photo'
    }
  } catch (error) {
    console.error('Erreur lors de l\'upload:', error)
    uploadError.value = 'Une erreur est survenue lors de l\'upload'
  } finally {
    uploading.value = false
  }
}

const updateProfilePicture = async (pictureUrl: string) => {
  const tokenCookie = useCookie('customer-token')
  if (!tokenCookie.value) return

  try {
    const response = await fetch(`${apiBase}/api/auth/customer/profile`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${tokenCookie.value}`,
      },
      body: JSON.stringify({
        profilePicture: pictureUrl,
      }),
    })

    if (response.ok) {
      customerProfile.value = await response.json()
      profilePicturePreview.value = null
      selectedFile.value = null
      imageLoadError.value = false // Réinitialiser l'erreur après upload réussi
      updateSuccess.value = true
      setTimeout(() => {
        updateSuccess.value = false
      }, 3000)
    }
  } catch (error) {
    console.error('Erreur lors de la mise à jour de la photo:', error)
  }
}

const startEditingProfile = () => {
  isEditingProfile.value = true
  updateError.value = ''
  updateSuccess.value = false
}

const cancelEditingProfile = () => {
  isEditingProfile.value = false
  // Restaurer les valeurs originales
  if (customerProfile.value) {
    formData.firstName = customerProfile.value.firstName || ''
    formData.lastName = customerProfile.value.lastName || ''
    formData.email = customerProfile.value.email || ''
    formData.phone = customerProfile.value.phone || ''
  }
  updateError.value = ''
  updateSuccess.value = false
}

const updateProfile = async () => {
  updating.value = true
  updateError.value = ''
  updateSuccess.value = false

  const tokenCookie = useCookie('customer-token')
  if (!tokenCookie.value) {
    updateError.value = 'Vous devez être connecté'
    updating.value = false
    return
  }

  try {
    const response = await fetch(`${apiBase}/api/auth/customer/profile`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${tokenCookie.value}`,
      },
      body: JSON.stringify({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email || undefined,
        phone: formData.phone || undefined,
      }),
    })

    if (response.ok) {
      const updatedProfile = await response.json()
      customerProfile.value = updatedProfile
      // Mettre à jour le cookie utilisateur pour persister les données
      const userCookie = useCookie('customer-user', {
        maxAge: 60 * 60 * 24 * 7, // 7 jours
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        httpOnly: false,
      })
      userCookie.value = JSON.stringify(updatedProfile)
      
      // Mettre à jour aussi le formData pour refléter les changements
      formData.firstName = updatedProfile.firstName || ''
      formData.lastName = updatedProfile.lastName || ''
      formData.email = updatedProfile.email || ''
      formData.phone = updatedProfile.phone || ''
      
      updateSuccess.value = true
      isEditingProfile.value = false // Fermer le formulaire après succès
      setTimeout(() => {
        updateSuccess.value = false
      }, 3000)
    } else {
      const errorData = await response.json().catch(() => ({ message: 'Erreur lors de la mise à jour' }))
      updateError.value = errorData.message || 'Erreur lors de la mise à jour du profil'
    }
  } catch (error) {
    console.error('Erreur lors de la mise à jour:', error)
    updateError.value = 'Une erreur est survenue lors de la mise à jour'
  } finally {
    updating.value = false
  }
}

const getProfilePictureUrl = () => {
  const url = profilePicturePreview.value || customerProfile.value?.profilePicture
  if (!url) return ''
  
  // Si l'URL est déjà complète (commence par http:// ou https://), on l'utilise telle quelle
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url
  }
  
  // Sinon, on suppose que c'est une URL relative et on la préfixe avec l'URL du backend
  // Les images sont servies depuis /images/profiles/...
  if (url.startsWith('/images/')) {
    // Si l'URL commence par /images/, on utilise l'URL complète du backend
    const backendUrl = apiBase.replace('/api', '') // Enlever /api si présent
    return `${backendUrl}${url}`
  }
  
  // Par défaut, on retourne l'URL telle quelle
  return url
}

const handleImageLoad = () => {
  // Image chargée avec succès
  imageLoadError.value = false
}

const handleImageError = (event: Event) => {
  // Si l'image ne charge pas, on marque l'erreur pour afficher le cercle noir
  const img = event.target as HTMLImageElement
  console.error('Erreur de chargement de l\'image:', img.src)
  imageLoadError.value = true
  img.style.display = 'none'
}

const loadShippingAddresses = async () => {
  const tokenCookie = useCookie('customer-token')
  if (!tokenCookie.value) {
    return
  }

  loadingAddresses.value = true
  try {
    const response = await fetch(`${apiBase}/api/shipping-addresses`, {
      headers: {
        'Authorization': `Bearer ${tokenCookie.value}`,
      },
    })

    if (response.ok) {
      shippingAddresses.value = await response.json()
    } else {
      console.error('Erreur lors du chargement des adresses')
    }
  } catch (error) {
    console.error('Erreur lors du chargement des adresses:', error)
  } finally {
    loadingAddresses.value = false
  }
}

const editShippingAddress = (address: any) => {
  // Rediriger vers la page de paiement pour éditer l'adresse
  navigateTo('/boutique/paiement')
}

const deleteShippingAddress = async (addressId: number) => {
  if (!confirm('Êtes-vous sûr de vouloir supprimer cette adresse ?')) {
    return
  }

  const tokenCookie = useCookie('customer-token')
  if (!tokenCookie.value) {
    return
  }

  try {
    const response = await fetch(`${apiBase}/api/shipping-addresses/${addressId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${tokenCookie.value}`,
      },
    })

    if (response.ok) {
      // Recharger la liste des adresses
      await loadShippingAddresses()
    } else {
      const errorData = await response.json().catch(() => ({ message: 'Erreur lors de la suppression' }))
      alert(errorData.message || 'Erreur lors de la suppression de l\'adresse')
    }
  } catch (error) {
    console.error('Erreur lors de la suppression:', error)
    alert('Une erreur est survenue lors de la suppression')
  }
}

const loadCustomerOrders = async () => {
  const tokenCookie = useCookie('customer-token')
  if (!tokenCookie.value) {
    return
  }

  loadingOrders.value = true
  try {
    const response = await fetch(`${apiBase}/api/orders/customer/my-orders`, {
      headers: {
        'Authorization': `Bearer ${tokenCookie.value}`,
      },
    })

    if (response.ok) {
      customerOrders.value = await response.json()
    } else {
      console.error('Erreur lors du chargement des commandes')
    }
  } catch (error) {
    console.error('Erreur lors du chargement des commandes:', error)
  } finally {
    loadingOrders.value = false
  }
}

const getStatusLabel = (status: string) => {
  const statusMap: { [key: string]: string } = {
    'PENDING': 'En attente',
    'CONFIRMED': 'Confirmée',
    'PROCESSING': 'En traitement',
    'SHIPPED': 'Expédiée',
    'DELIVERED': 'Livrée',
    'CANCELLED': 'Annulée',
  }
  return statusMap[status] || status
}

const getStatusClass = (status: string) => {
  const classMap: { [key: string]: string } = {
    'PENDING': 'bg-yellow-100 text-yellow-700',
    'CONFIRMED': 'bg-blue-100 text-blue-700',
    'PROCESSING': 'bg-purple-100 text-purple-700',
    'SHIPPED': 'bg-indigo-100 text-indigo-700',
    'DELIVERED': 'bg-emerald-100 text-emerald-700',
    'CANCELLED': 'bg-red-100 text-red-700',
  }
  return classMap[status] || 'bg-gray-100 text-gray-700'
}

const getOrderItemImage = (item: any) => {
  if (item.product?.images && item.product.images.length > 0) {
    const image = item.product.images[0]
    const imageUrl = typeof image === 'string' ? image : image.url
    return getProductImage({ images: [{ url: imageUrl }] })
  }
  return ''
}

const formatDate = (date: string | Date) => {
  const d = new Date(date)
  return d.toLocaleDateString('fr-FR', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const loadFavorites = async () => {
  const tokenCookie = useCookie('customer-token')
  if (!tokenCookie.value) {
    return
  }

  loadingFavorites.value = true
  try {
    const response = await fetch(`${apiBase}/api/favorites`, {
      headers: {
        'Authorization': `Bearer ${tokenCookie.value}`,
      },
    })

    if (response.ok) {
      const favorites = await response.json()
      // Extraire les produits des favoris
      favoriteProducts.value = favorites.map((favorite: any) => favorite.product).filter((p: any) => p !== null)
    } else {
      console.error('Erreur lors du chargement des favoris')
    }
  } catch (error) {
    console.error('Erreur lors du chargement des favoris:', error)
  } finally {
    loadingFavorites.value = false
  }
}

const toggleFavorite = async (productId: number) => {
  const tokenCookie = useCookie('customer-token')
  if (!tokenCookie.value) {
    return
  }

  try {
    const response = await fetch(`${apiBase}/api/favorites/${productId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${tokenCookie.value}`,
      },
    })

    if (response.ok) {
      // Retirer le produit de la liste
      favoriteProducts.value = favoriteProducts.value.filter((p: any) => p.id !== productId)
    }
  } catch (error) {
    console.error('Erreur lors de la suppression du favori:', error)
  }
}

const getProductImage = (product: any) => {
  if (product.images && product.images.length > 0) {
    const mainImage = product.images.find((img: any) => img.isMain) || product.images[0]
    if (mainImage.url) {
      return mainImage.url.startsWith('http') ? mainImage.url : `${apiBase}${mainImage.url}`
    }
    return mainImage
  }
  return '/images/placeholder.png'
}

const getPromoPrice = (product: any) => {
  if (product.promotions && product.promotions.length > 0) {
    const activePromo = product.promotions[0]?.promotion
    if (activePromo && activePromo.discountPercentage) {
      const price = typeof product.price === 'string' ? parseFloat(product.price) : product.price
      return price * (1 - activePromo.discountPercentage / 100)
    }
  }
  return null
}

const formatPrice = (price: number | string) => {
  const numPrice = typeof price === 'string' ? parseFloat(price) : price
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XOF',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(numPrice).replace('XOF', 'FCFA')
}

const handleAddToCart = (product: any) => {
  const { addToCart } = useCart()
  addToCart(product, 1)
  // Animation ou notification si nécessaire
}

// Watcher pour charger les commandes quand on change d'onglet
watch(activeTab, (newTab) => {
  if (newTab === 'orders' && customerOrders.value.length === 0) {
    loadCustomerOrders()
  }
  // Réinitialiser la pagination quand on change d'onglet
  if (newTab === 'favorites') {
    currentFavoritesPage.value = 1
  } else if (newTab === 'orders') {
    currentOrdersPage.value = 1
  }
})

// Réinitialiser la pagination quand les données changent
watch(favoriteProducts, () => {
  currentFavoritesPage.value = 1
})

watch(customerOrders, () => {
  currentOrdersPage.value = 1
})

onMounted(() => {
  loadCustomerProfile()
  loadShippingAddresses()
  loadFavorites()
})
</script>
