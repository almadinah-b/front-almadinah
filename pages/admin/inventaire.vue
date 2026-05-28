<template>
  <div class="p-8 space-y-8">
    <!-- Header -->
    <div>
      <div class="bg-black rounded-2xl shadow-xl p-6 mb-2 flex items-center justify-between">
        <div>
          <h1 class="text-lg font-bold text-white mb-1">Inventaire</h1>
          <p class="text-white text-opacity-80 text-xs">
            Gérez les stocks de vos produits et suivez les mouvements d'inventaire
          </p>
        </div>
        <div class="flex items-center space-x-3">
          <button
            class="px-4 py-2 rounded-xl text-xs font-semibold text-black shadow-md hover:shadow-lg transition"
            style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
            @click="showAdjustmentModal = true"
          >
            <span class="flex items-center">
              <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Ajustement rapide
            </span>
          </button>
          <button
            class="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gray-700 hover:bg-gray-600 shadow-md hover:shadow-lg transition"
            @click="exportInventory"
          >
            <span class="flex items-center">
              <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Exporter
            </span>
          </button>
        </div>
      </div>
      <p class="text-gray-500 text-xs">
        Suivi et gestion complète de l'inventaire des produits
      </p>
    </div>

    <!-- Statistiques -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div class="bg-white rounded-xl shadow-md p-4 border-l-4 border-blue-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs text-gray-500 mb-1">Total Produits</p>
            <p class="text-2xl font-bold text-gray-800">{{ stats.totalProducts }}</p>
          </div>
          <div class="bg-blue-100 rounded-full p-3">
            <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl shadow-md p-4 border-l-4 border-green-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs text-gray-500 mb-1">En Stock</p>
            <p class="text-2xl font-bold text-gray-800">{{ stats.inStock }}</p>
          </div>
          <div class="bg-green-100 rounded-full p-3">
            <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl shadow-md p-4 border-l-4 border-red-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs text-gray-500 mb-1">Rupture de Stock</p>
            <p class="text-2xl font-bold text-gray-800">{{ stats.outOfStock }}</p>
          </div>
          <div class="bg-red-100 rounded-full p-3">
            <svg class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl shadow-md p-4 border-l-4 border-yellow-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs text-gray-500 mb-1">Valeur Totale</p>
            <p class="text-xl font-bold text-gray-800">{{ formatPrice(stats.totalValue) }}</p>
          </div>
          <div class="bg-yellow-100 rounded-full p-3">
            <svg class="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Filtres -->
    <div class="bg-white rounded-2xl shadow-lg p-4">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label class="block text-xs font-medium text-gray-700 mb-2">Recherche</label>
          <input
            v-model="filters.search"
            type="text"
            placeholder="Nom de produit..."
            class="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
          />
        </div>

        <div>
          <label class="block text-xs font-medium text-gray-700 mb-2">Catégorie</label>
          <select
            v-model="filters.category"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
          >
            <option value="">Toutes les catégories</option>
            <option v-for="cat in categories" :key="cat.id" :value="cat.id">
              {{ cat.name }}
            </option>
          </select>
        </div>

        <div>
          <label class="block text-xs font-medium text-gray-700 mb-2">État du Stock</label>
          <select
            v-model="filters.stockStatus"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
          >
            <option value="">Tous</option>
            <option value="in_stock">En stock</option>
            <option value="low_stock">Stock faible</option>
            <option value="out_of_stock">Rupture de stock</option>
          </select>
        </div>

        <div class="flex items-end">
          <button
            @click="resetFilters"
            class="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-xs font-semibold hover:bg-gray-200 transition"
          >
            Réinitialiser
          </button>
        </div>
      </div>
    </div>

    <!-- Tableau des produits -->
    <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Produit
              </th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Catégorie
              </th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Prix d'achat
              </th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Prix de vente
              </th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Stock
              </th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Valeur
              </th>
              <th class="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-if="loading" class="bg-white">
              <td colspan="7" class="px-4 py-8 text-center text-gray-500">
                <div class="flex justify-center">
                  <svg class="animate-spin h-6 w-6 text-[#DA9E19]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                </div>
              </td>
            </tr>
            <tr v-else-if="filteredProducts.length === 0" class="bg-white">
              <td colspan="7" class="px-4 py-8 text-center text-gray-500">
                Aucun produit trouvé
              </td>
            </tr>
            <tr
              v-else
              v-for="product in paginatedProducts"
              :key="product.id"
              class="hover:bg-gray-50 transition"
            >
              <td class="px-4 py-3 whitespace-nowrap">
                <div class="flex items-center">
                  <img
                    v-if="getProductImage(product)"
                    :src="getProductImage(product)"
                    :alt="product.name"
                    class="h-10 w-10 rounded-lg object-cover mr-3"
                    @error="handleImageError"
                  />
                  <div>
                    <div class="text-sm font-medium text-gray-900">{{ product.name }}</div>
                    <div class="text-xs text-gray-500">{{ product.description?.substring(0, 40) }}...</div>
                  </div>
                </div>
              </td>
              <td class="px-4 py-3 whitespace-nowrap">
                <span class="text-xs text-gray-600">
                  {{ product.category?.name || product.subCategory?.name || 'Non catégorisé' }}
                </span>
              </td>
              <td class="px-4 py-3 whitespace-nowrap">
                <span class="text-xs text-gray-600">{{ formatPrice(Number(product.purchasePrice || 0)) }}</span>
              </td>
              <td class="px-4 py-3 whitespace-nowrap">
                <span class="text-xs font-medium text-gray-900">{{ formatPrice(Number(product.price || 0)) }}</span>
              </td>
              <td class="px-4 py-3 whitespace-nowrap">
                <div class="flex items-center gap-2">
                  <input
                    :value="product.stock"
                    @blur="updateStock(product.id, $event)"
                    @keyup.enter="updateStock(product.id, $event)"
                    type="number"
                    min="0"
                    class="w-20 px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#DA9E19]"
                    :class="getStockClass(product.stock)"
                  />
                  <span
                    class="px-2 py-1 text-xs rounded-full font-medium"
                    :class="getStockBadgeClass(product.stock)"
                  >
                    {{ getStockLabel(product.stock) }}
                  </span>
                </div>
              </td>
              <td class="px-4 py-3 whitespace-nowrap">
                <span class="text-xs font-medium text-gray-900">
                  {{ formatPrice(Number(product.purchasePrice || 0) * product.stock) }}
                </span>
              </td>
              <td class="px-4 py-3 whitespace-nowrap text-center">
                <button
                  @click="openHistoryModal(product)"
                  class="text-[#DA9E19] hover:text-[#DBB536] text-xs font-medium mr-3"
                >
                  Historique
                </button>
                <button
                  @click="openAdjustProductModal(product)"
                  class="text-blue-600 hover:text-blue-800 text-xs font-medium"
                >
                  Ajuster
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div v-if="totalPages > 1" class="px-4 py-3 border-t border-gray-200 flex items-center justify-between">
        <div class="text-xs text-gray-600">
          Affichage {{ (currentPage - 1) * itemsPerPage + 1 }} à {{ Math.min(currentPage * itemsPerPage, filteredProducts.length) }} sur {{ filteredProducts.length }}
        </div>
        <div class="flex gap-2">
          <button
            @click="currentPage--"
            :disabled="currentPage === 1"
            class="px-3 py-1 text-xs border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Précédent
          </button>
          <button
            v-for="page in visiblePages"
            :key="page"
            @click="currentPage = page"
            :class="[
              'px-3 py-1 text-xs border rounded',
              currentPage === page
                ? 'bg-[#DA9E19] text-white border-[#DA9E19]'
                : 'border-gray-300 hover:bg-gray-50'
            ]"
          >
            {{ page }}
          </button>
          <button
            @click="currentPage++"
            :disabled="currentPage === totalPages"
            class="px-3 py-1 text-xs border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Suivant
          </button>
        </div>
      </div>
    </div>

    <!-- Modal d'ajustement rapide -->
    <div
      v-if="showAdjustmentModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      @click.self="showAdjustmentModal = false"
    >
      <div class="bg-white rounded-2xl shadow-xl p-6 max-w-md w-full mx-4">
        <h3 class="text-lg font-bold text-gray-900 mb-4">Ajustement rapide de stock</h3>
        
        <div class="space-y-4">
          <div>
            <label class="block text-xs font-medium text-gray-700 mb-2">Produit</label>
            <select
              v-model="quickAdjustment.productId"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#DA9E19]"
            >
              <option value="">Sélectionner un produit</option>
              <option v-for="p in products" :key="p.id" :value="p.id">{{ p.name }}</option>
            </select>
          </div>

          <div>
            <label class="block text-xs font-medium text-gray-700 mb-2">Type d'ajustement</label>
            <select
              v-model="quickAdjustment.type"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#DA9E19]"
            >
              <option value="add">Ajouter du stock</option>
              <option value="remove">Retirer du stock</option>
              <option value="set">Définir le stock</option>
            </select>
          </div>

          <div>
            <label class="block text-xs font-medium text-gray-700 mb-2">Quantité</label>
            <input
              v-model.number="quickAdjustment.quantity"
              type="number"
              min="0"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#DA9E19]"
              placeholder="0"
            />
          </div>

          <div>
            <label class="block text-xs font-medium text-gray-700 mb-2">Raison (optionnel)</label>
            <textarea
              v-model="quickAdjustment.reason"
              rows="2"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#DA9E19]"
              placeholder="Ex: Réception de commande, Inventaire physique, etc."
            ></textarea>
          </div>
        </div>

        <div class="flex justify-end gap-3 mt-6">
          <button
            @click="showAdjustmentModal = false"
            class="px-4 py-2 text-xs font-semibold text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
          >
            Annuler
          </button>
          <button
            @click="applyQuickAdjustment"
            :disabled="!quickAdjustment.productId || !quickAdjustment.quantity"
            class="px-4 py-2 text-xs font-semibold text-white rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
          >
            Appliquer
          </button>
        </div>
      </div>
    </div>

    <!-- Modal d'ajustement pour un produit spécifique -->
    <div
      v-if="showProductAdjustmentModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      @click.self="showProductAdjustmentModal = false"
    >
      <div class="bg-white rounded-2xl shadow-xl p-6 max-w-md w-full mx-4">
        <h3 class="text-lg font-bold text-gray-900 mb-4">
          Ajuster le stock : {{ selectedProduct?.name }}
        </h3>
        
        <div class="space-y-4">
          <div class="bg-gray-50 p-3 rounded-lg">
            <p class="text-xs text-gray-600">Stock actuel</p>
            <p class="text-lg font-bold text-gray-900">{{ selectedProduct?.stock || 0 }} unités</p>
          </div>

          <div>
            <label class="block text-xs font-medium text-gray-700 mb-2">Type d'ajustement</label>
            <select
              v-model="productAdjustment.type"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#DA9E19]"
            >
              <option value="add">Ajouter du stock</option>
              <option value="remove">Retirer du stock</option>
              <option value="set">Définir le stock</option>
            </select>
          </div>

          <div>
            <label class="block text-xs font-medium text-gray-700 mb-2">Quantité</label>
            <input
              v-model.number="productAdjustment.quantity"
              type="number"
              min="0"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#DA9E19]"
              placeholder="0"
            />
            <p v-if="productAdjustment.type === 'set'" class="text-xs text-gray-500 mt-1">
              Le stock sera défini à cette valeur
            </p>
            <p v-else-if="productAdjustment.type === 'add'" class="text-xs text-green-600 mt-1">
              Nouveau stock: {{ (selectedProduct?.stock || 0) + (productAdjustment.quantity || 0) }}
            </p>
            <p v-else class="text-xs text-red-600 mt-1">
              Nouveau stock: {{ Math.max(0, (selectedProduct?.stock || 0) - (productAdjustment.quantity || 0)) }}
            </p>
          </div>

          <div>
            <label class="block text-xs font-medium text-gray-700 mb-2">Raison (optionnel)</label>
            <textarea
              v-model="productAdjustment.reason"
              rows="2"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#DA9E19]"
              placeholder="Ex: Réception de commande, Inventaire physique, etc."
            ></textarea>
          </div>
        </div>

        <div class="flex justify-end gap-3 mt-6">
          <button
            @click="showProductAdjustmentModal = false"
            class="px-4 py-2 text-xs font-semibold text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
          >
            Annuler
          </button>
          <button
            @click="applyProductAdjustment"
            :disabled="!productAdjustment.quantity"
            class="px-4 py-2 text-xs font-semibold text-white rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
          >
            Appliquer
          </button>
        </div>
      </div>
    </div>

    <!-- Modal d'historique -->
    <div
      v-if="showHistoryModal && selectedProduct"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      @click.self="showHistoryModal = false"
    >
      <div class="bg-white rounded-2xl shadow-xl p-6 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-bold text-gray-900">
            Historique : {{ selectedProduct.name }}
          </h3>
          <button
            @click="showHistoryModal = false"
            class="text-gray-400 hover:text-gray-600"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div v-if="historyLoading" class="text-center py-8">
          <svg class="animate-spin h-6 w-6 text-[#DA9E19] mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        </div>

        <div v-else-if="stockHistory.length === 0" class="text-center py-8 text-gray-500">
          Aucun historique disponible
        </div>

        <div v-else class="space-y-3">
          <div
            v-for="(entry, index) in stockHistory"
            :key="index"
            class="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
          >
            <div>
              <p class="text-sm font-medium text-gray-900">
                {{ entry.type === 'add' ? 'Ajout' : entry.type === 'remove' ? 'Retrait' : 'Définition' }}
                de {{ entry.quantity }} unité(s)
              </p>
              <p class="text-xs text-gray-500">{{ entry.reason || 'Aucune raison spécifiée' }}</p>
              <p class="text-xs text-gray-400">
                {{ formatDateTime(entry.date) }}
                <span v-if="entry.user" class="ml-2 text-gray-500">par {{ entry.user }}</span>
              </p>
            </div>
            <div class="text-right">
              <p class="text-sm font-bold" :class="entry.type === 'add' ? 'text-green-600' : 'text-red-600'">
                {{ entry.type === 'add' ? '+' : entry.type === 'remove' ? '-' : '=' }}{{ entry.quantity }}
              </p>
              <p class="text-xs text-gray-500">Stock: {{ entry.newStock }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// @ts-ignore - definePageMeta is auto-imported by Nuxt
definePageMeta({
  layout: 'admin'
})

// @ts-ignore - useApi and useAuthStore are auto-imported by Nuxt
const { apiBase } = useApi()
const authStore = useAuthStore()

const loading = ref(false)
const products = ref<any[]>([])
const categories = ref<any[]>([])
const stats = ref({
  totalProducts: 0,
  inStock: 0,
  outOfStock: 0,
  totalValue: 0
})

const filters = ref({
  search: '',
  category: '',
  stockStatus: ''
})

const currentPage = ref(1)
const itemsPerPage = 20

const showAdjustmentModal = ref(false)
const showProductAdjustmentModal = ref(false)
const showHistoryModal = ref(false)
const selectedProduct = ref<any>(null)
const historyLoading = ref(false)
const stockHistory = ref<any[]>([])

const quickAdjustment = ref({
  productId: '',
  type: 'add',
  quantity: 0,
  reason: ''
})

const productAdjustment = ref({
  type: 'add',
  quantity: 0,
  reason: ''
})

// Charger les produits
const loadProducts = async () => {
  try {
    loading.value = true
    const response = await fetch(`${apiBase}/api/products`, {
      headers: {
        'Authorization': `Bearer ${authStore.token}`
      }
    })
    
    if (response.ok) {
      const data = await response.json()
      products.value = data
      calculateStats()
      
      // Charger les statistiques depuis l'API
      try {
        const statsResponse = await fetch(`${apiBase}/api/inventory/stats`, {
          headers: {
            'Authorization': `Bearer ${authStore.token}`
          }
        })
        if (statsResponse.ok) {
          const statsData = await statsResponse.json()
          stats.value = {
            totalProducts: statsData.totalProducts,
            inStock: statsData.inStock,
            outOfStock: statsData.outOfStock,
            totalValue: Number(statsData.totalValue)
          }
        }
      } catch (error) {
        console.error('Erreur lors du chargement des statistiques:', error)
      }
    }
  } catch (error) {
    console.error('Erreur lors du chargement des produits:', error)
  } finally {
    loading.value = false
  }
}

// Charger les catégories
const loadCategories = async () => {
  try {
    const response = await fetch(`${apiBase}/api/categories`, {
      headers: {
        'Authorization': `Bearer ${authStore.token}`
      }
    })
    
    if (response.ok) {
      const data = await response.json()
      categories.value = data
    }
  } catch (error) {
    console.error('Erreur lors du chargement des catégories:', error)
  }
}

// Calculer les statistiques
const calculateStats = () => {
  stats.value.totalProducts = products.value.length
  stats.value.inStock = products.value.filter(p => p.stock > 0).length
  stats.value.outOfStock = products.value.filter(p => p.stock === 0).length
  stats.value.totalValue = products.value.reduce((sum, p) => {
    return sum + (Number(p.purchasePrice || 0) * p.stock)
  }, 0)
}

// Produits filtrés
const filteredProducts = computed(() => {
  let filtered = products.value

  if (filters.value.search) {
    const search = filters.value.search.toLowerCase()
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(search) ||
      p.description?.toLowerCase().includes(search)
    )
  }

  if (filters.value.category) {
    filtered = filtered.filter(p => 
      p.categoryId === Number(filters.value.category) ||
      p.subCategory?.categoryId === Number(filters.value.category)
    )
  }

  if (filters.value.stockStatus === 'in_stock') {
    filtered = filtered.filter(p => p.stock > 0)
  } else if (filters.value.stockStatus === 'low_stock') {
    filtered = filtered.filter(p => p.stock > 0 && p.stock <= 10)
  } else if (filters.value.stockStatus === 'out_of_stock') {
    filtered = filtered.filter(p => p.stock === 0)
  }

  return filtered
})

// Pagination
const totalPages = computed(() => Math.ceil(filteredProducts.value.length / itemsPerPage))
const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return filteredProducts.value.slice(start, start + itemsPerPage)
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

// Utilitaires
const formatPrice = (price: number) => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XOF',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price).replace('XOF', 'FCFA')
}

const formatDateTime = (date: string | Date) => {
  return new Intl.DateTimeFormat('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(date))
}

const getProductImage = (product: any) => {
  if (product.images && product.images.length > 0) {
    return product.images[0].url || product.images[0]
  }
  return product.image || null
}

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.style.display = 'none'
}

const getStockClass = (stock: number) => {
  if (stock === 0) return 'border-red-300 bg-red-50'
  if (stock <= 10) return 'border-yellow-300 bg-yellow-50'
  return 'border-green-300 bg-green-50'
}

const getStockBadgeClass = (stock: number) => {
  if (stock === 0) return 'bg-red-100 text-red-800'
  if (stock <= 10) return 'bg-yellow-100 text-yellow-800'
  return 'bg-green-100 text-green-800'
}

const getStockLabel = (stock: number) => {
  if (stock === 0) return 'Rupture'
  if (stock <= 10) return 'Faible'
  return 'OK'
}

// Mettre à jour le stock depuis le tableau
const updateStock = async (productId: number, event: Event) => {
  const input = event.target as HTMLInputElement
  const newStock = parseInt(input.value) || 0
  
  if (newStock < 0) {
    alert('Le stock ne peut pas être négatif')
    input.value = products.value.find(p => p.id === productId)?.stock || '0'
    return
  }

  try {
    const response = await fetch(`${apiBase}/api/products/${productId}`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${authStore.token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ stock: newStock })
    })

    if (response.ok) {
      const data = await response.json()
      const product = products.value.find(p => p.id === productId)
      if (product) {
        product.stock = newStock
        calculateStats()
        // TODO: Enregistrer dans l'historique
      }
    }
  } catch (error) {
    console.error('Erreur lors de la mise à jour du stock:', error)
    alert('Erreur lors de la mise à jour du stock')
    input.value = products.value.find(p => p.id === productId)?.stock || '0'
  }
}

// Ajustement rapide
const applyQuickAdjustment = async () => {
  if (!quickAdjustment.value.productId || !quickAdjustment.value.quantity) return

  const product = products.value.find(p => p.id === Number(quickAdjustment.value.productId))
  if (!product) return

  try {
    const response = await fetch(`${apiBase}/api/inventory/adjust/${quickAdjustment.value.productId}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${authStore.token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        type: quickAdjustment.value.type.toUpperCase(),
        quantity: quickAdjustment.value.quantity,
        reason: quickAdjustment.value.reason || undefined
      })
    })

    if (response.ok) {
      const data = await response.json()
      product.stock = data.stock
      calculateStats()
      showAdjustmentModal.value = false
      quickAdjustment.value = { productId: '', type: 'add', quantity: 0, reason: '' }
    } else {
      const error = await response.json()
      alert(error.message || 'Erreur lors de l\'ajustement du stock')
    }
  } catch (error) {
    console.error('Erreur lors de l\'ajustement:', error)
    alert('Erreur lors de l\'ajustement du stock')
  }
}

// Ouvrir modal d'ajustement pour un produit
const openAdjustProductModal = (product: any) => {
  selectedProduct.value = product
  productAdjustment.value = { type: 'add', quantity: 0, reason: '' }
  showProductAdjustmentModal.value = true
}

// Appliquer l'ajustement d'un produit
const applyProductAdjustment = async () => {
  if (!selectedProduct.value || !productAdjustment.value.quantity) return

  try {
    const response = await fetch(`${apiBase}/api/inventory/adjust/${selectedProduct.value.id}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${authStore.token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        type: productAdjustment.value.type.toUpperCase(),
        quantity: productAdjustment.value.quantity,
        reason: productAdjustment.value.reason || undefined
      })
    })

    if (response.ok) {
      const data = await response.json()
      selectedProduct.value.stock = data.stock
      const product = products.value.find(p => p.id === selectedProduct.value.id)
      if (product) {
        product.stock = data.stock
      }
      calculateStats()
      showProductAdjustmentModal.value = false
    } else {
      const error = await response.json()
      alert(error.message || 'Erreur lors de l\'ajustement du stock')
    }
  } catch (error) {
    console.error('Erreur lors de l\'ajustement:', error)
    alert('Erreur lors de l\'ajustement du stock')
  }
}

// Ouvrir modal d'historique
const openHistoryModal = async (product: any) => {
  selectedProduct.value = product
  showHistoryModal.value = true
  historyLoading.value = true
  
  try {
    const response = await fetch(`${apiBase}/api/inventory/history/${product.id}`, {
      headers: {
        'Authorization': `Bearer ${authStore.token}`
      }
    })

    if (response.ok) {
      const data = await response.json()
      stockHistory.value = data.movements.map((movement: any) => ({
        type: movement.type.toLowerCase(),
        quantity: movement.quantity,
        reason: movement.reason,
        date: movement.createdAt,
        newStock: movement.newStock,
        oldStock: movement.oldStock,
        user: movement.user ? `${movement.user.firstName} ${movement.user.lastName}` : null
      }))
    } else {
      stockHistory.value = []
    }
  } catch (error) {
    console.error('Erreur lors du chargement de l\'historique:', error)
    stockHistory.value = []
  } finally {
    historyLoading.value = false
  }
}

// Réinitialiser les filtres
const resetFilters = () => {
  filters.value = {
    search: '',
    category: '',
    stockStatus: ''
  }
  currentPage.value = 1
}

// Exporter l'inventaire
const exportInventory = () => {
  // TODO: Implémenter l'export CSV/Excel
  const csv = [
    ['Produit', 'Catégorie', 'Stock', 'Prix d\'achat', 'Prix de vente', 'Valeur'].join(','),
    ...filteredProducts.value.map(p => [
      p.name,
      p.category?.name || p.subCategory?.name || '',
      p.stock,
      p.purchasePrice || 0,
      p.price || 0,
      (Number(p.purchasePrice || 0) * p.stock)
    ].join(','))
  ].join('\n')

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = `inventaire-${new Date().toISOString().split('T')[0]}.csv`
  link.click()
}

// Watcher pour réinitialiser la page lors du changement de filtres
// Debouncer la recherche pour éviter trop de requêtes
// debounce est auto-importé depuis utils/debounce.ts
const debouncedLoadProducts = debounce(() => {
  loadProducts()
}, 300)

watch([() => filters.value.search, () => filters.value.category, () => filters.value.stockStatus], () => {
  currentPage.value = 1
  // Utiliser la version debouncée pour la recherche
  if (filters.value.search) {
    debouncedLoadProducts()
  } else {
    loadProducts()
  }
})

onMounted(async () => {
  await loadCategories()
  await loadProducts()
})
</script>
