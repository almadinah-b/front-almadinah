<template>
  <div class="min-h-screen bg-white">
    <Header :favorites-count="0" />
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Bouton retour -->
      <div class="mb-6">
        <NuxtLink
          to="/boutique/client"
          class="inline-flex items-center text-sm text-gray-600 hover:text-[#DA9E19] transition"
        >
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
          Retour à mon compte
        </NuxtLink>
      </div>

      <!-- Chargement -->
      <div v-if="loading" class="flex items-center justify-center py-20">
        <div class="text-gray-500">Chargement de la commande...</div>
      </div>

      <!-- Commande non trouvée -->
      <div v-else-if="!order" class="flex items-center justify-center py-20">
        <div class="text-center">
          <h2 class="text-2xl font-bold text-gray-800 mb-4">Commande non trouvée</h2>
          <NuxtLink
            to="/boutique/client"
            class="inline-block px-6 py-3 rounded-lg font-normal text-black transition-all duration-300 shadow-md hover:shadow-lg"
            style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
          >
            Retour à mon compte
          </NuxtLink>
        </div>
      </div>

      <!-- Détails de la commande -->
      <div v-else class="space-y-6">
        <!-- En-tête -->
        <div class="bg-white rounded-lg p-6 shadow-sm">
          <div class="flex justify-between items-start mb-4">
            <div>
              <h1 class="text-2xl font-bold text-black mb-2">Commande #{{ order.id }}</h1>
              <p class="text-gray-600">{{ formatDate(order.createdAt) }}</p>
            </div>
            <span
              class="px-4 py-2 rounded-full text-sm font-semibold"
              :class="getStatusClass(order.status)"
            >
              {{ getStatusLabel(order.status) }}
            </span>
          </div>
        </div>

        <!-- Suivi de commande -->
        <div 
          class="bg-white rounded-lg p-6 shadow-sm"
          :class="{ 'opacity-50': order.status === 'CANCELLED' }"
        >
          <h2 
            class="text-lg font-semibold mb-6"
            :class="order.status === 'CANCELLED' ? 'text-gray-400' : 'text-black'"
          >
            Suivi de commande
          </h2>
          
          <!-- Barre de progression horizontale -->
          <div class="relative">
            <!-- Ligne de progression -->
            <div class="absolute top-6 left-0 right-0 h-1 flex">
              <div 
                class="h-full transition-all duration-300"
                :class="{
                  'bg-[#DA9E19]': (order.status === 'PROCESSING' || order.status === 'SHIPPED' || order.status === 'DELIVERED') && order.status !== 'CANCELLED',
                  'bg-gray-200': (order.status === 'PENDING' || order.status === 'CONFIRMED') && order.status !== 'CANCELLED',
                  'bg-gray-300': order.status === 'CANCELLED'
                }"
                :style="{ width: getProgressWidth() }"
              ></div>
              <div 
                class="h-full bg-gray-200"
                :class="{ 'bg-gray-300': order.status === 'CANCELLED' }"
                :style="{ width: getRemainingWidth() }"
              ></div>
            </div>

            <!-- Étapes -->
            <div class="relative flex justify-between items-start">
              <!-- Étape 1: En cours de traitement -->
              <div class="flex flex-col items-center flex-1">
                <div
                  :class="{
                    'bg-[#DA9E19] text-white border-[#DA9E19]': order.status === 'PROCESSING' && order.status !== 'CANCELLED',
                    'bg-white text-gray-500 border-gray-300': (order.status === 'PENDING' || order.status === 'CONFIRMED') && order.status !== 'CANCELLED',
                    'bg-[#DA9E19] text-white border-[#DA9E19]': (order.status === 'SHIPPED' || order.status === 'DELIVERED') && order.status !== 'CANCELLED',
                    'bg-gray-100 text-gray-400 border-gray-300': order.status === 'CANCELLED'
                  }"
                  class="w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all relative z-10"
                >
                  <svg v-if="(order.status === 'PROCESSING' || order.status === 'SHIPPED' || order.status === 'DELIVERED') && order.status !== 'CANCELLED'" 
                       class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                </div>
                <div class="mt-3 text-center">
                  <h3 
                    class="text-sm font-semibold mb-1"
                    :class="order.status === 'CANCELLED' ? 'text-gray-400' : 'text-black'"
                  >
                    En cours de traitement
                  </h3>
                  <p 
                    class="text-xs"
                    :class="order.status === 'CANCELLED' ? 'text-gray-400' : 'text-gray-600'"
                  >
                    Préparation en cours
                  </p>
                </div>
              </div>

              <!-- Étape 2: En cours de livraison -->
              <div class="flex flex-col items-center flex-1">
                <div
                  :class="{
                    'bg-[#DA9E19] text-white border-[#DA9E19]': (order.status === 'SHIPPED' || order.status === 'DELIVERED') && order.status !== 'CANCELLED',
                    'bg-white text-gray-500 border-gray-300': order.status !== 'SHIPPED' && order.status !== 'DELIVERED' && order.status !== 'CANCELLED',
                    'bg-gray-100 text-gray-400 border-gray-300': order.status === 'CANCELLED'
                  }"
                  class="w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all relative z-10"
                >
                  <svg v-if="(order.status === 'SHIPPED' || order.status === 'DELIVERED') && order.status !== 'CANCELLED'" 
                       class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                  </svg>
                </div>
                <div class="mt-3 text-center">
                  <h3 
                    class="text-sm font-semibold mb-1"
                    :class="order.status === 'CANCELLED' ? 'text-gray-400' : 'text-black'"
                  >
                    En cours de livraison
                  </h3>
                  <p 
                    class="text-xs"
                    :class="order.status === 'CANCELLED' ? 'text-gray-400' : 'text-gray-600'"
                  >
                    En route vers vous
                  </p>
                </div>
              </div>

              <!-- Étape 3: Commande livrée -->
              <div class="flex flex-col items-center flex-1">
                <div
                  :class="{
                    'bg-[#DA9E19] text-white border-[#DA9E19]': order.status === 'DELIVERED',
                    'bg-white text-gray-500 border-gray-300': order.status !== 'DELIVERED' && order.status !== 'CANCELLED',
                    'bg-gray-100 text-gray-400 border-gray-300': order.status === 'CANCELLED'
                  }"
                  class="w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all relative z-10"
                >
                  <svg v-if="order.status === 'DELIVERED'" 
                       class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <div class="mt-3 text-center">
                  <h3 
                    class="text-sm font-semibold mb-1"
                    :class="order.status === 'CANCELLED' ? 'text-gray-400' : 'text-black'"
                  >
                    Commande livrée
                  </h3>
                  <p 
                    class="text-xs"
                    :class="order.status === 'CANCELLED' ? 'text-gray-400' : 'text-gray-600'"
                  >
                    Livraison terminée
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Détails supplémentaires pour l'étape de livraison -->
          <div v-if="(order.status === 'SHIPPED' || order.status === 'DELIVERED') && order.status !== 'CANCELLED'" class="mt-8 pt-6 border-t border-gray-200">
            <!-- Informations du livreur -->
            <div v-if="order.deliveryPerson" class="mb-4 p-4 bg-gray-50 rounded-lg">
              <h4 class="font-medium text-black mb-2">Livreur assigné</h4>
              <p class="text-sm text-gray-700">{{ order.deliveryPerson.firstName }} {{ order.deliveryPerson.lastName }}</p>
              <p class="text-sm text-gray-600">{{ order.deliveryPerson.phone }}</p>
              <p v-if="order.deliveryPerson.vehicleType" class="text-sm text-gray-600 mt-1">
                Véhicule: {{ order.deliveryPerson.vehicleType }}
                <span v-if="order.deliveryPerson.licensePlate"> ({{ order.deliveryPerson.licensePlate }})</span>
              </p>
            </div>
            <div v-else class="mb-4 p-4 bg-yellow-50 rounded-lg">
              <p class="text-sm text-yellow-700">En attente d'assignation d'un livreur</p>
            </div>

            <!-- Estimation de livraison -->
            <div v-if="order.shippingAddress?.deliveryZone && order.status !== 'DELIVERED'" class="mb-4 p-4 bg-blue-50 rounded-lg">
              <h4 class="font-medium text-black mb-2">Estimation de livraison</h4>
              <p class="text-sm text-gray-700">{{ getDeliveryEstimation() }}</p>
            </div>

            <!-- Bouton "Commande reçue" -->
            <button
              v-if="order.status === 'SHIPPED'"
              @click="markAsDelivered"
              :disabled="markingAsDelivered"
              class="w-full px-6 py-3 bg-[#DA9E19] text-white rounded-lg font-semibold hover:bg-[#c88e15] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ markingAsDelivered ? 'Mise à jour...' : 'Commande reçue' }}
            </button>
          </div>
        </div>

        <!-- Produits commandés -->
        <div class="bg-white rounded-lg p-6 shadow-sm">
          <h2 class="text-lg font-semibold text-black mb-4">Produits commandés</h2>
          <div class="space-y-4">
            <div
              v-for="item in order.items"
              :key="item.id"
              class="flex items-center gap-4 p-4 bg-[#F6F6F6] rounded-lg"
            >
              <img
                :src="getOrderItemImage(item)"
                :alt="item.product.name"
                class="w-20 h-20 object-cover rounded-lg"
                @error="handleImageError"
              />
              <div class="flex-1">
                <h3 class="font-semibold text-black mb-1">{{ item.product.name }}</h3>
                <p class="text-sm text-gray-600">Quantité: {{ item.quantity }}</p>
                <p class="text-sm font-semibold text-black mt-1">
                  {{ formatPrice(Number(item.price)) }} CFA
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Informations de paiement -->
        <div v-if="order.invoice?.payment" class="bg-[#F6F6F6] rounded-lg p-6">
          <h2 class="text-lg font-semibold text-black mb-4">Paiement</h2>
          <div class="text-gray-700">
            <p><span class="font-medium">Méthode :</span> {{ getPaymentMethodLabel(order.invoice.payment.method) }}</p>
            <p><span class="font-medium">Statut :</span> {{ getPaymentStatusLabel(order.invoice.payment.status) }}</p>
            <p v-if="order.invoice.payment.transactionId">
              <span class="font-medium">Transaction ID :</span> {{ order.invoice.payment.transactionId }}
            </p>
          </div>
        </div>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default',
  ssr: false
})

const route = useRoute()
const orderId = computed(() => Number(route.params.id))
const order = ref<any>(null)
const loading = ref(true)
const markingAsDelivered = ref(false)

// @ts-ignore
const { apiBase } = useApi()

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

const formatPrice = (price: number | string) => {
  const numPrice = typeof price === 'string' ? parseFloat(price) : price
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XOF',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(numPrice).replace('XOF', 'FCFA')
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

const getPaymentMethodLabel = (method: string) => {
  const methodMap: { [key: string]: string } = {
    'MTN_CI': 'MTN Mobile Money (CI)',
    'MOOV_CI': 'MOOV Money (CI)',
    'ORANGE_MON_CI': 'Orange Money (CI)',
    'WAVE_CI': 'Wave (CI)',
    'WAVE_SN': 'Wave (SN)',
    'ORANGE_MONEY_SN': 'Orange Money (SN)',
    'CARD': 'Carte bancaire',
  }
  return methodMap[method] || method
}

const getPaymentStatusLabel = (status: string) => {
  const statusMap: { [key: string]: string } = {
    'PENDING': 'En attente',
    'COMPLETED': 'Complété',
    'FAILED': 'Échoué',
    'CANCELLED': 'Annulé',
  }
  return statusMap[status] || status
}

const getOrderItemImage = (item: any) => {
  if (item.product?.images && item.product.images.length > 0) {
    const image = item.product.images[0]
    const imageUrl = typeof image === 'string' ? image : image.url
    if (imageUrl) {
      if (imageUrl.startsWith('http')) {
        return imageUrl
      }
      if (imageUrl.startsWith('/images/')) {
        const backendUrl = apiBase.replace('/api', '')
        return `${backendUrl}${imageUrl}`
      }
      return imageUrl
    }
  }
  return ''
}

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.style.display = 'none'
}

const loadOrder = async () => {
  const tokenCookie = useCookie('customer-token')
  if (!tokenCookie.value) {
    navigateTo('/boutique')
    return
  }

  loading.value = true
  try {
    const response = await fetch(`${apiBase}/api/orders/customer/my-orders`, {
      headers: {
        'Authorization': `Bearer ${tokenCookie.value}`,
      },
    })

    if (response.ok) {
      const orders = await response.json()
      const foundOrder = orders.find((o: any) => o.id === orderId.value)
      if (foundOrder) {
        order.value = foundOrder
      } else {
        order.value = null
      }
    } else {
      order.value = null
    }
  } catch (error) {
    console.error('Erreur lors du chargement de la commande:', error)
    order.value = null
  } finally {
    loading.value = false
  }
}

// Calcul de la largeur de la barre de progression
const getProgressWidth = () => {
  if (!order.value) return '0%'
  if (order.value.status === 'CANCELLED') return '0%'
  if (order.value.status === 'PENDING' || order.value.status === 'CONFIRMED') return '0%'
  if (order.value.status === 'PROCESSING') return '33%'
  if (order.value.status === 'SHIPPED') return '66%'
  if (order.value.status === 'DELIVERED') return '100%'
  return '0%'
}

// Calcul de la largeur restante
const getRemainingWidth = () => {
  const progress = getProgressWidth()
  if (progress === '100%') return '0%'
  if (progress === '66%') return '34%'
  if (progress === '33%') return '67%'
  return '100%'
}

// Estimation de livraison basée sur la zone
const getDeliveryEstimation = () => {
  if (!order.value?.shippingAddress?.deliveryZone) {
    return 'Estimation non disponible'
  }
  
  const zoneName = order.value.shippingAddress.deliveryZone.name.toLowerCase()
  
  // Estimation basée sur le nom de la zone (peut être ajusté selon vos zones réelles)
  if (zoneName.includes('proche') || zoneName.includes('centre') || zoneName.includes('downtown')) {
    return 'Livraison estimée entre 30 minutes et 1 heure'
  } else if (zoneName.includes('moyen') || zoneName.includes('banlieue') || zoneName.includes('suburb')) {
    return 'Livraison estimée entre 1 heure et 2 heures'
  } else {
    return 'Livraison estimée entre 2 heures et 3 heures'
  }
}

// Marquer la commande comme livrée
const markAsDelivered = async () => {
  if (!confirm('Confirmez-vous avoir reçu votre commande ?')) {
    return
  }

  const tokenCookie = useCookie('customer-token')
  if (!tokenCookie.value) {
    alert('Vous devez être connecté')
    return
  }

  markingAsDelivered.value = true
  try {
    const response = await fetch(`${apiBase}/api/orders/${orderId.value}/mark-delivered`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${tokenCookie.value}`,
      },
    })

    if (response.ok) {
      alert('Commande marquée comme livrée avec succès')
      await loadOrder()
    } else {
      const error = await response.json().catch(() => ({ message: 'Erreur' }))
      alert(error.message || 'Erreur lors de la mise à jour')
    }
  } catch (error) {
    console.error('Erreur lors de la mise à jour:', error)
    alert('Une erreur est survenue')
  } finally {
    markingAsDelivered.value = false
  }
}

// Charger la commande quand l'ID change (immédiat au montage)
watch(() => route.params.id, () => {
  if (route.params.id) {
    loadOrder()
  }
}, { immediate: true })
</script>

