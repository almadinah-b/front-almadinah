<template>
  <div class="min-h-screen bg-white">
    <!-- Header -->
    <Header :favorites-count="favoritesCount" />

    <!-- Contenu principal -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-4 sm:py-6 lg:py-8">
      <!-- Navigation breadcrumb -->
      <nav class="mb-4 sm:mb-6 lg:mb-8">
        <div class="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm font-normal overflow-x-auto">
          <NuxtLink to="/boutique" class="text-gray-500 hover:text-[#DA9E19] transition">
            Accueil
          </NuxtLink>
          <span class="text-gray-500">></span>
          <NuxtLink to="/boutique/catalogue" class="text-gray-500 hover:text-[#DA9E19] transition">
            Catalogue
          </NuxtLink>
          <span class="text-gray-500">></span>
          <span v-if="product" class="text-black">{{ product.name }}</span>
          <span v-else class="text-black">Produit</span>
        </div>
      </nav>

      <!-- Chargement -->
      <div v-if="loading" class="flex items-center justify-center py-20">
        <div class="text-gray-500">Chargement du produit...</div>
      </div>

      <!-- Produit non trouvé -->
      <div v-else-if="!product" class="flex items-center justify-center py-20">
        <div class="text-center">
          <h2 class="text-2xl font-bold text-gray-800 mb-4">Produit non trouvé</h2>
          <NuxtLink
            to="/boutique"
            class="inline-block px-6 py-3 rounded-lg font-normal text-black transition-all duration-300 shadow-md hover:shadow-lg"
            style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
          >
            Retour à l'accueil
          </NuxtLink>
        </div>
      </div>

      <!-- Détails du produit -->
      <div v-else class="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
        <!-- Images du produit -->
        <div class="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <!-- Vignettes à gauche (verticales sur desktop, horizontales sur mobile) - Images et Vidéos mélangées -->
          <div v-if="galleryItems.length > 0" class="flex flex-row sm:flex-col gap-2 sm:gap-4 overflow-x-auto sm:overflow-x-visible">
            <!-- Vignettes d'images et vidéos mélangées -->
            <button
              v-for="(item, index) in galleryItems"
              :key="item.type + '-' + index"
              @click="item.type === 'image' ? selectImage(item.url) : selectVideo(item.url)"
              class="bg-gray-100 rounded-lg overflow-hidden border-2 transition relative flex-shrink-0"
              :class="(item.type === 'image' && mainImage === item.url && !selectedVideo) || (item.type === 'video' && selectedVideo === item.url) ? 'border-[#DA9E19] w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24' : 'border-transparent w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20'"
            >
              <!-- Image -->
              <template v-if="item.type === 'image'">
                <img
                  :src="item.url"
                  :alt="`${product.name} - Image ${index + 1}`"
                  class="w-full h-full object-cover"
                  @error="handleImageError"
                />
                <!-- Filtre transparent blanc pour les vignettes non sélectionnées -->
                <div
                  v-if="mainImage !== item.url || selectedVideo"
                  class="absolute inset-0 bg-white bg-opacity-40"
                ></div>
              </template>
              <!-- Vidéo -->
              <template v-else>
                <div class="w-full h-full flex items-center justify-center bg-black bg-opacity-50 relative">
                  <svg class="w-8 h-8 text-white z-10" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                  <!-- Badge VIDÉO -->
                  <div class="absolute top-1 left-1 bg-black bg-opacity-60 text-white text-[8px] px-1 py-0.5 rounded z-10">
                    VIDÉO
                  </div>
                </div>
                <!-- Filtre transparent blanc pour les vignettes non sélectionnées -->
                <div
                  v-if="selectedVideo !== item.url"
                  class="absolute inset-0 bg-white bg-opacity-40"
                ></div>
              </template>
            </button>
          </div>

          <!-- Image principale ou vidéo -->
          <div class="flex-1 bg-gray-100 rounded-xl sm:rounded-2xl overflow-hidden">
            <!-- Afficher la vidéo si sélectionnée -->
            <div v-if="selectedVideo" class="w-full aspect-video">
              <iframe
                :src="getEmbedVideoUrl(selectedVideo)"
                class="w-full h-full"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen
              ></iframe>
            </div>
            <!-- Sinon afficher l'image -->
            <img
              v-else-if="mainImage"
              :src="mainImage"
              :alt="product.name"
              class="w-full h-auto object-cover aspect-square sm:aspect-auto sm:min-h-[300px] md:min-h-[400px]"
              @error="handleImageError"
            />
            <div v-else class="w-full aspect-square sm:min-h-[300px] md:min-h-[400px] bg-gray-300 flex items-center justify-center rounded-xl sm:rounded-2xl">
              <span class="text-gray-500 text-sm sm:text-base">Pas d'image</span>
            </div>
          </div>
        </div>

        <!-- Informations du produit -->
        <div class="space-y-6">
          <!-- Titre -->
          <h1 class="text-3xl font-bold text-black">{{ product.name }}</h1>

          <!-- Prix -->
          <div class="flex flex-wrap items-center gap-3 sm:gap-4">
            <span v-if="hasPromo" class="text-xl sm:text-2xl font-semibold text-[#DA9E19]">
              {{ formatPrice(promoPrice) }}
            </span>
            <span v-else class="text-xl sm:text-2xl font-semibold text-black">
              {{ formatPrice(product.price) }}
            </span>
            <span v-if="hasPromo" class="text-base sm:text-lg text-gray-500 line-through">
              {{ formatPrice(product.price) }}
            </span>
          </div>

          <!-- Description -->
          <div v-if="product.description" class="text-[#6C6C6C]">
            <p class="font-normal">{{ product.description }}</p>
          </div>

          <!-- Personnalisations / customisations -->
          <div
            v-if="Object.keys(customizationOptions).length"
            class="space-y-3 sm:space-y-4 pt-2 sm:pt-3 border-t border-gray-100 mt-3"
          >
            <h2 class="text-sm sm:text-base font-semibold text-black">
              Options de personnalisation
            </h2>
            <div
              v-for="(options, name) in customizationOptions"
              :key="name"
              class="space-y-1"
            >
              <label class="text-xs sm:text-sm font-medium text-gray-800">
                {{ name }}
                <span class="text-red-500">*</span>
              </label>
              <div class="flex flex-wrap gap-2 mt-1">
                <button
                  v-for="option in options"
                  :key="option"
                  type="button"
                  class="px-3 py-1.5 rounded-full border text-xs sm:text-sm transition flex items-center justify-center"
                  :class="
                    selectedCustomizations[name] === option
                      ? 'bg-black text-white border-black'
                      : 'bg-white text-gray-800 border-gray-300 hover:border-black'
                  "
                  @click="selectedCustomizations[name] = option"
                >
                  {{ option }}
                </button>
              </div>
            </div>
          </div>

          <!-- Actions -->
          <div class="space-y-3 sm:space-y-4 pt-2 sm:pt-4">
            <div class="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button
                @click="toggleFavorite(parseInt(productId))"
                class="flex-1 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg border-2 border-black bg-transparent text-black hover:bg-black hover:text-white transition font-normal flex items-center justify-center gap-2 text-sm sm:text-base"
                :class="isFavorite(parseInt(productId)) ? 'bg-black text-white' : ''"
              >
                <svg
                  class="w-4 h-4 sm:w-5 sm:h-5"
                  :fill="isFavorite(parseInt(productId)) ? 'currentColor' : 'none'"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <span class="hidden sm:inline">{{ isFavorite(parseInt(productId)) ? 'Retirer des favoris' : 'Ajouter aux favoris' }}</span>
                <span class="sm:hidden">{{ isFavorite(parseInt(productId)) ? 'Retirer' : 'Favoris' }}</span>
              </button>

              <button
                v-if="(product.stock || 0) > 0"
                @click="handleAddToCart"
                class="flex-1 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-normal text-sm sm:text-base text-black transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 relative overflow-hidden"
                :class="{ 'animate-bounce': addingToCart }"
                style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
              >
                <span :class="addingToCart ? 'opacity-0' : 'opacity-100'" class="flex items-center gap-2">
                  <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <span>Ajouter au panier</span>
                </span>
                <span v-if="addingToCart" class="absolute inset-0 flex items-center justify-center">
                  <svg class="animate-spin w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                </span>
              </button>
              <button
                v-else
                disabled
                class="flex-1 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-normal text-sm sm:text-base text-white bg-red-500 cursor-not-allowed opacity-75 flex items-center justify-center gap-2"
              >
                <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span>Rupture de stock</span>
              </button>
            </div>

            <!-- Informations supplémentaires -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              <!-- Livré -->
              <div class="flex items-center gap-2 sm:gap-3">
                <div class="bg-[#F6F6F6] rounded-lg p-2 sm:p-3 flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 sm:w-6 sm:h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div class="flex flex-col min-w-0">
                  <span class="text-xs sm:text-sm font-semibold text-black">Livré</span>
                  <span class="text-[10px] sm:text-xs text-gray-600">1-2 jours</span>
                </div>
              </div>

              <!-- En stocks / Rupture de stock -->
              <div class="flex items-center gap-2 sm:gap-3">
                <div class="rounded-lg p-2 sm:p-3 flex items-center justify-center flex-shrink-0" :class="(product.stock || 0) > 0 ? 'bg-[#F6F6F6]' : 'bg-red-50'">
                  <svg class="w-5 h-5 sm:w-6 sm:h-6" :class="(product.stock || 0) > 0 ? 'text-black' : 'text-red-600'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <div class="flex flex-col min-w-0">
                  <span class="text-xs sm:text-sm font-semibold" :class="(product.stock || 0) > 0 ? 'text-black' : 'text-red-600'">
                    {{ (product.stock || 0) > 0 ? 'En stocks' : 'Rupture de stock' }}
                  </span>
                  <span class="text-[10px] sm:text-xs" :class="(product.stock || 0) > 0 ? 'text-gray-600' : 'text-red-600'">
                    {{ (product.stock || 0) > 0 ? `${product.stock} unités` : 'Ce produit sera de nouveau disponible dans 2 semaines' }}
                  </span>
                </div>
              </div>

              <!-- Garantie -->
              <div class="flex items-center gap-2 sm:gap-3">
                <div class="bg-[#F6F6F6] rounded-lg p-2 sm:p-3 flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 sm:w-6 sm:h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div class="flex flex-col min-w-0">
                  <span class="text-xs sm:text-sm font-semibold text-black">Garantie</span>
                  <span class="text-[10px] sm:text-xs text-gray-600">Qualité Supérieure</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Section Avis -->
      <div class="mt-8 sm:mt-12 lg:mt-16">
        <h2 class="text-xl sm:text-2xl font-bold text-black mb-6 sm:mb-8">Avis sur le produit</h2>
        <div class="flex flex-col sm:flex-row gap-6 sm:gap-8">
          <!-- À gauche : Note moyenne -->
          <div class="bg-[#F6F6F6] rounded-lg p-4 sm:p-6 flex flex-col items-center flex-shrink-0 w-full sm:w-auto sm:min-w-[180px] md:min-w-[200px]">
            <div class="text-xl sm:text-2xl font-semibold text-black mb-1">{{ formattedAverageRating }}</div>
            <div class="text-xs sm:text-sm text-gray-600 mb-2">{{ totalReviews }} avis</div>
            <!-- Étoiles -->
            <div class="flex gap-0.5">
              <svg
                v-for="star in 5"
                :key="star"
                class="w-3 h-3"
                :class="star <= roundedAverageRating ? 'text-yellow-400' : 'text-gray-300'"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
          </div>

          <!-- À droite : Répartition des notes -->
          <div class="flex-1 space-y-4">
            <!-- Excellente (5 étoiles) -->
            <div class="flex items-center gap-4">
              <div class="flex items-center gap-1 min-w-[120px]">
                <span class="text-sm text-gray-700">Excellente</span>
                <div class="flex">
                  <svg v-for="n in 5" :key="n" class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
              </div>
              <div class="flex-1 bg-[#F6F6F6] rounded-full h-2">
                <div class="bg-[#DA9E19] h-2 rounded-full" :style="`width: ${ratingDistribution[5] || 0}%`"></div>
              </div>
              <span class="text-xs sm:text-sm text-gray-600 min-w-[35px] sm:min-w-[40px] text-right">{{ ratingDistribution[5] || 0 }}%</span>
            </div>

            <!-- Bonne (4 étoiles) -->
            <div class="flex items-center gap-2 sm:gap-4">
              <div class="flex items-center gap-1 min-w-[80px] sm:min-w-[120px]">
                <span class="text-xs sm:text-sm text-gray-700">Bonne</span>
                <div class="flex">
                  <svg v-for="n in 4" :key="n" class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
              </div>
              <div class="flex-1 bg-[#F6F6F6] rounded-full h-2">
                <div class="bg-[#DA9E19] h-2 rounded-full" :style="`width: ${ratingDistribution[4] || 0}%`"></div>
              </div>
              <span class="text-sm text-gray-600 min-w-[40px]">{{ ratingDistribution[4] || 0 }}%</span>
            </div>

            <!-- Moyenne (3 étoiles) -->
            <div class="flex items-center gap-4">
              <div class="flex items-center gap-1 min-w-[120px]">
                <span class="text-sm text-gray-700">Moyenne</span>
                <div class="flex">
                  <svg v-for="n in 3" :key="n" class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
              </div>
              <div class="flex-1 bg-[#F6F6F6] rounded-full h-2">
                <div class="bg-[#DA9E19] h-2 rounded-full" :style="`width: ${ratingDistribution[3] || 0}%`"></div>
              </div>
              <span class="text-xs sm:text-sm text-gray-600 min-w-[35px] sm:min-w-[40px] text-right">{{ ratingDistribution[3] || 0 }}%</span>
            </div>

            <!-- En dessous (2 étoiles) -->
            <div class="flex items-center gap-2 sm:gap-4">
              <div class="flex items-center gap-1 min-w-[80px] sm:min-w-[120px]">
                <span class="text-xs sm:text-sm text-gray-700">En dessous</span>
                <div class="flex">
                  <svg v-for="n in 2" :key="n" class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
              </div>
              <div class="flex-1 bg-[#F6F6F6] rounded-full h-2">
                <div class="bg-[#DA9E19] h-2 rounded-full" :style="`width: ${ratingDistribution[2] || 0}%`"></div>
              </div>
              <span class="text-sm text-gray-600 min-w-[40px]">{{ ratingDistribution[2] || 0 }}%</span>
            </div>

            <!-- Mauvaise (1 étoile) -->
            <div class="flex items-center gap-4">
              <div class="flex items-center gap-1 min-w-[120px]">
                <span class="text-sm text-gray-700">Mauvaise</span>
                <div class="flex">
                  <svg class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
              </div>
              <div class="flex-1 bg-[#F6F6F6] rounded-full h-2">
                <div class="bg-[#DA9E19] h-2 rounded-full" :style="`width: ${ratingDistribution[1] || 0}%`"></div>
              </div>
              <span class="text-xs sm:text-sm text-gray-600 min-w-[35px] sm:min-w-[40px] text-right">{{ ratingDistribution[1] || 0 }}%</span>
            </div>
          </div>
        </div>

        <!-- Formulaire pour laisser un avis -->
        <div class="mt-6 sm:mt-8">
          <h3 class="text-base sm:text-lg font-bold text-black mb-3 sm:mb-4">Laissez votre avis</h3>
          <div>
            <div class="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-3 sm:mb-4">
              <span class="text-xs sm:text-sm text-gray-700">Votre note :</span>
              <div class="flex gap-1">
                <button
                  v-for="star in 5"
                  :key="star"
                  @click="handleRatingClick(star)"
                  class="transition"
                  :disabled="!isCustomerAuthenticated"
                >
                  <svg
                    class="w-6 h-6"
                    :class="star <= userRating ? 'text-yellow-400' : 'text-gray-300'"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </button>
              </div>
            </div>
            <div class="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <textarea
                v-model="userComment"
                placeholder="Partagez votre expérience avec ce produit..."
                class="flex-1 px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:border-[#DA9E19] focus:outline-none resize-none text-sm sm:text-base"
                :class="!isCustomerAuthenticated ? 'opacity-50' : ''"
                rows="4"
                @focus="handleCommentFocus"
                @click="handleCommentFocus"
                @mousedown="handleCommentFocus"
              ></textarea>
              <button
                @click="handleSubmitComment"
                :disabled="submittingComment || (!isCustomerAuthenticated && !userComment.trim())"
                class="px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-normal text-sm sm:text-base text-black transition-all duration-300 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed self-start sm:self-auto"
                style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
              >
                {{ submittingComment ? 'Envoi...' : 'Valider' }}
              </button>
            </div>
          </div>
          <div v-if="!isCustomerAuthenticated" class="mt-4 p-4 bg-gray-100 rounded-lg">
            <p class="text-sm text-gray-600">Connectez-vous pour nous laisser votre avis</p>
          </div>
        </div>

        <!-- Liste des commentaires -->
        <div class="mt-12">
          <h3 class="text-xl font-bold text-black mb-6">Commentaires ({{ reviews.length }})</h3>
          <div v-if="reviews.length === 0" class="text-center py-8 text-gray-500">
            Aucun commentaire pour le moment
          </div>
          <div v-else class="space-y-4">
            <div
              v-for="review in reviews"
              :key="review.id"
              class="bg-[#F6F6F6] rounded-lg p-4 sm:p-6 relative"
            >
              <div class="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 sm:gap-0 mb-3">
                <div class="flex-1">
                  <!-- Nom du client -->
                  <h4 class="text-sm sm:text-base font-semibold text-black mb-2">
                    {{ review.user?.firstName }} {{ review.user?.lastName }}
                  </h4>
                  <!-- Note (étoiles) -->
                  <div class="flex gap-1 mb-3">
                    <svg
                      v-for="star in 5"
                      :key="star"
                      class="w-4 h-4"
                      :class="star <= review.rating ? 'text-yellow-400' : 'text-gray-300'"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                  <!-- Commentaire -->
                  <p v-if="review.comment" class="text-sm text-gray-700 font-normal">
                    {{ review.comment }}
                  </p>
                </div>
                <!-- Date à droite -->
                <div class="text-xs text-gray-500 ml-4 flex-shrink-0">
                  {{ formatDate(review.createdAt) }}
                </div>
              </div>
            </div>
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
const productId = route.params.id as string

const favoritesCount = ref(0)
const showLoginModal = ref(false)
const showRegisterModal = ref(false)
const addingToCart = ref(false)

type CustomizationOptionsObject = Record<string, string[]>

// Utiliser le composable useCart
const { addToCart, cartCount } = useCart()
const favoriteProductIds = ref<Set<number>>(new Set())

// Utiliser le store d'authentification client
const customerAuthStore = useCustomerAuthStore()
const isCustomerAuthenticated = computed(() => customerAuthStore.isAuthenticated)
const product = ref<any>(null)
const loading = ref(true)
const mainImage = ref<string | null>(null)
const productImages = ref<string[]>([])
const displayImages = ref<string[]>([])
const productVideos = ref<string[]>([])
const selectedVideo = ref<string | null>(null)

// Personnalisations
const customizationOptions = computed<CustomizationOptionsObject>(() => {
  const co = (product.value as any)?.customizationOptions
  if (co && typeof co === 'object' && !Array.isArray(co)) {
    return co as CustomizationOptionsObject
  }
  return {}
})

const selectedCustomizations = ref<Record<string, string>>({})

// Liste unifiée des images et vidéos pour la galerie
const galleryItems = computed(() => {
  const items: Array<{ type: 'image' | 'video'; url: string }> = []
  
  // Ajouter toutes les images
  productImages.value.forEach(img => {
    items.push({ type: 'image', url: img })
  })
  
  // Ajouter toutes les vidéos
  productVideos.value.forEach(video => {
    items.push({ type: 'video', url: video })
  })
  
  return items
})

const hasPromo = ref(false)
const promoPrice = ref(0)
const averageRating = ref(0)
const totalReviews = ref(0)
const ratingDistribution = ref<{ [key: number]: number }>({ 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 })
const userRating = ref(0)
const userComment = ref('')
const submittingReview = ref(false)
const submittingComment = ref(false)
const submittingRating = ref(false)
const reviews = ref<any[]>([])

// Utiliser le store d'authentification client (déjà défini plus haut)
// isAuthenticated est maintenant isCustomerAuthenticated

// @ts-ignore - useApi is auto-imported by Nuxt
const { apiBase } = useApi()

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.style.display = 'none'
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

const formatDate = (date: string | Date) => {
  const d = new Date(date)
  return d.toLocaleDateString('fr-FR', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })
}

// Sélectionner une image
const selectImage = (image: string) => {
  mainImage.value = image
  selectedVideo.value = null
}

// Sélectionner une vidéo
const selectVideo = (video: string) => {
  selectedVideo.value = video
  mainImage.value = null
}

// Convertir une URL de vidéo en URL embed (YouTube, Vimeo, etc.)
const getEmbedVideoUrl = (url: string): string => {
  if (!url) return ''
  
  // YouTube
  if (url.includes('youtube.com/watch') || url.includes('youtu.be/')) {
    const youtubeRegex = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/
    const match = url.match(youtubeRegex)
    if (match && match[1]) {
      return `https://www.youtube.com/embed/${match[1]}`
    }
  }
  
  // Vimeo
  if (url.includes('vimeo.com/')) {
    const vimeoRegex = /vimeo\.com\/(\d+)/
    const match = url.match(vimeoRegex)
    if (match && match[1]) {
      return `https://player.vimeo.com/video/${match[1]}`
    }
  }
  
  // Si c'est déjà une URL embed, la retourner telle quelle
  if (url.includes('youtube.com/embed') || url.includes('vimeo.com/video') || url.includes('player.vimeo.com')) {
    return url
  }
  
  // Par défaut, retourner l'URL telle quelle
  return url
}

// Computed properties pour les avis
const formattedAverageRating = computed(() => {
  return averageRating.value ? averageRating.value.toFixed(1) : '0.0'
})

const roundedAverageRating = computed(() => {
  return Math.round(averageRating.value || 0)
})

// Charger le produit
const loadProduct = async () => {
  try {
    loading.value = true
    const response = await fetch(`${apiBase}/api/products/public/${productId}`)
    if (response.ok) {
      const data = await response.json()
      product.value = data

      // Charger les images
      if (data.images && data.images.length > 0) {
        productImages.value = data.images.map((img: any) => img.url || img)
        mainImage.value = productImages.value[0] || null
      } else {
        productImages.value = []
        mainImage.value = null
      }

      // Charger les vidéos
      if (data.videos && data.videos.length > 0) {
        productVideos.value = data.videos.map((video: any) => typeof video === 'string' ? video : video.url)
      } else {
        productVideos.value = []
      }

      // Vérifier les promotions
      if (data.promotions && data.promotions.length > 0) {
        const now = new Date()
        const activePromo = data.promotions.find((p: any) => {
          const startDate = new Date(p.promotion.startDate)
          const endDate = new Date(p.promotion.endDate)
          return now >= startDate && now <= endDate && p.promotion.isActive
        })

        if (activePromo) {
          hasPromo.value = true
          const promo = activePromo.promotion
          const originalPrice = typeof data.price === 'string' ? parseFloat(data.price) : data.price

          if (promo.type === 'PERCENTAGE') {
            promoPrice.value = originalPrice * (1 - promo.value / 100)
          } else if (promo.type === 'FIXED') {
            promoPrice.value = Math.max(0, originalPrice - promo.value)
          }
        }
      }

      // Charger les avis
      if (data.reviews && data.reviews.length > 0) {
        // Filtrer uniquement les avis approuvés
        const approvedReviews = data.reviews.filter((review: any) => review.isApproved)
        reviews.value = approvedReviews
        
        totalReviews.value = approvedReviews.length
        if (totalReviews.value > 0) {
          const sum = approvedReviews.reduce((acc: number, review: any) => acc + (review.rating || 0), 0)
          averageRating.value = sum / totalReviews.value
          
          // Calculer la distribution
          const distribution: { [key: number]: number } = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
          approvedReviews.forEach((review: any) => {
            const rating = Math.round(review.rating || 0)
            if (rating >= 1 && rating <= 5) {
              distribution[rating] = (distribution[rating] || 0) + 1
            }
          })
          
          // Convertir en pourcentages
          Object.keys(distribution).forEach((key) => {
            const rating = parseInt(key)
            const count = distribution[rating] || 0
            ratingDistribution.value[rating] = totalReviews.value > 0 
              ? Math.round((count / totalReviews.value) * 100) 
              : 0
          })
        } else {
          averageRating.value = 0
          ratingDistribution.value = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
        }
      } else {
        // Valeurs par défaut
        reviews.value = []
        totalReviews.value = 0
        averageRating.value = 0
        ratingDistribution.value = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
      }
    }
  } catch (error) {
    console.error('Erreur lors du chargement du produit:', error)
  } finally {
    loading.value = false
  }
}

// Enregistrer la note lorsqu'on clique sur une étoile
const handleRatingClick = async (rating: number) => {
  if (!customerAuthStore.isAuthenticated) {
    showLoginModal.value = true
    return
  }

  userRating.value = rating

  try {
    submittingRating.value = true
    const token = customerAuthStore.token || ''
    
    if (!token) {
      alert('Vous devez être connecté pour noter')
      showLoginModal.value = true
      return
    }

    const response = await fetch(`${apiBase}/api/reviews/rating`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        productId: parseInt(productId),
        rating: rating
      })
    })

    if (response.ok) {
      // Recharger le produit pour mettre à jour les avis
      await loadProduct()
    } else {
      const error = await response.json()
      console.error('Erreur lors de l\'enregistrement de la note:', error)
    }
  } catch (error) {
    console.error('Erreur lors de l\'enregistrement de la note:', error)
  } finally {
    submittingRating.value = false
  }
}

// Gérer le focus/clic sur le textarea de commentaire
const handleCommentFocus = (event?: Event) => {
  if (!customerAuthStore.isAuthenticated) {
    event?.preventDefault()
    event?.stopPropagation()
    showLoginModal.value = true
    // Empêcher la saisie si non connecté
    setTimeout(() => {
      const textarea = event?.target as HTMLTextAreaElement
      if (textarea && !customerAuthStore.isAuthenticated) {
        textarea.blur()
        userComment.value = ''
      }
    }, 100)
  }
}

// Gérer le clic sur le bouton Valider
const handleSubmitComment = () => {
  if (!customerAuthStore.isAuthenticated) {
    showLoginModal.value = true
    return
  }
  submitComment()
}

// Vérifier l'authentification du client via le store
const checkCustomerAuth = async () => {
  await customerAuthStore.checkAuth()
  if (customerAuthStore.isAuthenticated) {
    await loadFavorites()
  }
}

// Charger les favoris
const loadFavorites = async () => {
  if (!customerAuthStore.isAuthenticated || !customerAuthStore.token) return

  try {
    const response = await fetch(`${apiBase}/api/favorites`, {
      headers: {
        'Authorization': `Bearer ${customerAuthStore.token}`,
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
  if (!customerAuthStore.isAuthenticated) {
    showLoginModal.value = true
    return
  }

  try {
    if (!customerAuthStore.token) {
      showLoginModal.value = true
      return
    }

    if (isFavorite(productId)) {
      // Retirer des favoris
      const response = await fetch(`${apiBase}/api/favorites/${productId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${customerAuthStore.token}`,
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
          'Authorization': `Bearer ${customerAuthStore.token}`,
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
  // Le store est déjà mis à jour par LoginModal
  await loadFavorites()
  // Recharger les données utilisateur après connexion
  await loadUserReview()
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
  // Le store est déjà mis à jour par RegisterModal
  await loadFavorites()
  // Recharger les données utilisateur après inscription
  await loadUserReview()
}

// Ajouter au panier avec animation
const handleAddToCart = async () => {
  if (!product.value) return

  // Vérifier le stock
  if ((product.value.stock || 0) <= 0) {
    alert('Ce produit est en rupture de stock.')
    return
  }

  // Si des personnalisations sont disponibles, vérifier que l'utilisateur a choisi une option pour chacune
  const options = customizationOptions.value
  const optionNames = Object.keys(options)

  if (optionNames.length > 0) {
    const missing = optionNames.filter((name) => !selectedCustomizations.value[name])
    if (missing.length > 0) {
      alert(
        'Veuillez choisir une option pour : ' +
          missing.join(', '),
      )
      return
    }
  }

  addingToCart.value = true

  // Inclure les personnalisations choisies dans le produit ajouté au panier
  const productToAdd = {
    ...product.value,
    selectedCustomizations:
      Object.keys(selectedCustomizations.value).length > 0
        ? { ...selectedCustomizations.value }
        : undefined,
  }

  // Animation d'ajout
  addToCart(productToAdd, 1)

  // Réinitialiser l'état après l'animation
  setTimeout(() => {
    addingToCart.value = false
  }, 600)
}

// Soumettre le commentaire
const submitComment = async () => {
  if (!customerAuthStore.isAuthenticated) {
    showLoginModal.value = true
    return
  }
  
  if (!userComment.value.trim()) {
    return
  }

  try {
    submittingComment.value = true
    const token = customerAuthStore.token || ''
    
    if (!token) {
      alert('Vous devez être connecté pour laisser un commentaire')
      return
    }

    const response = await fetch(`${apiBase}/api/reviews/comment`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        productId: parseInt(productId),
        comment: userComment.value.trim()
      })
    })

    if (response.ok) {
      // Recharger le produit pour mettre à jour les avis
      await loadProduct()
      // Réinitialiser le commentaire
      userComment.value = ''
      alert('Votre commentaire a été publié avec succès !')
    } else {
      const error = await response.json()
      alert(error.message || 'Erreur lors de la publication de votre commentaire')
    }
  } catch (error) {
    console.error('Erreur lors de la soumission du commentaire:', error)
    alert('Erreur lors de la publication de votre commentaire')
  } finally {
    submittingComment.value = false
  }
}

// Charger l'avis de l'utilisateur actuel
const loadUserReview = async () => {
  if (!customerAuthStore.isAuthenticated) {
    return
  }

  try {
    const token = customerAuthStore.token || ''
    if (!token) {
      return
    }

    const response = await fetch(`${apiBase}/api/reviews/product/${productId}/user`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })

    if (response.ok) {
      const userReview = await response.json()
      if (userReview) {
        userRating.value = userReview.rating || 0
        userComment.value = userReview.comment || ''
      }
    }
  } catch (error) {
    console.error('Erreur lors du chargement de l\'avis utilisateur:', error)
  }
}

onMounted(async () => {
  await checkCustomerAuth()
  await loadProduct()
  await loadUserReview()
})
</script>

