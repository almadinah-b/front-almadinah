<template>
  <div class="min-h-screen bg-white">
    <!-- Header -->
    <Header :favorites-count="favoritesCount" />

    <!-- Contenu principal -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Navigation breadcrumb -->
      <nav class="mb-8">
        <div class="flex items-center gap-2 text-sm">
          <NuxtLink to="/boutique" class="text-gray-500 hover:text-[#DA9E19] transition">
            Accueil
          </NuxtLink>
          <span class="text-gray-500">></span>
          <span class="text-black font-normal">Nos produits</span>
        </div>
      </nav>

      <!-- Contenu du catalogue -->
      <div class="flex flex-col lg:flex-row gap-6 lg:gap-8">
        <!-- Filtres à gauche -->
        <aside class="w-full lg:w-64 flex-shrink-0 order-2 lg:order-1">
          <div class="p-6 space-y-6">
            <!-- Filtre par prix -->
            <div>
              <h3 class="text-lg font-bold text-black mb-4">Prix</h3>
              <div class="flex gap-2">
                <input
                  v-model.number="priceMin"
                  type="number"
                  placeholder="De"
                  class="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-[#DA9E19] focus:outline-none text-sm"
                  min="0"
                />
                <input
                  v-model.number="priceMax"
                  type="number"
                  placeholder="A"
                  class="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-[#DA9E19] focus:outline-none text-sm"
                  min="0"
                />
              </div>
            </div>

            <!-- Catégories en accordéon -->
            <div>
              <h3 class="text-lg font-bold text-black mb-4">Catégories</h3>
              <div class="space-y-2">
                <div
                  v-for="category in categories"
                  :key="category.id"
                  class="border-b border-gray-300 last:border-b-0"
                >
                  <!-- En-tête de la catégorie (cliquable pour ouvrir/fermer) -->
                  <button
                    @click="toggleCategory(category.id)"
                    class="w-full flex items-center justify-between py-3 text-left text-sm font-normal text-black hover:text-[#DA9E19] transition"
                  >
                    <span>{{ category.name }}</span>
                    <svg
                      class="w-4 h-4 transition-transform"
                      :class="openCategories.includes(category.id) ? 'rotate-180' : ''"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  <!-- Sous-catégories (contenu de l'accordéon) -->
                  <div
                    v-if="openCategories.includes(category.id)"
                    class="pb-3 pl-4 space-y-2"
                  >
                    <label
                      v-for="subCategory in category.subCategories"
                      :key="subCategory.id"
                      class="flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        :value="subCategory.id"
                        v-model="selectedSubCategories"
                        class="w-4 h-4 text-[#DA9E19] border-gray-300 rounded focus:ring-[#DA9E19]"
                      />
                      <span class="text-sm text-gray-700 font-normal">{{ subCategory.name }}</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <!-- Liste des produits à droite -->
        <div class="flex-1 order-1 lg:order-2">
          <p class="text-sm text-gray-500 mb-8">Nombre de produits {{ products.length }}</p>
          
          <!-- Grille de produits -->
          <div v-if="loadingProducts" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div v-for="n in 6" :key="n" class="bg-[#F6F6F6] rounded-lg p-4 animate-pulse">
              <div class="h-48 bg-[#F6F6F6] rounded-lg mb-4"></div>
              <div class="h-4 bg-[#F6F6F6] rounded mb-2"></div>
              <div class="h-8 bg-[#F6F6F6] rounded"></div>
            </div>
          </div>
          <div v-else-if="products.length === 0" class="text-center py-20 text-gray-500">
            Aucun produit trouvé
          </div>
          <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            <div
              v-for="product in paginatedProducts"
              :key="product.id"
              class="bg-[#F6F6F6] rounded-lg p-4"
            >
              <!-- Icône favoris -->
              <div class="flex justify-end mb-2">
                <button
                  @click="toggleFavorite(product.id)"
                  class="p-2 transition-colors"
                  :class="isFavorite(product.id) ? 'text-red-500' : 'text-gray-600 hover:text-red-500'"
                >
                  <svg
                    class="w-5 h-5"
                    :fill="isFavorite(product.id) ? 'currentColor' : 'none'"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>

              <!-- Photo du produit -->
              <NuxtLink :to="`/boutique/produit/${product.id}`" class="block mb-4">
                <div>
                  <img
                    v-if="getProductImage(product)"
                    :src="getProductImage(product)"
                    :alt="product.name"
                    loading="lazy"
                    class="w-full h-48 object-cover rounded-lg cursor-pointer"
                    @error="handleImageError"
                  />
                  <div v-else class="w-full h-48 bg-gray-300 rounded-lg flex items-center justify-center">
                    <span class="text-gray-500 text-sm">Pas d'image</span>
                  </div>
                </div>
              </NuxtLink>

              <!-- Titre du produit (cliquable) -->
              <NuxtLink :to="`/boutique/produit/${product.id}`" class="block">
                <h3 class="text-center font-normal text-black mb-2 hover:text-[#DA9E19] transition cursor-pointer">
                  {{ product.name }}
                </h3>
              </NuxtLink>

              <!-- Prix (gère les promotions) -->
              <div class="text-center mb-4">
                <div v-if="product.promotions && product.promotions.length > 0 && getPromoPrice(product) !== product.price">
                  <span class="text-sm text-gray-500 line-through mr-2">
                    {{ formatPrice(product.price) }}
                  </span>
                  <span class="text-lg font-bold text-[#DA9E19]">
                    {{ formatPrice(getPromoPrice(product)) }}
                  </span>
                </div>
                <div v-else>
                  <span class="text-lg font-semibold text-black">
                    {{ formatPrice(product.price) }}
                  </span>
                </div>
              </div>

              <!-- Bouton Ajouter au panier -->
              <button
                v-if="(product.stock || 0) > 0"
                @click.stop="handleAddToCart(product)"
                :data-product-id="product.id"
                class="w-full px-4 py-2 rounded-lg font-normal text-sm text-black transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 relative overflow-hidden"
                style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
              >
                <span :class="addingToCart === product.id ? 'opacity-0' : 'opacity-100'" class="flex items-center gap-2">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <span>Ajouter au panier</span>
                </span>
                <span v-if="addingToCart === product.id" class="absolute inset-0 flex items-center justify-center">
                  <svg class="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                </span>
              </button>
              <button
                v-else
                disabled
                class="w-full px-4 py-2 rounded-lg font-normal text-sm text-white transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-not-allowed"
                style="background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);"
                title="Rupture de stock"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span>Rupture de stock</span>
              </button>
            </div>
          </div>

          <!-- Pagination -->
          <div v-if="products.length > 0 && totalPages > 1" class="flex justify-center items-center gap-2 mt-8">
            <!-- Bouton Précédent (flèche gauche) -->
            <button
              @click="goToPage(currentPage - 1)"
              :disabled="currentPage === 1"
              class="p-2 rounded-lg border-2 border-gray-300 text-gray-700 hover:border-[#DA9E19] hover:text-[#DA9E19] transition disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:border-gray-300 disabled:hover:text-gray-700"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <!-- Numéros de page -->
            <div class="flex gap-1">
              <button
                v-for="page in visiblePages"
                :key="page"
                @click="goToPage(page)"
                :class="[
                  'px-3 py-2 rounded-lg border-2 transition',
                  currentPage === page
                    ? 'border-black bg-black text-white'
                    : 'border-gray-300 text-gray-700 hover:border-[#DA9E19] hover:text-[#DA9E19]'
                ]"
              >
                {{ page }}
              </button>
            </div>

            <!-- Bouton Suivant (flèche droite) -->
            <button
              @click="goToPage(currentPage + 1)"
              :disabled="currentPage === totalPages"
              class="p-2 rounded-lg border-2 border-gray-300 text-gray-700 hover:border-[#DA9E19] hover:text-[#DA9E19] transition disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:border-gray-300 disabled:hover:text-gray-700"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <Footer />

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

const route = useRoute()

const favoritesCount = ref(0)
const priceMin = ref<number | null>(null)
const addingToCart = ref<number | null>(null)

// Utiliser le composable useCart
const { addToCart, cartCount } = useCart()
const priceMax = ref<number | null>(null)
const categories = ref<any[]>([])
const openCategories = ref<number[]>([])
const selectedSubCategories = ref<number[]>([])
const products = ref<any[]>([])
const loadingProducts = ref(false)
const currentPage = ref(1)
const productsPerPage = 6
const showLoginModal = ref(false)
const showRegisterModal = ref(false)
const favoriteProductIds = ref<Set<number>>(new Set())
const isCustomerAuthenticated = ref(false)

// @ts-ignore - useApi is auto-imported by Nuxt
const { apiBase } = useApi()

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.style.display = 'none'
}

const getProductImage = (product: any) => {
  if (product.images && product.images.length > 0) {
    return product.images[0].url || product.images[0]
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

// Calculer le prix avec promotion (même logique que sur la page d'accueil)
const getPromoPrice = (product: any) => {
  if (!product.promotions || product.promotions.length === 0) {
    return product.price
  }

  const activePromo = product.promotions.find((p: any) => {
    const now = new Date()
    const startDate = new Date(p.promotion.startDate)
    const endDate = new Date(p.promotion.endDate)
    return now >= startDate && now <= endDate && p.promotion.isActive
  })

  if (!activePromo) {
    return product.price
  }

  const promo = activePromo.promotion
  const originalPrice = typeof product.price === 'string' ? parseFloat(product.price) : product.price

  if (promo.type === 'PERCENTAGE') {
    return originalPrice * (1 - promo.value / 100)
  } else if (promo.type === 'FIXED') {
    return Math.max(0, originalPrice - promo.value)
  }

  return originalPrice
}

// Calculs de pagination
const totalPages = computed(() => {
  return Math.ceil(products.value.length / productsPerPage)
})

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * productsPerPage
  const end = start + productsPerPage
  return products.value.slice(start, end)
})

const visiblePages = computed(() => {
  const pages: number[] = []
  const maxVisible = 5
  let start = Math.max(1, currentPage.value - Math.floor(maxVisible / 2))
  let end = Math.min(totalPages.value, start + maxVisible - 1)
  
  if (end - start < maxVisible - 1) {
    start = Math.max(1, end - maxVisible + 1)
  }
  
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  
  return pages
})

const goToPage = (page: number) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

// Vérifier l'authentification du client
const checkCustomerAuth = async () => {
  const tokenCookie = useCookie('customer-token')
  if (!tokenCookie.value) {
    isCustomerAuthenticated.value = false
    return
  }

  try {
    // @ts-ignore - useApi is auto-imported by Nuxt
    const { apiBase } = useApi()
    const response = await fetch(`${apiBase}/api/auth/customer/me`, {
      headers: {
        'Authorization': `Bearer ${tokenCookie.value}`,
      },
    })

    if (response.ok) {
      isCustomerAuthenticated.value = true
      await loadFavorites()
    } else {
      isCustomerAuthenticated.value = false
      // Nettoyer les cookies invalides
      tokenCookie.value = null
      useCookie('customer-user').value = null
    }
  } catch (error) {
    console.error('Erreur lors de la vérification de l\'authentification:', error)
    isCustomerAuthenticated.value = false
  }
}

// Charger les favoris
const loadFavorites = async () => {
  if (!isCustomerAuthenticated.value) return

  try {
    const tokenCookie = useCookie('customer-token')
    if (!tokenCookie.value) return

    // @ts-ignore - useApi is auto-imported by Nuxt
    const { apiBase } = useApi()
    const response = await fetch(`${apiBase}/api/favorites`, {
      headers: {
        'Authorization': `Bearer ${tokenCookie.value}`,
      },
    })

    if (response.ok) {
      const favorites = await response.json()
      favoriteProductIds.value = new Set(favorites.map((f: any) => f.productId))
    }
  } catch (error) {
    console.error('Erreur lors du chargement des favoris:', error)
  }
}

// Vérifier si un produit est en favoris
const isFavorite = (productId: number): boolean => {
  return favoriteProductIds.value.has(productId)
}

// Toggle favoris
const toggleFavorite = async (productId: number) => {
  // Si non connecté, afficher le modal de connexion
  if (!isCustomerAuthenticated.value) {
    showLoginModal.value = true
    return
  }

  try {
    const tokenCookie = useCookie('customer-token')
    if (!tokenCookie.value) {
      showLoginModal.value = true
      return
    }

    // @ts-ignore - useApi is auto-imported by Nuxt
    const { apiBase } = useApi()
    
    if (isFavorite(productId)) {
      // Retirer des favoris
      const response = await fetch(`${apiBase}/api/favorites/${productId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${tokenCookie.value}`,
        },
      })

      if (response.ok) {
        favoriteProductIds.value.delete(productId)
      }
    } else {
      // Ajouter aux favoris
      const response = await fetch(`${apiBase}/api/favorites/${productId}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${tokenCookie.value}`,
        },
      })

      if (response.ok) {
        favoriteProductIds.value.add(productId)
      }
    }
  } catch (error) {
    console.error('Erreur lors de la modification des favoris:', error)
  }
}

// Gérer le succès de la connexion
const handleLoginSuccess = async () => {
  isCustomerAuthenticated.value = true
  await loadFavorites()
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
  isCustomerAuthenticated.value = true
  await loadFavorites()
}

// Ajouter au panier avec vérification des personnalisations + animation
const handleAddToCart = async (product: any) => {
  // Vérifier le stock
  if ((product.stock || 0) <= 0) {
    alert('Ce produit est en rupture de stock.')
    return
  }

  // Si le produit a des options de personnalisation, forcer le passage par la fiche produit
  if (product.customizationOptions && Object.keys(product.customizationOptions).length > 0) {
    alert('Veuillez choisir les options de personnalisation sur la fiche du produit avant de l\'ajouter au panier.')
    navigateTo(`/boutique/produit/${product.id}`)
    return
  }

  addingToCart.value = product.id
  
  // Animation d'ajout
  addToCart(product, 1)
  
  // Trouver le bouton et créer l'animation
  await nextTick()
  const button = document.querySelector(`[data-product-id="${product.id}"]`) as HTMLElement
  if (button) {
    button.classList.add('animate-bounce')
    setTimeout(() => {
      button.classList.remove('animate-bounce')
    }, 600)
  }
  
  // Réinitialiser l'état après l'animation
  setTimeout(() => {
    addingToCart.value = null
  }, 500)
}

// Toggle l'ouverture/fermeture d'une catégorie
const toggleCategory = (categoryId: number) => {
  const index = openCategories.value.indexOf(categoryId)
  if (index > -1) {
    openCategories.value.splice(index, 1)
  } else {
    openCategories.value.push(categoryId)
  }
}

// Charger les catégories avec leurs sous-catégories
const loadCategories = async () => {
  try {
    const response = await fetch(`${apiBase}/api/categories/public`)
    if (response.ok) {
      const data = await response.json()
      // Charger toutes les sous-catégories publiques
      const allSubCategoriesResponse = await fetch(`${apiBase}/api/sub-categories/public`)
      let allSubCategories: any[] = []
      
      if (allSubCategoriesResponse.ok) {
        allSubCategories = await allSubCategoriesResponse.json()
      }
      
      // Grouper les sous-catégories par catégorie
      categories.value = data.map((category: any) => ({
        ...category,
        subCategories: allSubCategories.filter((sub: any) => sub.categoryId === category.id)
      }))
      
      // Ouvrir le premier accordéon si aucune sous-catégorie n'est sélectionnée
      if (selectedSubCategories.value.length === 0 && categories.value.length > 0) {
        const firstCategory = categories.value[0]
        if (firstCategory && firstCategory.subCategories && firstCategory.subCategories.length > 0) {
          openCategories.value = [firstCategory.id]
        }
      }
    }
  } catch (error) {
    console.error('Erreur lors du chargement des catégories:', error)
  }
}

// Charger les produits (en tenant compte de la recherche globale)
const loadProducts = async () => {
  try {
    loadingProducts.value = true
    const search = (route.query.search as string || '').trim()
    
    // Si des sous-catégories sont sélectionnées, charger les produits pour chacune
    if (selectedSubCategories.value.length > 0) {
      const allProducts: any[] = []
      for (const subCategoryId of selectedSubCategories.value) {
        let url = `${apiBase}/api/products/public/catalogue?subCategory=${subCategoryId}`
        if (search) {
          url += `&search=${encodeURIComponent(search)}`
        }
        const response = await fetch(url)
        if (response.ok) {
          const data = await response.json()
          allProducts.push(...data)
        }
      }
      // Dédupliquer les produits (au cas où un produit serait dans plusieurs sous-catégories)
      const uniqueProducts = Array.from(new Map(allProducts.map(p => [p.id, p])).values())
      products.value = filterProductsByPrice(uniqueProducts)
    } else {
      // Charger tous les produits (avec recherche éventuelle)
      let url = `${apiBase}/api/products/public/catalogue`
      if (search) {
        url += `?search=${encodeURIComponent(search)}`
      }
      const response = await fetch(url)
      if (response.ok) {
        const data = await response.json()
        products.value = filterProductsByPrice(data)
      }
    }
  } catch (error) {
    console.error('Erreur lors du chargement des produits:', error)
  } finally {
    loadingProducts.value = false
  }
}

// Filtrer les produits par prix
const filterProductsByPrice = (data: any[]) => {
  let filteredData = data
  
  if (priceMin.value !== null && priceMin.value !== undefined) {
    filteredData = filteredData.filter((p: any) => {
      const price = typeof p.price === 'string' ? parseFloat(p.price) : p.price
      return price >= priceMin.value!
    })
  }
  
  if (priceMax.value !== null && priceMax.value !== undefined) {
    filteredData = filteredData.filter((p: any) => {
      const price = typeof p.price === 'string' ? parseFloat(p.price) : p.price
      return price <= priceMax.value!
    })
  }
  
  return filteredData
}

// Watcher pour recharger les produits quand les filtres changent
watch([selectedSubCategories, priceMin, priceMax], () => {
  currentPage.value = 1 // Réinitialiser à la première page
  loadProducts()
}, { deep: true })

// Recharger les produits quand le terme de recherche (depuis la barre en haut) change
watch(
  () => route.query.search,
  () => {
    currentPage.value = 1
    loadProducts()
  }
)

// Réinitialiser à la première page quand les produits changent
watch(products, () => {
  if (currentPage.value > totalPages.value) {
    currentPage.value = 1
  }
})

onMounted(async () => {
  await checkCustomerAuth()
  loadCategories()
  loadProducts()
})
</script>
