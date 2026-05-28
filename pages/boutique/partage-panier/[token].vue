<template>
  <div class="min-h-screen bg-white flex flex-col items-center justify-center px-4">
    <div v-if="loading" class="text-center">
      <svg class="animate-spin w-12 h-12 mx-auto text-[#DA9E19] mb-4" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      <p class="text-gray-600">Chargement du panier partagé...</p>
    </div>

    <div v-else-if="error" class="text-center max-w-md">
      <svg class="w-16 h-16 mx-auto text-red-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
      <h2 class="text-xl font-bold text-black mb-2">Lien invalide ou expiré</h2>
      <p class="text-gray-600 mb-6">{{ error }}</p>
      <NuxtLink
        to="/boutique/catalogue"
        class="inline-block px-6 py-3 rounded-lg font-semibold text-black"
        style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
      >
        Voir le catalogue
      </NuxtLink>
    </div>

    <div v-else class="text-center">
      <p class="text-gray-600">Redirection vers le panier...</p>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default'
})

const route = useRoute()
const loading = ref(true)
const error = ref<string | null>(null)

const config = useRuntimeConfig()
const { loadFromShare } = useCart()

onMounted(async () => {
  const tokenParam = route.params.token
  const token = Array.isArray(tokenParam) ? tokenParam[0] : (tokenParam as string)

  if (!token || typeof token !== 'string' || token.length < 2) {
    error.value = 'Lien de panier invalide (token manquant)'
    loading.value = false
    return
  }

  const apiBase = (config.public?.apiBase as string) || (typeof window !== 'undefined' ? window.location.origin : '')
  const url = `${apiBase.replace(/\/$/, '')}/api/carts/share/${encodeURIComponent(token)}`

  try {
    const response = await fetch(url)
    let data: any = {}
    try {
      data = await response.json()
    } catch {
      data = {}
    }

    if (!response.ok) {
      error.value = data.message || 'Ce lien de panier est invalide ou a expiré'
      loading.value = false
      return
    }

    if (!data.items || !Array.isArray(data.items)) {
      error.value = 'Format de panier invalide'
      loading.value = false
      return
    }

    loadFromShare(data.items, token)
    await nextTick()
    await navigateTo('/boutique/panier', { replace: true })
  } catch (e) {
    console.error('Erreur chargement panier partagé:', e)
    error.value = 'Impossible de charger le panier. Veuillez réessayer.'
  } finally {
    loading.value = false
  }
})
</script>
