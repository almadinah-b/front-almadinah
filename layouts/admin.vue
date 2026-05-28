<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex">
    <!-- Sidebar à gauche -->
    <aside class="w-72 bg-black shadow-2xl fixed left-0 top-0 h-full z-40 flex flex-col">
      <!-- Logo / Header -->
      <div class="p-6 border-b border-gray-700 bg-black">
        <div class="flex items-center justify-center mb-3">
          <img
            :src="logoPath"
            alt="Al Madina Boutique Logo"
            class="h-12 w-auto"
            @error="handleImageError"
          />
        </div>
        <h2 class="text-xl font-bold text-center text-white">
          Administration
        </h2>
      </div>

      <!-- Menu Navigation -->
      <nav class="flex-1 p-4 space-y-1 overflow-y-auto bg-black">
        <NuxtLink
          to="/admin"
          class="flex items-center px-4 py-3 rounded-xl transition-all duration-300 group"
          :class="isActive('/admin') 
            ? 'bg-gradient-to-r shadow-lg transform scale-105' 
            : 'text-white hover:bg-gray-800 hover:shadow-md'"
          :style="isActive('/admin') 
            ? 'background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%); color: #000000;' 
            : ''"
        >
          <div class="flex items-center justify-center w-10 h-10 rounded-lg mr-3 transition-all"
            :class="isActive('/admin') 
              ? 'bg-white bg-opacity-20' 
              : 'bg-gray-800 group-hover:bg-gray-700'"
          >
            <svg class="w-5 h-5" :class="isActive('/admin') ? 'text-black' : 'text-white'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <span class="font-semibold" :class="isActive('/admin') ? 'text-black' : 'text-white'">Tableau de bord</span>
        </NuxtLink>

        <NuxtLink
          to="/admin/produits"
          class="flex items-center px-4 py-3 rounded-xl transition-all duration-300 group"
          :class="isActive('/admin/produits') 
            ? 'bg-gradient-to-r shadow-lg transform scale-105' 
            : 'text-white hover:bg-gray-800 hover:shadow-md'"
          :style="isActive('/admin/produits') 
            ? 'background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%); color: #000000;' 
            : ''"
        >
          <div class="flex items-center justify-center w-10 h-10 rounded-lg mr-3 transition-all"
            :class="isActive('/admin/produits') 
              ? 'bg-white bg-opacity-20' 
              : 'bg-gray-800 group-hover:bg-gray-700'"
          >
            <svg class="w-5 h-5" :class="isActive('/admin/produits') ? 'text-black' : 'text-white'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
          <span class="font-semibold" :class="isActive('/admin/produits') ? 'text-black' : 'text-white'">Produit</span>
        </NuxtLink>

        <NuxtLink
          to="/admin/inventaire"
          class="flex items-center px-4 py-3 rounded-xl transition-all duration-300 group"
          :class="isActive('/admin/inventaire') 
            ? 'bg-gradient-to-r shadow-lg transform scale-105' 
            : 'text-white hover:bg-gray-800 hover:shadow-md'"
          :style="isActive('/admin/inventaire') 
            ? 'background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%); color: #000000;' 
            : ''"
        >
          <div class="flex items-center justify-center w-10 h-10 rounded-lg mr-3 transition-all"
            :class="isActive('/admin/inventaire') 
              ? 'bg-white bg-opacity-20' 
              : 'bg-gray-800 group-hover:bg-gray-700'"
          >
            <svg class="w-5 h-5" :class="isActive('/admin/inventaire') ? 'text-black' : 'text-white'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
          </div>
          <span class="font-semibold" :class="isActive('/admin/inventaire') ? 'text-black' : 'text-white'">Inventaire</span>
        </NuxtLink>

        <NuxtLink
          to="/admin/promos"
          class="flex items-center px-4 py-3 rounded-xl transition-all duration-300 group"
          :class="isActive('/admin/promos') 
            ? 'bg-gradient-to-r shadow-lg transform scale-105' 
            : 'text-white hover:bg-gray-800 hover:shadow-md'"
          :style="isActive('/admin/promos') 
            ? 'background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%); color: #000000;' 
            : ''"
        >
          <div class="flex items-center justify-center w-10 h-10 rounded-lg mr-3 transition-all"
            :class="isActive('/admin/promos') 
              ? 'bg-white bg-opacity-20' 
              : 'bg-gray-800 group-hover:bg-gray-700'"
          >
            <svg class="w-5 h-5" :class="isActive('/admin/promos') ? 'text-black' : 'text-white'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <span class="font-semibold" :class="isActive('/admin/promos') ? 'text-black' : 'text-white'">Promo</span>
        </NuxtLink>

        <NuxtLink
          to="/admin/commandes"
          class="flex items-center px-4 py-3 rounded-xl transition-all duration-300 group"
          :class="isActive('/admin/commandes') 
            ? 'bg-gradient-to-r shadow-lg transform scale-105' 
            : 'text-white hover:bg-gray-800 hover:shadow-md'"
          :style="isActive('/admin/commandes') 
            ? 'background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%); color: #000000;' 
            : ''"
        >
          <div class="flex items-center justify-center w-10 h-10 rounded-lg mr-3 transition-all"
            :class="isActive('/admin/commandes') 
              ? 'bg-white bg-opacity-20' 
              : 'bg-gray-800 group-hover:bg-gray-700'"
          >
            <svg class="w-5 h-5" :class="isActive('/admin/commandes') ? 'text-black' : 'text-white'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <span class="font-semibold" :class="isActive('/admin/commandes') ? 'text-black' : 'text-white'">Commande</span>
        </NuxtLink>

        <NuxtLink
          to="/admin/clients"
          class="flex items-center px-4 py-3 rounded-xl transition-all duration-300 group"
          :class="isActive('/admin/clients') 
            ? 'bg-gradient-to-r shadow-lg transform scale-105' 
            : 'text-white hover:bg-gray-800 hover:shadow-md'"
          :style="isActive('/admin/clients') 
            ? 'background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%); color: #000000;' 
            : ''"
        >
          <div class="flex items-center justify-center w-10 h-10 rounded-lg mr-3 transition-all"
            :class="isActive('/admin/clients') 
              ? 'bg-white bg-opacity-20' 
              : 'bg-gray-800 group-hover:bg-gray-700'"
          >
            <svg class="w-5 h-5" :class="isActive('/admin/clients') ? 'text-black' : 'text-white'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
          <span class="font-semibold" :class="isActive('/admin/clients') ? 'text-black' : 'text-white'">Client</span>
        </NuxtLink>

        <NuxtLink
          to="/admin/livreurs"
          class="flex items-center px-4 py-3 rounded-xl transition-all duration-300 group"
          :class="isActive('/admin/livreurs') 
            ? 'bg-gradient-to-r shadow-lg transform scale-105' 
            : 'text-white hover:bg-gray-800 hover:shadow-md'"
          :style="isActive('/admin/livreurs') 
            ? 'background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%); color: #000000;' 
            : ''"
        >
          <div class="flex items-center justify-center w-10 h-10 rounded-lg mr-3 transition-all"
            :class="isActive('/admin/livreurs') 
              ? 'bg-white bg-opacity-20' 
              : 'bg-gray-800 group-hover:bg-gray-700'"
          >
            <svg class="w-5 h-5" :class="isActive('/admin/livreurs') ? 'text-black' : 'text-white'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
          </div>
          <span class="font-semibold" :class="isActive('/admin/livreurs') ? 'text-black' : 'text-white'">Livraison</span>
        </NuxtLink>


        <!-- Lien Utilisateurs - visible uniquement pour les admins et super admins -->
        <NuxtLink
          v-if="authStore.isAdmin || authStore.isSuperAdmin"
          to="/admin/utilisateurs"
          class="flex items-center px-4 py-3 rounded-xl transition-all duration-300 group"
          :class="isActive('/admin/utilisateurs')
            ? 'bg-gradient-to-r shadow-lg transform scale-105'
            : 'text-white hover:bg-gray-800 hover:shadow-md'"
          :style="isActive('/admin/utilisateurs')
            ? 'background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%); color: #000000;'
            : ''"
        >
          <div class="flex items-center justify-center w-10 h-10 rounded-lg mr-3 transition-all"
            :class="isActive('/admin/utilisateurs')
              ? 'bg-white bg-opacity-20'
              : 'bg-gray-800 group-hover:bg-gray-700'"
          >
            <svg class="w-5 h-5" :class="isActive('/admin/utilisateurs') ? 'text-black' : 'text-white'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
          <span class="font-semibold" :class="isActive('/admin/utilisateurs') ? 'text-black' : 'text-white'">Utilisateurs</span>
        </NuxtLink>
      </nav>

      <!-- User Info / Logout -->
      <div class="p-4 border-t border-gray-700 bg-black">
        <div class="mb-3 px-2">
          <p class="text-sm font-semibold text-white">
            {{ authStore.user?.firstName }} {{ authStore.user?.lastName }}
          </p>
          <p class="text-xs text-gray-400 truncate">{{ authStore.user?.email }}</p>
        </div>
        <button
          @click="handleLogout"
          class="w-full flex items-center justify-center px-4 py-3 rounded-xl font-semibold text-black transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
        >
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Déconnexion
        </button>
      </div>
    </aside>

    <!-- Contenu principal -->
    <main class="flex-1 ml-72 min-h-screen">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
// @ts-ignore - useAuthStore and useRoute are auto-imported by Nuxt
const authStore = useAuthStore()
const route = useRoute()

// Import du logo depuis assets
const logoPath = new URL('~/assets/images/logo.jpeg', import.meta.url).href

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  console.error('Erreur de chargement du logo')
  // Afficher un placeholder au lieu de cacher l'image
  img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2ZmZiIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiMwMDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5MT0dPPC90ZXh0Pjwvc3ZnPg=='
}

const isActive = (path: string): boolean => {
  return route.path === path || route.path.startsWith(path + '/')
}

const handleLogout = () => {
  authStore.logout()
}
</script>


