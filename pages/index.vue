<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50">
    <div class="text-center">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-[#DA9E19] mx-auto mb-4"></div>
      <p class="text-gray-600">Redirection en cours...</p>
    </div>
  </div>
</template>

<script setup lang="ts">
// Redirection vers /boutique
// @ts-ignore - navigateTo is auto-imported by Nuxt
await navigateTo('/boutique', { replace: true })
</script>
