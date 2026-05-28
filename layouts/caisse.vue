<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header simple -->
    <header class="bg-black shadow-md sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <div class="flex items-center">
            <img
              src="/images/logo.jpeg"
              alt="Al Madina Boutique Logo"
              class="h-10 w-auto mr-3"
              @error="handleImageError"
            />
            <h1 class="text-xl font-bold text-white">
              Gestion de Caisse
            </h1>
          </div>
          <div class="flex items-center space-x-4">
            <div class="text-white text-sm">
              <span class="font-semibold">{{ authStore.user?.firstName }} {{ authStore.user?.lastName }}</span>
              <span class="text-gray-400 ml-2">(Gestionnaire)</span>
            </div>
            <button
              @click="handleLogout"
              class="px-4 py-2 rounded-lg font-semibold text-black transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 text-sm"
              style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
            >
              <span class="flex items-center">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Déconnexion
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Contenu principal -->
    <main class="flex-1">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
const authStore = useAuthStore()

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.style.display = 'none'
}

const handleLogout = async () => {
  authStore.logout()
  await navigateTo('/caisse/login')
}
</script>
