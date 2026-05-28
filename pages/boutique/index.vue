<template>
  <div class="min-h-screen bg-white">
    <!-- Header -->
    <Header :favorites-count="favoritesCount" />

    <!-- Hero Section -->
    <section class="bg-black w-full py-8 sm:py-12 lg:py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
          <!-- Contenu à gauche -->
          <div class="text-white text-center lg:text-left">
            <span class="text-sm sm:text-md text-white mb-4 sm:mb-6 lg:mb-8 text-bold font-semibold block">
              A ne pas rater... 
            </span>
            <h2 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 font-thin text-white">
              Box Spéciale Ramadan
            </h2>
            <p class="text-base sm:text-lg lg:text-xl text-gray-300 mb-6 sm:mb-8 font-normal">
              Découvrez notre collection exclusive de produits de qualité
            </p>
            <NuxtLink to="/boutique/catalogue" class="inline-block">
              <button
                class="px-6 sm:px-8 py-2 sm:py-3 rounded-lg text-sm sm:text-base font-semibold text-black transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
              >
                Achetez Maintenant
              </button>
            </NuxtLink>
          </div>

          <!-- Image père noël à droite -->
          <div class="flex justify-center lg:justify-end order-first lg:order-last">
            <img
              src="/assets/images/affiche.png"
              alt="Père Noël"
              class="h-48 sm:h-64 md:h-80 lg:h-96 w-auto object-contain"
              @error="handleImageError"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Deux blocs côte à côte -->
    <section class="w-full overflow-hidden">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-0 w-full">
        <!-- Bloc 1 : Slider de bannières de promos -->
        <div class="bg-white shadow-lg overflow-hidden w-full">
          <div v-if="loadingPromos" class="w-full h-64 flex items-center justify-center text-gray-500">
            Chargement des promotions...
          </div>
          <div v-else-if="promotions.length === 0" class="w-full h-64 flex items-center justify-center text-white bg-black">
            Aucune promotion pour le moment
          </div>
          <div v-else class="relative w-full h-64">
            <div
              v-for="(promo, index) in promotions"
              :key="promo.id"
              v-show="currentPromoIndex === index"
              class="absolute inset-0 transition-opacity duration-500"
              :class="currentPromoIndex === index ? 'opacity-100' : 'opacity-0'"
            >
              <div class="relative w-full h-full">
                <img
                  v-if="promo.banniere"
                  :src="promo.banniere"
                  :alt="promo.name"
                  loading="lazy"
                  class="w-full h-full object-cover"
                  @error="handleImageError"
                />
                <div v-else class="w-full h-full bg-gradient-to-r from-[#DA9E19] to-[#FFD245]"></div>
                <!-- Filtre transparent noir -->
                <div class="absolute inset-0 bg-black bg-opacity-40"></div>
                <!-- Titre de la promo par-dessus -->
                <div class="absolute inset-0 flex items-center justify-center">
                  <h3 class="text-2xl font-bold text-white text-center px-4">{{ promo.name }}</h3>
                </div>
              </div>
            </div>
            <!-- Indicateurs -->
            <div v-if="promotions.length > 1" class="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              <button
                v-for="(promo, index) in promotions"
                :key="promo.id"
                @click="currentPromoIndex = index"
                class="w-2 h-2 rounded-full transition-all"
                :class="currentPromoIndex === index ? 'bg-white w-6' : 'bg-white/50'"
              />
            </div>
          </div>
          
          <!-- Deuxième ligne : deux blocs carrés -->
          <div class="grid grid-cols-1 sm:grid-cols-2 w-full">
            <!-- Bloc 1 : Dégradé doré du haut vers le bas -->
            <div class="bg-gradient-to-b from-[#DA9E19] via-[#DBB536] to-[#FFD245] flex items-center justify-center h-48 sm:h-56 lg:h-64 p-4 sm:p-6">
              <div class="text-center text-white">
                <h3 class="text-lg sm:text-xl lg:text-2xl font-bold mb-2 sm:mb-4">Des produits 100% 
                  Personnalisables</h3>
                <p class="text-xs sm:text-sm">Créez des produits uniques, faits pour vous.Personnalisez chaque détail en quelques clics et commandez facilement en ligne. Qualité, rapidité et satisfaction garanties.</p>
              </div>
            </div>
            
            <!-- Bloc 2 : Noir -->
            <div class="bg-black flex items-center justify-center h-48 sm:h-56 lg:h-64 p-4 sm:p-6">
              <div class="text-center text-white">
                <h3 class="text-lg sm:text-xl lg:text-2xl font-bold mb-2 sm:mb-4">Al Madinah plus de 1000 produits disponibles</h3>
                <p class="text-xs sm:text-sm">Découvrez une large sélection de produits soigneusement choisis pour répondre à tous vos besoins, au meilleur rapport qualité-prix.</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Bloc 2 : Produit phare -->
        <div class="bg-black shadow-lg overflow-hidden w-full h-64 sm:h-80 lg:h-[512px]">
          <div v-if="loadingFeatured" class="w-full h-full flex items-center justify-center text-gray-500">
            Chargement des produits phares...
          </div>
          <div v-else-if="featuredProducts.length > 0 && getCurrentFeaturedProduct()" class="relative w-full h-full">
            <Transition name="fade" mode="out-in">
              <div :key="currentFeaturedIndex" class="relative w-full h-full">
                <img
                  v-if="getCurrentFeaturedImage()"
                  :src="getCurrentFeaturedImage()"
                  :alt="getCurrentFeaturedProduct().name"
                  loading="lazy"
                  class="w-full h-full object-cover"
                  style="padding: 0; margin: 0; display: block;"
                  @error="handleImageError"
                />
                <div v-else class="w-full h-full bg-gradient-to-br from-[#DA9E19] via-[#DBB536] to-[#FFD245]"></div>
                <!-- Filtre transparent noir -->
                <div class="absolute inset-0 bg-black bg-opacity-40"></div>
                <!-- Contenu par-dessus -->
                <div class="absolute inset-0 flex flex-col items-center justify-center px-4 sm:px-6">
                  <h3 class="text-lg sm:text-xl lg:text-2xl font-bold text-white text-center mb-2">{{ getCurrentFeaturedProduct().name }}</h3>
                  <p class="text-xs sm:text-sm text-white text-center mb-4 sm:mb-6 max-w-md line-clamp-2">{{ getCurrentFeaturedProduct().description || 'Produit phare' }}</p>
                  <button
                    v-if="(getCurrentFeaturedProduct().stock || 0) > 0"
                    @click.stop="handleAddToCart(getCurrentFeaturedProduct())"
                    :data-product-id="getCurrentFeaturedProduct().id"
                    class="px-6 py-3 rounded-lg font-normal text-black transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                    style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
                  >
                  <span :class="addingToCart === getCurrentFeaturedProduct().id ? 'opacity-0' : 'opacity-100'" class="flex items-center gap-2">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    Ajouter au panier
                  </span>
                  <span v-if="addingToCart === getCurrentFeaturedProduct().id" class="absolute inset-0 flex items-center justify-center">
                    <svg class="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  </span>
                  </button>
                  <button
                    v-else
                    disabled
                    class="px-6 py-3 rounded-lg font-normal text-white transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-not-allowed"
                    style="background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);"
                    title="Rupture de stock"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    Rupture de stock
                  </button>
                </div>
              </div>
            </Transition>
          </div>
          <div v-else class="w-full h-full bg-gradient-to-br from-[#DA9E19] via-[#DBB536] to-[#FFD245] flex items-center justify-center">
            <p class="text-white text-base sm:text-lg lg:text-xl font-semibold px-4 text-center">Aucun produit phare</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Tabbar avec catégories -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-6 sm:py-8">
      <div class="bg-white overflow-hidden relative">
        <!-- Bouton flèche gauche -->
        <button
          @click="scrollCategories('left')"
          class="absolute left-2 sm:left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white/90 hover:bg-white rounded-full p-1.5 sm:p-2 shadow-lg transition-all"
          :class="categoryScrollLeft <= 5 ? 'opacity-50 cursor-not-allowed' : ''"
          :disabled="categoryScrollLeft <= 5"
        >
          <svg class="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <!-- Liste des catégories -->
        <div
          ref="categoriesContainer"
          class="flex space-x-1 overflow-x-scroll scroll-smooth categories-scroll"
          style="scrollbar-width: none; -ms-overflow-style: none;"
          @scroll="updateCategoryScrollButtons"
        >
          <button
            v-for="category in categories"
            :key="category.id"
            @click="selectedCategoryId = category.id"
            class="px-6 py-4 text-sm font-normal transition-colors relative whitespace-nowrap flex-shrink-0"
            :class="selectedCategoryId === category.id ? 'text-black' : 'text-[#8B8B8B]'"
          >
            {{ category.name }}
            <span
              v-if="selectedCategoryId === category.id"
              class="absolute bottom-0 left-0 right-0 h-0.5 bg-black"
            ></span>
          </button>
        </div>

        <!-- Bouton flèche droite -->
        <button
          @click="scrollCategories('right')"
          class="absolute right-2 sm:right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white/90 hover:bg-white rounded-full p-1.5 sm:p-2 shadow-lg transition-all"
          :class="canScrollCategoriesRight ? '' : 'opacity-50 cursor-not-allowed'"
          :disabled="!canScrollCategoriesRight"
        >
          <svg class="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <!-- Grille de produits -->
      <div v-if="loadingProducts" class="mt-8 text-center text-gray-500">
        Chargement des produits...
      </div>
      <div v-else-if="products.length === 0" class="mt-8 text-center text-gray-500">
        Aucun produit dans cette catégorie
      </div>
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mt-6 sm:mt-8">
        <div
          v-for="product in products"
          :key="product.id"
          class="bg-[#F6F6F6] rounded-lg p-4"
        >
          <!-- Icône favoris -->
          <div class="flex justify-end mb-2">
            <button
              @click.stop="toggleFavorite(product.id)"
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

          <!-- Photo du produit (cliquable) -->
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

          <!-- Prix du produit (gère les promotions) -->
          <div class="text-center mb-4">
            <!-- Avec promotion -->
            <div v-if="product.promotions && product.promotions.length > 0 && getPromoPrice(product) !== product.price">
              <span class="text-sm text-gray-500 line-through mr-2">
                {{ formatPrice(product.price) }}
              </span>
              <span class="text-lg font-bold text-[#DA9E19]">
                {{ formatPrice(getPromoPrice(product)) }}
              </span>
            </div>
            <!-- Sans promotion -->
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
    </section>

    <!-- Slider de promotions en grand -->
    <section class="w-full bg-[#F6F6F6] py-8 overflow-hidden">
      <div v-if="loadingPromos" class="w-full h-64 sm:h-80 lg:h-96 flex items-center justify-center text-gray-500">
        Chargement des promotions...
      </div>
      <div v-else-if="promotions.length === 0" class="w-full h-64 sm:h-80 lg:h-96 flex items-center justify-center text-gray-500">
        Aucune promotion pour le moment
      </div>
      <div v-else class="relative w-full h-64 sm:h-80 lg:h-96">
        <div
          v-for="(promo, index) in promotions"
          :key="promo.id"
          v-show="currentPromoIndex === index"
          class="absolute inset-0 transition-opacity duration-500"
          :class="currentPromoIndex === index ? 'opacity-100' : 'opacity-0'"
        >
          <div class="relative w-full h-full">
                <img
                  v-if="promo.banniere"
                  :src="promo.banniere"
                  :alt="promo.name"
                  loading="lazy"
                  class="w-full h-full object-cover"
                  @error="handleImageError"
                />
            <div v-else class="w-full h-full bg-gradient-to-r from-[#DA9E19] to-[#FFD245]"></div>
              <!-- Filtre transparent noir -->
              <div class="absolute inset-0 bg-black bg-opacity-40"></div>
              <!-- Titre et description de la promo par-dessus -->
              <div class="absolute inset-0 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
                <h3 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white text-center mb-3 sm:mb-4">{{ promo.name }}</h3>
                <p class="text-sm sm:text-base md:text-lg text-white text-center max-w-2xl line-clamp-2 sm:line-clamp-none">{{ promo.description }}</p>
              </div>
          </div>
        </div>
        <!-- Indicateurs -->
        <div v-if="promotions.length > 1" class="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          <button
            v-for="(promo, index) in promotions"
            :key="promo.id"
            @click="currentPromoIndex = index"
            class="w-2 h-2 rounded-full transition-all"
            :class="currentPromoIndex === index ? 'bg-white w-6' : 'bg-white/50'"
          />
        </div>
      </div>
    </section>

    <!-- Bloc noir avec produits en promotion -->
    <section class="w-full bg-black py-8 sm:py-12 overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <h2 class="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-6 sm:mb-8 text-center px-4">Produits en promotion</h2>
        <div v-if="loadingPromoProducts" class="flex gap-6 overflow-hidden">
          <div v-for="n in 4" :key="n" class="bg-white rounded-lg p-4 flex-shrink-0 w-64 animate-pulse">
            <div class="h-48 bg-[#F6F6F6] rounded-lg mb-4"></div>
            <div class="h-4 bg-[#F6F6F6] rounded mb-2"></div>
            <div class="h-8 bg-[#F6F6F6] rounded"></div>
          </div>
        </div>
        <div v-else-if="promoProducts.length === 0" class="text-center text-white py-12">
          Aucun produit en promotion pour le moment
        </div>
        <div v-else class="relative">
          <!-- Bouton flèche gauche -->
          <button
            @click="scrollPromoProducts('left')"
            class="absolute left-2 sm:left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white/90 hover:bg-white rounded-full p-1.5 sm:p-2 shadow-lg transition-all"
            :class="promoScrollLeft <= 5 ? 'opacity-50 cursor-not-allowed' : ''"
            :disabled="promoScrollLeft <= 5"
          >
            <svg class="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <!-- Liste horizontale -->
          <div
            ref="promoProductsContainer"
            class="flex gap-6 overflow-x-scroll scroll-smooth promo-scroll"
            style="scrollbar-width: none; -ms-overflow-style: none;"
            @scroll="updatePromoScrollButtons"
          >
            <div
              v-for="product in promoProducts"
              :key="product.id"
              class="bg-white rounded-lg p-4 flex-shrink-0 w-64"
            >
              <!-- Icône favoris -->
              <div class="flex justify-end mb-2">
                <button
                  @click.stop="toggleFavorite(product.id)"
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

              <!-- Photo du produit (cliquable) -->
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

              <!-- Prix -->
              <div class="flex items-center justify-center gap-2 mb-4">
                <span class="text-sm text-gray-500 line-through">{{ formatPrice(product.price) }}</span>
                <span class="text-lg font-bold text-[#DA9E19]">{{ formatPrice(getPromoPrice(product)) }}</span>
              </div>

            <!-- Bouton Ajouter au panier -->
            <button
              @click.stop="handleAddToCart(product)"
              class="w-full py-2 rounded-lg font-normal text-sm text-black transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 relative overflow-hidden"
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
            </div>
          </div>

          <!-- Bouton flèche droite -->
          <button
            @click="scrollPromoProducts('right')"
            class="absolute right-2 sm:right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white/90 hover:bg-white rounded-full p-1.5 sm:p-2 shadow-lg transition-all"
            :class="canScrollRight ? '' : 'opacity-50 cursor-not-allowed'"
            :disabled="!canScrollRight"
          >
            <svg class="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>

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

<style scoped>
/* Transition fade in/out pour les produits phares */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 1s ease-in-out;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.fade-enter-to,
.fade-leave-from {
  opacity: 1;
}

/* Cacher la scrollbar pour le conteneur des produits en promotion */
.promo-scroll::-webkit-scrollbar {
  display: none;
}

/* Cacher la scrollbar pour le conteneur des catégories */
.categories-scroll::-webkit-scrollbar {
  display: none;
}
</style>

<script setup lang="ts">
// @ts-ignore - definePageMeta is auto-imported by Nuxt
definePageMeta({
  layout: 'default'
})

const searchQuery = ref('')
const favoritesCount = ref(0)
const showLoginModal = ref(false)
const showRegisterModal = ref(false)
const addingToCart = ref<number | null>(null)

// Utiliser le composable useCart
const { addToCart, cartCount } = useCart()
const favoriteProductIds = ref<Set<number>>(new Set())
// Utiliser le store d'authentification client
const customerAuthStore = useCustomerAuthStore()
const isCustomerAuthenticated = computed(() => customerAuthStore.isAuthenticated)
const promotions = ref<any[]>([])
const featuredProducts = ref<any[]>([])
const currentFeaturedIndex = ref(0)
const loadingPromos = ref(true)
const loadingFeatured = ref(true)
let featuredInterval: NodeJS.Timeout | null = null
const currentPromoIndex = ref(0)
const categories = ref<any[]>([])
const loadingCategories = ref(true)
const selectedCategoryId = ref<number | null>(null)
const products = ref<any[]>([])
const loadingProducts = ref(false)
const promoProducts = ref<any[]>([])
const loadingPromoProducts = ref(false)
const promoProductsContainer = ref<HTMLElement | null>(null)
const promoScrollLeft = ref(0)
const canScrollRight = ref(true)
const categoriesContainer = ref<HTMLElement | null>(null)
const categoryScrollLeft = ref(0)
const canScrollCategoriesRight = ref(true)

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

// Charger les promotions
const loadPromotions = async () => {
  try {
    loadingPromos.value = true
    const response = await fetch(`${apiBase}/api/promotions/public/active`)
    if (response.ok) {
      const data = await response.json()
      promotions.value = data.filter((p: any) => {
        const now = new Date()
        const startDate = new Date(p.startDate)
        const endDate = new Date(p.endDate)
        return now >= startDate && now <= endDate
      })
      
      // Auto-slider si plusieurs promotions
      if (promotions.value.length > 1) {
        setInterval(() => {
          currentPromoIndex.value = (currentPromoIndex.value + 1) % promotions.value.length
        }, 5000)
      }
    }
  } catch (error) {
    console.error('Erreur lors du chargement des promotions:', error)
  } finally {
    loadingPromos.value = false
  }
}

// Obtenir le produit phare actuel
const getCurrentFeaturedProduct = () => {
  if (featuredProducts.value.length === 0) return null
  return featuredProducts.value[currentFeaturedIndex.value]
}

// Obtenir l'image du produit phare actuel
const getCurrentFeaturedImage = () => {
  const product = getCurrentFeaturedProduct()
  if (!product) return null
  if (product.images && product.images.length > 0) {
    return product.images[0].url || product.images[0]
  }
  return null
}

// Charger tous les produits phares
const loadFeaturedProduct = async () => {
  try {
    loadingFeatured.value = true
    const response = await fetch(`${apiBase}/api/products/public/featured`)
    if (response.ok) {
      const data = await response.json()
      if (data && data.length > 0) {
        // Mélanger l'ordre des produits pour un affichage aléatoire
        const shuffled = [...data]
        for (let i = shuffled.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1))
          ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
        }

        featuredProducts.value = shuffled
        currentFeaturedIndex.value = 0
        
        // Nettoyer l'intervalle précédent s'il existe
        if (featuredInterval) {
          clearInterval(featuredInterval)
        }
        
        // Si plusieurs produits phares, créer un intervalle de 1 minute
        if (shuffled.length > 1) {
          featuredInterval = setInterval(() => {
            currentFeaturedIndex.value = (currentFeaturedIndex.value + 1) % featuredProducts.value.length
          }, 10000) // 10 secondes
        }
      }
    }
  } catch (error) {
    console.error('Erreur lors du chargement des produits phares:', error)
  } finally {
    loadingFeatured.value = false
  }
}

// Charger les catégories
const loadCategories = async () => {
  try {
    loadingCategories.value = true
    const response = await fetch(`${apiBase}/api/categories/public`)
    if (response.ok) {
      const data = await response.json()
      categories.value = data
      // Sélectionner la première catégorie par défaut
      if (data.length > 0) {
        selectedCategoryId.value = data[0].id
        // Charger les produits de la première catégorie
        await loadProductsByCategory(data[0].id)
      }
      // Mettre à jour les boutons de scroll après le chargement des catégories
      await nextTick()
      setTimeout(() => {
        updateCategoryScrollButtons()
      }, 100)
    }
  } catch (error) {
    console.error('Erreur lors du chargement des catégories:', error)
  } finally {
    loadingCategories.value = false
  }
}

// Charger les produits par catégorie
const loadProductsByCategory = async (categoryId: number) => {
  try {
    loadingProducts.value = true
    const response = await fetch(`${apiBase}/api/products/public/catalogue?category=${categoryId}`)
    if (response.ok) {
      const data = await response.json()
      products.value = data
    }
  } catch (error) {
    console.error('Erreur lors du chargement des produits:', error)
  } finally {
    loadingProducts.value = false
  }
}

// Obtenir l'image du produit
const getProductImage = (product: any) => {
  if (product.images && product.images.length > 0) {
    return product.images[0].url || product.images[0]
  }
  return null
}

// Calculer le prix avec promotion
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

// Charger les produits en promotion
const loadPromoProducts = async () => {
  try {
    loadingPromoProducts.value = true
    const response = await fetch(`${apiBase}/api/products/public/catalogue`)
    if (response.ok) {
      const data = await response.json()
      // Filtrer les produits qui ont des promotions actives
      const now = new Date()
      promoProducts.value = data.filter((product: any) => {
        if (!product.promotions || product.promotions.length === 0) {
          return false
        }
        return product.promotions.some((p: any) => {
          const startDate = new Date(p.promotion.startDate)
          const endDate = new Date(p.promotion.endDate)
          return now >= startDate && now <= endDate && p.promotion.isActive
        })
      })
      updatePromoScrollButtons()
    }
  } catch (error) {
    console.error('Erreur lors du chargement des produits en promotion:', error)
  } finally {
    loadingPromoProducts.value = false
  }
}

// Fonction pour scroller les produits en promotion
const scrollPromoProducts = (direction: 'left' | 'right') => {
  if (!promoProductsContainer.value) return
  
  const container = promoProductsContainer.value
  const scrollAmount = 280 // Largeur d'une carte (w-64 = 256px) + gap (24px)
  
  if (direction === 'left') {
    container.scrollBy({ left: -scrollAmount, behavior: 'smooth' })
  } else {
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' })
  }
  
  setTimeout(() => {
    updatePromoScrollButtons()
  }, 300)
}

// Mettre à jour l'état des boutons de scroll
const updatePromoScrollButtons = () => {
  if (!promoProductsContainer.value) return
  
  const container = promoProductsContainer.value
  const maxScroll = container.scrollWidth - container.clientWidth
  
  promoScrollLeft.value = container.scrollLeft
  canScrollRight.value = container.scrollLeft < maxScroll - 1
}

// Fonction pour scroller les catégories
const scrollCategories = (direction: 'left' | 'right') => {
  if (!categoriesContainer.value) return
  
  const container = categoriesContainer.value
  const scrollAmount = 200 // Montant de scroll approximatif
  
  if (direction === 'left') {
    container.scrollBy({ left: -scrollAmount, behavior: 'smooth' })
  } else {
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' })
  }
  
  setTimeout(() => {
    updateCategoryScrollButtons()
  }, 300)
}

// Mettre à jour l'état des boutons de scroll des catégories
const updateCategoryScrollButtons = () => {
  if (!categoriesContainer.value) return
  
  const container = categoriesContainer.value
  const maxScroll = container.scrollWidth - container.clientWidth
  
  categoryScrollLeft.value = container.scrollLeft
  canScrollCategoriesRight.value = container.scrollLeft < maxScroll - 1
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
  if (!isCustomerAuthenticated.value) {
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

// Watcher pour charger les produits quand la catégorie change
watch(selectedCategoryId, (newCategoryId) => {
  if (newCategoryId) {
    loadProductsByCategory(newCategoryId)
  }
})

// @ts-ignore - onMounted is auto-imported by Nuxt
onMounted(async () => {
  // Charger en parallèle pour améliorer les performances
  await Promise.all([
    checkCustomerAuth(),
    loadPromotions(),
    loadFeaturedProduct(),
    loadCategories(),
    loadPromoProducts()
  ])
  
  // Mettre à jour les boutons de scroll après le chargement
  await nextTick()
  setTimeout(() => {
    updatePromoScrollButtons()
    updateCategoryScrollButtons()
  }, 500)
})

// @ts-ignore - onUnmounted is auto-imported by Nuxt
onUnmounted(() => {
  // Nettoyer l'intervalle des produits phares
  if (featuredInterval) {
    clearInterval(featuredInterval)
    featuredInterval = null
  }
})
</script>
