<template>
  <footer class="bg-white border-t border-gray-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-5 gap-6">
        <!-- Logo avec adresse -->
        <div class="flex flex-col">
          <NuxtLink to="/boutique" class="flex items-center">
            <img
              src="/images/logo.jpeg"
              alt="Al Madina Boutique Logo"
              class="h-15 w-auto mr-3"
              @error="handleImageError"
            />
           
          </NuxtLink>
          <!-- Informations de contact au-dessus du logo -->
          <div class="mb-4 space-y-2 text-sm text-gray-700 mt-4">
            <div class="flex items-start">
              <svg class="w-4 h-4 mt-0.5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Riviera palmeraie, Abidjan Côte d'Ivoire, Abidjan, Côte d'Ivoire</span>
            </div>
            <div class="flex items-center mt-2">
              <svg class="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <a href="tel:+2250767626698" class="hover:text-[#DA9E19] transition">+225 0767626698</a>
            </div>
            <div class="flex items-center mt-2">
              <svg class="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <a href="mailto:contact@almadinahboutique.com" class="hover:text-[#DA9E19] transition">contact@almadinahboutique.com</a>
            </div>
            <div class="flex items-center space-x-3 mt-8">
            <!-- Facebook -->
            <a href="https://www.facebook.com/almadinah.abidjan" target="_blank" rel="noopener noreferrer" class="text-black hover:text-[#DA9E19] transition">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>

            <!-- Instagram -->
            <a href="https://www.instagram.com/al_madinahboutique?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" class="text-black hover:text-[#DA9E19] transition">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>

          </div>
          </div>
          
        
        </div>

        <!-- Catégories -->
        <div class="flex flex-col md:pl-12">
          <h3 class="text-lg font-bold text-black mb-3">Box</h3>
          <nav class="flex flex-col space-y-1.5">
            <NuxtLink
              v-for="category in categories"
              :key="category.id"
              :to="`/boutique/catalogue?category=${category.id}`"
              class="text-gray-600 hover:text-[#DA9E19] transition font-normal text-sm"
            >
              {{ category.name }}
            </NuxtLink>
          </nav>
        </div>

        <!-- Assistance -->
        <div class="flex flex-col">
          <h3 class="text-lg font-bold text-black mb-3">Assistance</h3>
          <nav class="flex flex-col space-y-1.5">
            <NuxtLink
              to="/boutique/catalogue"
              class="text-gray-600 hover:text-[#DA9E19] transition font-normal text-sm"
            >
              Produits
            </NuxtLink>
            <NuxtLink
              to="/boutique/panier"
              class="text-gray-600 hover:text-[#DA9E19] transition font-normal text-sm"
            >
              Panier
            </NuxtLink>
            <NuxtLink
              to="/boutique/paiement"
              class="text-gray-600 hover:text-[#DA9E19] transition font-normal text-sm"
            >
              Paiement
            </NuxtLink>
            <NuxtLink
              to="/suppression-donnees"
              class="text-gray-600 hover:text-[#DA9E19] transition font-normal text-sm"
            >
              Suppression des données
            </NuxtLink>
          </nav>
        </div>

        <!-- Nos Horaires -->
        <div class="flex flex-col">
          <h3 class="text-lg font-bold text-black mb-3">Nos Horaires</h3>
          <div class="flex flex-col space-y-1.5 text-sm text-gray-700">
            <p>Du lundi au jeudi de 9h30 à 19h00</p>
            <p>Vendredi de 9h30 à 13h30 et de 15h à 19h00</p>
            <p>Samedi de 9h30 à 19h00</p>
            <p class="text-gray-600">Dimanche fermé</p>
          </div>
          
          <!-- Modes de paiement -->
          <div class="mt-6">
            <p class="text-sm font-semibold text-gray-900 mb-3">Modes de paiement</p>
            <div class="flex flex-wrap items-center gap-3">
              <!-- Wave -->
              <img
                src="/images/payment/wave.png"
                alt="Wave"
                class="h-8 w-auto object-contain"
                @error="handlePaymentLogoError"
              />
              <!-- Orange Money -->
              <img
                src="/images/payment/orange-money.png"
                alt="Orange Money"
                class="h-8 w-auto object-contain"
                @error="handlePaymentLogoError"
              />
              <!-- MTN -->
              <img
                src="/images/payment/mtn.png"
                alt="MTN"
                class="h-8 w-auto object-contain"
                @error="handlePaymentLogoError"
              />
              <!-- Wizall -->
              <img
                src="/images/payment/wizall.png"
                alt="Wizall"
                class="h-8 w-auto object-contain"
                @error="handlePaymentLogoError"
              />
            </div>
          </div>
        </div>

        <!-- Réseaux sociaux -->
        <div class="flex flex-col">
            <!-- Facebook -->
            <a href="" target="_blank" rel="noopener noreferrer" class="text-black hover:text-[#DA9E19] transition">
              <span class="text-lg font-bold text-black mb-3">Politique de confidentialite</span>
            </a>

        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const config = useRuntimeConfig()
const apiBase = config.public.apiBase || 'https://backend-gifc.onrender.com'
const categories = ref<any[]>([])

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.src = '/images/logo.jpeg'
}

const handlePaymentLogoError = (event: Event) => {
  const img = event.target as HTMLImageElement
  // Masquer l'image si elle n'existe pas
  img.style.display = 'none'
}

const loadCategories = async () => {
  try {
    const response = await fetch(`${apiBase}/api/categories/public`)
    if (response.ok) {
      const data = await response.json()
      categories.value = data
    }
  } catch (error) {
    console.error('Erreur lors du chargement des catégories:', error)
  }
}

onMounted(() => {
  loadCategories()
})
</script>

