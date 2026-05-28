<template>
  <div class="p-8">
    <div class="bg-black rounded-2xl shadow-xl p-6 mb-2">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-lg font-bold text-white mb-1">Caisse #{{ cashRegisterId }}</h1>
          <p class="text-white text-opacity-80 text-xs">Détails de la caisse</p>
        </div>
        <NuxtLink to="/caisse" class="px-4 py-2 text-sm font-semibold text-white bg-gray-700 hover:bg-gray-600 rounded-lg transition">← Retour</NuxtLink>
      </div>
    </div>
    <div class="text-center py-12 text-gray-500">Page en cours de développement</div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'caisse',
  middleware: 'manager-caisse-auth'
})

const route = useRoute()
const cashRegisterId = computed(() => parseInt(route.params.id as string))
</script>