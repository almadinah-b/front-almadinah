<template>
  <div class="p-8">
    <!-- Header avec gradient -->
    <div class="mb-8">
      <div class="bg-black rounded-2xl shadow-xl p-8 mb-6">
        <h1 class="text-xl font-bold text-white mb-2">
          Tableau de bord
        </h1>
        <p class="text-white text-opacity-80 text-md">
          Bienvenue, {{ authStore.user?.firstName }} ! Gérez votre boutique en toute simplicité.
        </p>
      </div>
    </div>

    <!-- Statistiques avec design moderne -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      <!-- Carte Commandes -->
      <div class="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 p-6 border-l-4" style="border-left-color: #DA9E19;">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Commandes</p>
            <p class="text-xl font-bold mt-3" style="color: #DA9E19;">{{ stats.orders?.total || 0 }}</p>
            <p 
              :class="stats.orders?.growth >= 0 ? 'text-green-600' : 'text-red-600'"
              class="text-xs mt-2 flex items-center"
            >
              <svg v-if="stats.orders?.growth >= 0" class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
              </svg>
              <svg v-else class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
              </svg>
              {{ stats.orders?.growth >= 0 ? '+' : '' }}{{ stats.orders?.growth || 0 }}% ce mois
            </p>
          </div>
          <div class="p-4 rounded-2xl bg-gradient-to-br" style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);">
            <svg class="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Carte Produits -->
      <div class="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 p-6 border-l-4" style="border-left-color: #DBB536;">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Produits</p>
            <p class="text-xl font-bold mt-3" style="color: #DBB536;">{{ stats.products?.total || 0 }}</p>
            <p class="text-xs text-gray-500 mt-2">En stock</p>
          </div>
          <div class="p-4 rounded-2xl bg-gradient-to-br" style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);">
            <svg class="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Carte Clients -->
      <div class="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 p-6 border-l-4" style="border-left-color: #FDF179;">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Clients</p>
            <p class="text-xl font-bold mt-3" style="color: #FDF179;">{{ stats.customers?.total || 0 }}</p>
            <p 
              :class="stats.customers?.growth >= 0 ? 'text-blue-600' : 'text-red-600'"
              class="text-xs mt-2 flex items-center"
            >
              <svg v-if="stats.customers?.growth >= 0" class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
              </svg>
              <svg v-else class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
              </svg>
              {{ stats.customers?.growth >= 0 ? '+' : '' }}{{ stats.customers?.growth || 0 }}% ce mois
            </p>
          </div>
          <div class="p-4 rounded-2xl bg-gradient-to-br" style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);">
            <svg class="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Carte Promotions -->
      <div class="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 p-6 border-l-4" style="border-left-color: #FFD245;">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-500 uppercase tracking-wide">Promotions Actives</p>
            <p class="text-xl font-bold mt-3" style="color: #FFD245;">{{ stats.promotions?.active || 0 }}</p>
            <p class="text-xs text-gray-500 mt-2">En cours</p>
          </div>
          <div class="p-4 rounded-2xl bg-gradient-to-br" style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);">
            <svg class="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Carte Total Recettes -->
      <div class="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 p-6 border-l-4 border-purple-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Recettes</p>
            <p class="text-xl font-bold mt-3 text-purple-600">{{ formatPrice(stats.totalRevenue || 0) }}</p>
            <p class="text-xs text-gray-500 mt-2">Toutes périodes</p>
          </div>
          <div class="p-4 rounded-2xl bg-purple-100">
            <svg class="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Carte Total Bénéfice -->
      <div class="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 p-6 border-l-4" :style="(stats.totalProfit || 0) >= 0 ? 'border-left-color: #10b981;' : 'border-left-color: #ef4444;'">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Bénéfice</p>
            <p class="text-xl font-bold mt-3" :class="(stats.totalProfit || 0) >= 0 ? 'text-green-600' : 'text-red-600'">
              {{ formatPrice(stats.totalProfit || 0) }}
            </p>
            <p class="text-xs text-gray-500 mt-2">Recettes - Coûts</p>
          </div>
          <div class="p-4 rounded-2xl" :class="(stats.totalProfit || 0) >= 0 ? 'bg-green-100' : 'bg-red-100'">
            <svg class="w-8 h-8" :class="(stats.totalProfit || 0) >= 0 ? 'text-green-600' : 'text-red-600'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Actions rapides -->
    <div class="bg-white rounded-2xl shadow-lg p-6 mb-6">
      <h2 class="text-lg font-bold mb-4" style="color: #DA9E19;">
        Actions rapides
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <NuxtLink
          to="/admin/produits"
          class="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-all duration-200 group"
        >
          <div class="flex items-center">
            <div class="p-2 rounded-lg mr-3 bg-white group-hover:shadow-md transition-all">
              <svg class="w-5 h-5" style="color: #DA9E19;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <span class="font-medium text-gray-700">Ajouter un produit</span>
          </div>
          <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </NuxtLink>

        <NuxtLink
          to="/admin/promos"
          class="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-all duration-200 group"
        >
          <div class="flex items-center">
            <div class="p-2 rounded-lg mr-3 bg-white group-hover:shadow-md transition-all">
              <svg class="w-5 h-5" style="color: #DBB536;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span class="font-medium text-gray-700">Créer une promotion</span>
          </div>
          <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </NuxtLink>
      </div>
    </div>

    <!-- Vue d'ensemble -->
    <div class="bg-white rounded-2xl shadow-lg p-6">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-lg font-bold" style="color: #DA9E19;">
          Évolution des ventes ({{ currentYear }})
        </h2>
        <div class="p-2 rounded-lg bg-gray-100">
          <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
      </div>
      
      <!-- Histogramme -->
      <div v-if="loadingSales" class="flex items-center justify-center h-64">
        <div class="text-gray-500">Chargement des données...</div>
      </div>
      <div v-else class="h-64 w-full overflow-x-auto">
        <canvas 
          ref="salesChartCanvas"
          class="w-full"
          style="max-width: 100%; height: 256px;"
        ></canvas>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// @ts-ignore - definePageMeta is auto-imported by Nuxt
definePageMeta({
  layout: 'admin',
  middleware: 'admin-auth'
})

// @ts-ignore - useAuthStore and useLoadingStore are auto-imported by Nuxt
const authStore = useAuthStore()
const loadingStore = useLoadingStore()

// Statistiques
const stats = ref({
  orders: { total: 0, thisMonth: 0, growth: 0 },
  products: { total: 0 },
  customers: { total: 0, thisMonth: 0, growth: 0 },
  promotions: { active: 0 },
  revenue: { thisMonth: 0, lastMonth: 0, growth: 0 },
  totalRevenue: 0,
  totalProfit: 0,
})

const loading = ref(false)
const loadingSales = ref(false)
const salesChartCanvas = ref<HTMLCanvasElement | null>(null)
const yearlySales = ref<any[]>([])
const currentYear = new Date().getFullYear()

// @ts-ignore - useApi is auto-imported by Nuxt
const { apiBase } = useApi()

// Formatage du prix
const formatPrice = (price: number) => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XOF',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price).replace('XOF', 'FCFA')
}

// Charger les statistiques
const loadStatistics = async () => {
  loading.value = true
  try {
    const response = await fetch(`${apiBase}/api/statistics/dashboard`, {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (response.ok) {
      stats.value = await response.json()
    } else {
      console.error('Erreur lors du chargement des statistiques')
    }
  } catch (error) {
    console.error('Erreur lors du chargement des statistiques:', error)
  } finally {
    loading.value = false
  }
}

// Charger les ventes annuelles
const loadYearlySales = async () => {
  loadingSales.value = true
  try {
    const response = await fetch(`${apiBase}/api/statistics/yearly-sales`, {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (response.ok) {
      yearlySales.value = await response.json()
      await nextTick()
      await renderChart()
    } else {
      console.error('Erreur lors du chargement des ventes annuelles')
    }
  } catch (error) {
    console.error('Erreur lors du chargement des ventes annuelles:', error)
  } finally {
    loadingSales.value = false
  }
}

// Rendre le graphique
const renderChart = async () => {
  if (!salesChartCanvas.value || yearlySales.value.length === 0) return

  // Attendre que le canvas soit rendu
  await nextTick()

  const canvas = salesChartCanvas.value
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  // Dimensions - utiliser offsetWidth/Height pour le responsive
  const container = canvas.parentElement
  const width = container ? container.offsetWidth : 800
  const height = 256
  
  // Définir la taille du canvas (nécessaire pour le rendu correct)
  canvas.width = width
  canvas.height = height

  // Nettoyer le canvas
  ctx.clearRect(0, 0, width, height)

  const padding = 40
  const chartWidth = width - padding * 2
  const chartHeight = height - padding * 2
  const barWidth = chartWidth / yearlySales.value.length - 10
  const maxSales = Math.max(...yearlySales.value.map(d => d.sales), 1)

  // Couleur de fond du graphique
  ctx.fillStyle = '#F9FAFB'
  ctx.fillRect(0, 0, width, height)

  // Dessiner les barres
  yearlySales.value.forEach((data, index) => {
    const barHeight = (data.sales / maxSales) * chartHeight
    const x = padding + index * (chartWidth / yearlySales.value.length) + 5
    const y = height - padding - barHeight

    // Gradient pour les barres
    const gradient = ctx.createLinearGradient(0, y, 0, height - padding)
    gradient.addColorStop(0, '#DA9E19')
    gradient.addColorStop(0.33, '#DBB536')
    gradient.addColorStop(0.66, '#FDF179')
    gradient.addColorStop(1, '#FFD245')

    // Dessiner la barre
    ctx.fillStyle = gradient
    ctx.fillRect(x, y, barWidth, barHeight)

    // Bordure
    ctx.strokeStyle = '#DA9E19'
    ctx.lineWidth = 1
    ctx.strokeRect(x, y, barWidth, barHeight)

    // Texte du mois (abscisse)
    ctx.fillStyle = '#6B7280'
    ctx.font = '10px sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(
      data.month.substring(0, 3),
      x + barWidth / 2,
      height - padding + 15
    )

    // Valeur au-dessus de la barre
    if (data.sales > 0) {
      ctx.fillStyle = '#1F2937'
      ctx.font = 'bold 10px sans-serif'
      ctx.textAlign = 'center'
      const salesText = `${(data.sales / 1000).toFixed(0)}k`
      ctx.fillText(salesText, x + barWidth / 2, y - 5)
    }
  })

  // Axe Y (valeurs)
  ctx.strokeStyle = '#E5E7EB'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(padding, padding)
  ctx.lineTo(padding, height - padding)
  ctx.lineTo(width - padding, height - padding)
  ctx.stroke()

  // Lignes de grille horizontales
  const gridLines = 5
  for (let i = 0; i <= gridLines; i++) {
    const y = padding + (chartHeight / gridLines) * i
    ctx.strokeStyle = '#E5E7EB'
    ctx.lineWidth = 0.5
    ctx.beginPath()
    ctx.moveTo(padding, y)
    ctx.lineTo(width - padding, y)
    ctx.stroke()

    // Valeurs sur l'axe Y
    const value = maxSales - (maxSales / gridLines) * i
    ctx.fillStyle = '#9CA3AF'
    ctx.font = '9px sans-serif'
    ctx.textAlign = 'right'
    ctx.fillText(`${(value / 1000).toFixed(0)}k`, padding - 10, y + 3)
  }
}


// Observer les changements de taille pour redessiner
let resizeObserver: ResizeObserver | null = null

// Initialiser l'auth au montage
// @ts-ignore - onMounted is auto-imported by Nuxt
onMounted(async () => {
  loadingStore.show('Chargement...')
  try {
    await Promise.all([
      loadStatistics(),
      loadYearlySales()
    ])
    
    // Configurer l'observer de redimensionnement après le chargement
    if (process.client && salesChartCanvas.value) {
      await nextTick()
      resizeObserver = new ResizeObserver(async () => {
        if (yearlySales.value.length > 0) {
          await renderChart()
        }
      })
      const container = salesChartCanvas.value.parentElement
      if (container) {
        resizeObserver.observe(container)
      }
    }
  } finally {
    loadingStore.hide()
  }
})

// @ts-ignore - onUnmounted is auto-imported by Nuxt
onUnmounted(() => {
  if (resizeObserver) {
    resizeObserver.disconnect()
  }
})

</script>

