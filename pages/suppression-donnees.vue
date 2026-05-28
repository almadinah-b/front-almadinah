<template>
  <div class="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-3xl mx-auto">
      <div class="bg-white rounded-lg shadow-lg p-8 md:p-12">
        <div class="text-center mb-8">
          <h1 class="text-3xl font-bold text-gray-900 mb-4">Suppression des données utilisateur</h1>
          <div class="w-24 h-1 bg-gradient-to-r from-[#DA9E19] via-[#DBB536] to-[#FFD245] mx-auto"></div>
        </div>

        <div class="prose prose-lg max-w-none">
          <p class="text-gray-700 leading-relaxed mb-6">
            Conformément à la politique de Facebook, les utilisateurs peuvent demander
            la suppression de leurs données personnelles associées à leur compte.
          </p>

          <p class="text-gray-700 leading-relaxed mb-6">
            Pour demander la suppression de vos données, veuillez nous contacter à l'adresse suivante :
          </p>

          <div class="bg-gray-50 border-l-4 border-[#DA9E19] p-6 rounded-r-lg mb-6">
            <p class="text-gray-800 mb-2">
              <strong class="text-gray-900">Email :</strong>
              <a 
                href="mailto:contact@almadinahboutique.com" 
                class="text-[#DA9E19] hover:text-[#DBB536] hover:underline ml-2 transition-colors"
              >
                contact@almadinahboutique.com
              </a>
            </p>
          </div>

          <p class="text-gray-700 leading-relaxed">
            Votre demande sera traitée dans un délai maximum de 30 jours.
          </p>
        </div>

        <div class="mt-12 pt-8 border-t border-gray-200">
          <div class="flex justify-center">
            <NuxtLink 
              to="/boutique" 
              class="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white transition-all duration-200 shadow-md hover:shadow-lg"
              style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
            >
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Retour à l'accueil
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// @ts-ignore - definePageMeta is auto-imported by Nuxt
definePageMeta({
  layout: 'default',
})
</script>

<style scoped>
.prose p {
  margin-bottom: 1.5rem;
}
</style>
