<template>
  <div class="min-h-screen bg-white">
    <!-- Header -->
    <Header :favorites-count="0" />

    <div class="max-w-6xl mx-auto px-8 sm:px-12 lg:px-16 xl:px-20 py-12">
      <!-- Barre de progression -->
      <div class="mb-12">
        <div class="flex items-center justify-center">
          <!-- Étape 1: Adresse Livraison -->
          <div class="flex items-center">
            <div class="flex flex-col items-center">
              <!-- Icône -->
              <div
                :class="currentStep === 1 ? 'bg-black text-white' : 'bg-[#F6F6F6] text-gray-400'"
                class="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300"
              >
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <!-- Texte -->
              <span
                :class="currentStep === 1 ? 'text-black font-semibold' : 'text-gray-400 font-normal'"
                class="mt-2 text-sm transition-all duration-300"
              >
                Adresse Livraison
              </span>
            </div>
          </div>

          <!-- Ligne en tirets -->
          <div class="flex-1 mx-8">
            <div class="border-t-2 border-dashed" :class="currentStep >= 2 ? 'border-black' : 'border-gray-300'"></div>
          </div>

          <!-- Étape 2: Paiement -->
          <div class="flex items-center">
            <div class="flex flex-col items-center">
              <!-- Icône -->
              <div
                :class="currentStep === 2 ? 'bg-black text-white' : 'bg-[#F6F6F6] text-gray-400'"
                class="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300"
              >
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <!-- Texte -->
              <span
                :class="currentStep === 2 ? 'text-black font-semibold' : 'text-gray-400 font-normal'"
                class="mt-2 text-sm transition-all duration-300"
              >
                Paiement
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Contenu de la page -->
      <div class="mt-8">
        <!-- Étape 1: Adresse Livraison -->
        <div v-if="currentStep === 1">
          
          <!-- Liste des adresses -->
          <div class="space-y-4">
            <template v-for="address in shippingAddresses" :key="address.id">
              <!-- Formulaire d'édition (affiché à la place de l'adresse en cours d'édition) -->
              <div v-if="editingAddressId === address.id" class="w-full p-6">
                <h3 class="text-xl font-bold text-black mb-6">Modifier l'adresse</h3>
                
                <form @submit.prevent="submitAddress" class="space-y-4">
                  <!-- Label -->
                  <div>
                    <label for="edit-label" class="block text-sm font-medium text-gray-700 mb-2">
                      Label (optionnel)
                    </label>
                    <input
                      id="edit-label"
                      v-model="newAddress.label"
                      type="text"
                      class="w-full px-0 py-3 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] focus:outline-none"
                      placeholder="Ex: Maison, Bureau..."
                    />
                  </div>
                  
                  <!-- Prénom et Nom -->
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label for="edit-firstName" class="block text-sm font-medium text-gray-700 mb-2">
                        Prénom *
                      </label>
                      <input
                        id="edit-firstName"
                        v-model="newAddress.firstName"
                        type="text"
                        required
                        class="w-full px-0 py-3 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] focus:outline-none"
                        placeholder="Prénom"
                      />
                    </div>
                    <div>
                      <label for="edit-lastName" class="block text-sm font-medium text-gray-700 mb-2">
                        Nom *
                      </label>
                      <input
                        id="edit-lastName"
                        v-model="newAddress.lastName"
                        type="text"
                        required
                        class="w-full px-0 py-3 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] focus:outline-none"
                        placeholder="Nom"
                      />
                    </div>
                  </div>
                  
                  <!-- Adresse -->
                  <div>
                    <label for="edit-address" class="block text-sm font-medium text-gray-700 mb-2">
                      Adresse *
                    </label>
                    <input
                      id="edit-address"
                      v-model="newAddress.address"
                      type="text"
                      required
                      class="w-full px-0 py-3 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] focus:outline-none"
                      placeholder="Numéro et nom de rue"
                    />
                  </div>
                  
                  <!-- Ville, Code postal, Pays -->
                  <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label for="edit-city" class="block text-sm font-medium text-gray-700 mb-2">
                        Ville *
                      </label>
                      <input
                        id="edit-city"
                        v-model="newAddress.city"
                        type="text"
                        required
                        class="w-full px-0 py-3 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] focus:outline-none"
                        placeholder="Ville"
                      />
                    </div>
                    <div>
                      <label for="edit-postalCode" class="block text-sm font-medium text-gray-700 mb-2">
                        Code postal (optionnel)
                      </label>
                      <input
                        id="edit-postalCode"
                        v-model="newAddress.postalCode"
                        type="text"
                        class="w-full px-0 py-3 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] focus:outline-none"
                        placeholder="Code postal"
                      />
                    </div>
                    <div>
                      <label for="edit-country" class="block text-sm font-medium text-gray-700 mb-2">
                        Pays *
                      </label>
                      <input
                        id="edit-country"
                        v-model="newAddress.country"
                        type="text"
                        required
                        class="w-full px-0 py-3 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] focus:outline-none"
                        placeholder="Pays"
                      />
                    </div>
                  </div>
                  
                  <!-- Téléphone -->
                  <div>
                    <label for="edit-phone" class="block text-sm font-medium text-gray-700 mb-2">
                      Téléphone (optionnel)
                    </label>
                    <input
                      id="edit-phone"
                      v-model="newAddress.phone"
                      type="tel"
                      class="w-full px-0 py-3 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] focus:outline-none"
                      placeholder="+225..."
                    />
                  </div>
                  
                  <!-- Zone de livraison -->
                  <div>
                    <label for="edit-deliveryZone" class="block text-sm font-medium text-gray-700 mb-2">
                      Zone de livraison *
                    </label>
                    <select
                      id="edit-deliveryZone"
                      v-model="newAddress.deliveryZoneId"
                      required
                      class="w-full px-0 py-3 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] focus:outline-none bg-transparent"
                    >
                      <option value="">-- Sélectionner une zone --</option>
                      <option
                        v-for="zone in deliveryZones"
                        :key="zone.id"
                        :value="zone.id"
                      >
                        {{ zone.name }} - {{ typeof zone.price === 'number' ? zone.price.toFixed(0) : Number(zone.price).toFixed(0) }} FCFA
                      </option>
                    </select>
                  </div>
                  
                  <!-- Adresse par défaut -->
                  <div class="flex items-center">
                    <input
                      id="edit-isDefault"
                      v-model="newAddress.isDefault"
                      type="checkbox"
                      class="w-4 h-4 text-black border-gray-300 rounded focus:ring-[#DA9E19]"
                    />
                    <label for="edit-isDefault" class="ml-2 text-sm text-gray-700">
                      Définir comme adresse par défaut
                    </label>
                  </div>
                  
                  <!-- Boutons -->
                  <div class="flex gap-4 pt-4">
                    <button
                      type="submit"
                      :disabled="submittingAddress"
                      class="flex-1 px-6 py-3 rounded-lg font-semibold text-white bg-black hover:bg-gray-800 transition-all duration-300 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span v-if="!submittingAddress">Enregistrer</span>
                      <span v-else class="flex items-center justify-center">
                        <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Enregistrement...
                      </span>
                    </button>
                    <button
                      type="button"
                      @click="cancelEditAddress"
                      class="px-6 py-3 rounded-lg font-semibold text-gray-700 bg-gray-300 hover:bg-gray-400 transition"
                    >
                      Annuler
                    </button>
                  </div>
                </form>
              </div>
              
              <!-- Affichage normal de l'adresse (si pas en cours d'édition) -->
              <div
                v-else
                class="w-full bg-[#F6F6F6] rounded-lg p-6 flex items-center justify-between"
              >
                <!-- Radio button pour sélectionner l'adresse -->
                <div class="mr-4">
                  <input
                    type="radio"
                    :id="`address-${address.id}`"
                    :value="address.id"
                    v-model="selectedAddressId"
                    class="w-5 h-5 text-black focus:ring-black focus:ring-2"
                  />
                </div>
                
                <!-- Partie gauche : Informations de l'adresse -->
                <div class="flex-1">
                  <div class="flex flex-col space-y-3">
                    <!-- Label dans un rectangle noir -->
                    <div class="flex items-center gap-3">
                      <span class="text-sm text-gray-600">Adresse</span>
                      <span
                        v-if="address.label"
                        class="bg-black text-white px-3 py-1 rounded text-sm font-medium"
                      >
                        {{ address.label }}
                      </span>
                    </div>
                    
                    <!-- Nom et prénom -->
                    <div class="text-lg font-semibold text-black">
                      {{ address.firstName }} {{ address.lastName }}
                    </div>
                    
                    <!-- Téléphone -->
                    <div v-if="address.phone" class="text-base text-gray-700">
                      {{ address.phone }}
                    </div>
                    
                    <!-- Adresse complète -->
                    <div class="text-sm text-gray-600">
                      {{ address.address }}, {{ address.city }}, {{ address.postalCode }}, {{ address.country }}
                    </div>
                    
                    <!-- Zone de livraison -->
                    <div v-if="address.deliveryZone" class="text-sm font-semibold text-[#DA9E19]">
                      Zone: {{ address.deliveryZone.name }} (+{{ typeof address.deliveryZone.price === 'number' ? address.deliveryZone.price.toFixed(0) : Number(address.deliveryZone.price).toFixed(0) }} FCFA)
                    </div>
                  </div>
                </div>
                
                <!-- Partie droite : Actions -->
                <div class="flex items-center gap-4 ml-6">
                  <!-- Icône Edit -->
                  <button
                    @click="editAddress(address)"
                    class="p-2 text-gray-600 hover:text-[#DA9E19] transition"
                    title="Modifier l'adresse"
                  >
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  
                  <!-- Icône X pour supprimer -->
                  <button
                    @click="deleteAddress(address.id)"
                    class="p-2 text-gray-600 hover:text-red-500 transition"
                    title="Supprimer l'adresse"
                  >
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            </template>
            
            <!-- Message si aucune adresse -->
            <div v-if="shippingAddresses.length === 0 && !showAddForm" class="w-full rounded-lg p-8 text-left">
              <p class="text-gray-600">Vous n'avez pas encore d'adresse</p>
            </div>
            
            <!-- Bouton + pour ajouter une adresse -->
            <div v-if="!showAddForm && !editingAddressId" class="relative flex items-center justify-center my-8">
              <!-- Ligne de tirets -->
              <div class="absolute inset-0 flex items-center">
                <div class="w-full border-t-2 border-dashed border-gray-300"></div>
              </div>
              <!-- Bouton + dans un cercle noir -->
              <button
                @click="openAddAddressForm"
                class="relative bg-black text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-gray-800 transition shadow-lg hover:shadow-xl"
              >
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>
            
            <!-- Formulaire pour ajouter une nouvelle adresse -->
            <div v-if="showAddForm" class="w-full p-6 mt-4">
              <h3 class="text-xl font-bold text-black mb-6">Ajouter une nouvelle adresse</h3>
              
              <form @submit.prevent="submitAddress" class="space-y-4">
                <!-- Label -->
                <div>
                  <label for="label" class="block text-sm font-medium text-gray-700 mb-2">
                    Label (optionnel)
                  </label>
                  <input
                    id="label"
                    v-model="newAddress.label"
                    type="text"
                    class="w-full px-0 py-3 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] focus:outline-none"
                    placeholder="Ex: Maison, Bureau..."
                  />
                </div>
                
                <!-- Prénom et Nom -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label for="firstName" class="block text-sm font-medium text-gray-700 mb-2">
                      Prénom *
                    </label>
                    <input
                      id="firstName"
                      v-model="newAddress.firstName"
                      type="text"
                      required
                      class="w-full px-0 py-3 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] focus:outline-none"
                      placeholder="Prénom"
                    />
                  </div>
                  <div>
                    <label for="lastName" class="block text-sm font-medium text-gray-700 mb-2">
                      Nom *
                    </label>
                    <input
                      id="lastName"
                      v-model="newAddress.lastName"
                      type="text"
                      required
                      class="w-full px-0 py-3 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] focus:outline-none"
                      placeholder="Nom"
                    />
                  </div>
                </div>
                
                <!-- Adresse -->
                <div>
                  <label for="address" class="block text-sm font-medium text-gray-700 mb-2">
                    Adresse *
                  </label>
                  <input
                    id="address"
                    v-model="newAddress.address"
                    type="text"
                    required
                    class="w-full px-0 py-3 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] focus:outline-none"
                    placeholder="Numéro et nom de rue"
                  />
                </div>
                
                <!-- Ville, Code postal, Pays -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label for="city" class="block text-sm font-medium text-gray-700 mb-2">
                      Ville *
                    </label>
                    <input
                      id="city"
                      v-model="newAddress.city"
                      type="text"
                      required
                      class="w-full px-0 py-3 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] focus:outline-none"
                      placeholder="Ville"
                    />
                  </div>
                  <div>
                    <label for="postalCode" class="block text-sm font-medium text-gray-700 mb-2">
                      Code postal (optionnel)
                    </label>
                    <input
                      id="postalCode"
                      v-model="newAddress.postalCode"
                      type="text"
                      class="w-full px-0 py-3 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] focus:outline-none"
                      placeholder="Code postal"
                    />
                  </div>
                  <div>
                    <label for="country" class="block text-sm font-medium text-gray-700 mb-2">
                      Pays *
                    </label>
                    <input
                      id="country"
                      v-model="newAddress.country"
                      type="text"
                      required
                      class="w-full px-0 py-3 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] focus:outline-none"
                      placeholder="Pays"
                    />
                  </div>
                </div>
                
                <!-- Téléphone -->
                <div>
                  <label for="phone" class="block text-sm font-medium text-gray-700 mb-2">
                    Téléphone (optionnel)
                  </label>
                  <input
                    id="phone"
                    v-model="newAddress.phone"
                    type="tel"
                    class="w-full px-0 py-3 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] focus:outline-none"
                    placeholder="+225..."
                  />
                </div>
                
                <!-- Zone de livraison -->
                <div>
                  <label for="deliveryZone" class="block text-sm font-medium text-gray-700 mb-2">
                    Zone de livraison *
                  </label>
                  <select
                    id="deliveryZone"
                    v-model="newAddress.deliveryZoneId"
                    required
                    class="w-full px-0 py-3 border-0 border-b-2 border-gray-300 rounded-none focus:ring-0 focus:border-[#DA9E19] focus:outline-none bg-transparent"
                  >
                    <option value="">-- Sélectionner une zone --</option>
                    <option
                      v-for="zone in deliveryZones"
                      :key="zone.id"
                      :value="zone.id"
                    >
                      {{ zone.name }} - {{ typeof zone.price === 'number' ? zone.price.toFixed(0) : Number(zone.price).toFixed(0) }} FCFA
                    </option>
                  </select>
                </div>
                
                <!-- Adresse par défaut -->
                <div class="flex items-center">
                  <input
                    id="isDefault"
                    v-model="newAddress.isDefault"
                    type="checkbox"
                    class="w-4 h-4 text-black border-gray-300 rounded focus:ring-[#DA9E19]"
                  />
                  <label for="isDefault" class="ml-2 text-sm text-gray-700">
                    Définir comme adresse par défaut
                  </label>
                </div>
                
                <!-- Boutons -->
                <div class="flex gap-4 pt-4">
                  <button
                    type="submit"
                    :disabled="submittingAddress"
                    class="flex-1 px-6 py-3 rounded-lg font-semibold text-white bg-black hover:bg-gray-800 transition-all duration-300 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span v-if="!submittingAddress">Enregistrer</span>
                    <span v-else class="flex items-center justify-center">
                      <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Enregistrement...
                    </span>
                  </button>
                  <button
                    type="button"
                    @click="cancelAddAddress"
                    class="px-6 py-3 rounded-lg font-semibold text-gray-700 bg-gray-300 hover:bg-gray-400 transition"
                  >
                    Annuler
                  </button>
                </div>
              </form>
            </div>
          </div>
          
          <!-- Boutons de navigation -->
          <div v-if="shippingAddresses.length > 0" class="mt-8 flex justify-end gap-4">
            <button
              @click="goBack"
              class="px-8 py-3 rounded-lg font-semibold text-black bg-white border-2 border-black hover:bg-gray-50 transition-all duration-300"
            >
              Retour
            </button>
            <button
              @click="goToPayment"
              class="px-8 py-3 rounded-lg font-semibold text-white bg-black hover:bg-gray-800 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Suivant
            </button>
          </div>
        </div>
        
        <!-- Étape 2: Paiement -->
        <div v-if="currentStep === 2">
          <h2 class="text-2xl font-bold text-black mb-6">Paiement</h2>
          
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <!-- Colonne gauche : Sommaire -->
            <div>
              <div class="bg-white border-2 border-gray-300 rounded-lg p-6">
                <h3 class="text-lg font-bold text-black mb-6">Sommaire</h3>
                
                <!-- Liste des produits -->
                <div class="space-y-3 mb-6">
                  <div
                    v-for="item in cartItems"
                    :key="item.productId"
                    class="bg-[#F6F6F6] rounded-lg p-3 flex items-center gap-3"
                  >
                    <!-- Photo du produit -->
                    <div class="flex-shrink-0">
                      <img
                        :src="item.image || '/images/placeholder.png'"
                        :alt="item.name"
                        class="w-16 h-16 object-cover rounded-lg"
                        @error="handleImageError"
                      />
                    </div>
                    
                    <!-- Nom et quantité -->
                    <div class="flex-1 min-w-0">
                      <div class="flex items-center gap-2">
                        <p class="text-sm font-medium text-black truncate">
                          {{ item.name }}
                        </p>
                        <!-- Badge promotion -->
                        <span
                          v-if="item.promotion"
                          class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-red-500 text-white"
                        >
                          PROMO
                        </span>
                      </div>
                      <p class="text-xs text-gray-600">
                        x {{ item.quantity }}
                      </p>
                    </div>
                    
                    <!-- Prix -->
                    <div class="flex-shrink-0 text-right">
                      <!-- Prix avec promotion -->
                      <div v-if="item.promoPrice !== undefined && item.promoPrice < item.originalPrice">
                        <p class="text-sm font-semibold text-black">
                          {{ formatPrice(Number(item.promoPrice) * item.quantity) }}
                        </p>
                        <p class="text-xs text-gray-400 line-through">
                          {{ formatPrice(Number(item.originalPrice) * item.quantity) }}
                        </p>
                      </div>
                      <!-- Prix normal -->
                      <div v-else>
                        <p class="text-sm font-semibold text-black">
                          {{ formatPrice(Number(item.price) * item.quantity) }}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <!-- Séparateur -->
                <div class="border-t border-gray-400 my-6"></div>
                
                <!-- Adresse sélectionnée -->
                <div class="mb-6">
                  <h4 class="text-sm font-semibold text-black mb-2">Adresse de livraison</h4>
                  <div v-if="selectedAddress" class="text-xs text-gray-700">
                    <p class="font-medium">{{ selectedAddress.firstName }} {{ selectedAddress.lastName }}</p>
                    <p>{{ selectedAddress.address }}</p>
                    <p>{{ selectedAddress.city }}, {{ selectedAddress.postalCode }}</p>
                    <p>{{ selectedAddress.country }}</p>
                    <p v-if="selectedAddress.phone">{{ selectedAddress.phone }}</p>
                    <p v-if="selectedAddress.deliveryZone" class="mt-2 font-semibold text-[#DA9E19]">
                      Zone: {{ selectedAddress.deliveryZone.name }} (+{{ formatPrice(selectedAddress.deliveryZone.price) }})
                    </p>
                  </div>
                  <p v-else class="text-xs text-gray-500">Aucune adresse sélectionnée</p>
                </div>
                
                <!-- Séparateur -->
                <div class="border-t border-gray-400 my-6"></div>
                
                <!-- Totaux -->
                <div class="space-y-3">
                  <!-- Total -->
                  <div class="flex justify-between items-center">
                    <span class="text-sm text-gray-700">Total</span>
                    <span class="text-sm font-semibold text-black">{{ formatPrice(cartTotalHT) }}</span>
                  </div>
                  
                  <!-- Frais de livraison -->
                  <div v-if="deliveryZonePrice > 0" class="flex justify-between items-center">
                    <span class="text-sm text-gray-700">Frais de livraison</span>
                    <span class="text-sm font-semibold text-black">{{ formatPrice(deliveryZonePrice) }}</span>
                  </div>
                  
                  <!-- Séparateur -->
                  <div class="border-t border-gray-400 pt-3">
                    <!-- Total TTC -->
                    <div class="flex justify-between items-center mb-3">
                      <span class="text-base font-bold text-black">Total TTC</span>
                      <span class="text-base font-bold text-black">{{ formatPrice(cartTotalTTC) }}</span>
                    </div>

                    <!-- Code promo -->
                    <div class="mt-2">
                      <label class="block text-xs font-semibold text-gray-700 mb-1">Code promo</label>
                      <input
                        v-model="promoCode"
                        type="text"
                        class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                        placeholder="Saisissez votre code"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Colonne droite : Méthodes de paiement -->
            <div>
              <div class="bg-black rounded-lg p-6">
                <!-- Tabbar - Méthodes de paiement -->
                <div class="flex border-b border-gray-700 mb-6">
                  <button
                    @click="selectedPaymentMethod = 'mobile'"
                    :class="selectedPaymentMethod === 'mobile' ? 'text-white border-b-2 border-white' : 'text-gray-400 hover:text-gray-300'"
                    class="px-6 py-3 font-semibold transition"
                  >
                    Mobile Money
                  </button>
                  <button
                    @click="selectedPaymentMethod = 'delivery'"
                    :class="selectedPaymentMethod === 'delivery' ? 'text-white border-b-2 border-white' : 'text-gray-400 hover:text-gray-300'"
                    class="px-6 py-3 font-semibold transition"
                  >
                    Paiement à la livraison
                  </button>
                  <!-- Carte bancaire commentée pour l'instant -->
                  <!--
                  <button
                    @click="selectedPaymentMethod = 'card'"
                    :class="selectedPaymentMethod === 'card' ? 'text-white border-b-2 border-white' : 'text-gray-400 hover:text-gray-300'"
                    class="px-6 py-3 font-semibold transition"
                  >
                    Carte bancaire
                  </button>
                  -->
                </div>
                
                <!-- Tabbarview -->
                <div class="mt-6">
                  <!-- Mobile Money -->
                  <div v-if="selectedPaymentMethod === 'mobile'" class="space-y-6">
                    <!-- Opérateur -->
                    <div>
                      <label for="mobile-operator" class="block text-sm text-gray-300 mb-2">Opérateur</label>
                      <select
                        id="mobile-operator"
                        v-model="mobileOperator"
                        @change="onOperatorChange"
                        class="w-full bg-transparent text-white border-0 border-b-2 border-gray-500 focus:border-white focus:ring-0 px-0 py-3"
                      >
                        <option 
                          v-for="operator in availableOperators" 
                          :key="operator.value" 
                          :value="operator.value"
                          class="bg-black text-white"
                        >
                          {{ operator.label }}
                        </option>
                      </select>
                    </div>
                    <!-- Téléphone -->
                    <div>
                      <label for="mobile-phone" class="block text-sm text-gray-300 mb-2">Téléphone</label>
                      <input
                        id="mobile-phone"
                        v-model="mobilePhone"
                        type="tel"
                        @input="onPhoneChange"
                        class="w-full bg-transparent text-white border-0 border-b-2 border-gray-500 focus:border-white focus:ring-0 px-0 py-3"
                        :placeholder="phonePlaceholder"
                      />
                    </div>
                    
                    <!-- Instructions pour Orange Money CI -->
                    <div v-if="mobileOperator === 'orange-money-ci'" class="mt-4 p-4 bg-yellow-100 border border-yellow-400 rounded-lg">
                      <p class="text-sm text-yellow-800 font-semibold mb-2">Instructions pour obtenir le code de paiement :</p>
                      <p class="text-sm text-yellow-800 mb-2">
                        Composez <span class="font-mono font-bold">#144*82#</span> puis sélectionnez l'option <span class="font-bold">2</span> pour obtenir votre code de paiement.
                      </p>
                    </div>
                    
                    <!-- Champ OTP pour Orange Money CI -->
                    <div v-if="mobileOperator === 'orange-money-ci'" class="mt-4">
                      <label for="otp-code" class="block text-sm text-gray-300 mb-2">Code de paiement (OTP) *</label>
                      <input
                        id="otp-code"
                        v-model="otpCode"
                        type="text"
                        inputmode="numeric"
                        maxlength="6"
                        class="w-full bg-transparent text-white border-0 border-b-2 border-gray-500 focus:border-white focus:ring-0 px-0 py-3"
                        placeholder="Entrez le code reçu"
                        required
                      />
                      <p class="text-xs text-gray-400 mt-1">Le code de paiement reçu après avoir composé #144*82#</p>
                    </div>
                    
                    <!-- QR Code pour Wave et Orange Money -->
                    <div v-if="showQRCode && qrCodeUrl" class="mt-6 p-4 bg-white rounded-lg">
                      <p class="text-sm text-black mb-3 text-center font-semibold">Scannez le QR code pour compléter le paiement</p>
                      <div class="flex justify-center">
                        <!-- Si l'URL est une image directe, l'afficher -->
                        <img 
                          v-if="qrCodeUrl.match(/\.(jpg|jpeg|png|gif|svg|webp)$/i) || qrCodeUrl.includes('qr') || qrCodeUrl.includes('image')" 
                          :src="qrCodeUrl" 
                          alt="QR Code" 
                          class="w-48 h-48 mx-auto"
                          @error="handleQRCodeError"
                        />
                        <!-- Sinon, utiliser un service de génération de QR code -->
                        <img 
                          v-else
                          :src="`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrCodeUrl)}`" 
                          alt="QR Code" 
                          class="w-48 h-48 mx-auto"
                          @error="handleQRCodeError"
                        />
                      </div>
                      <p class="text-xs text-gray-600 mt-3 text-center">Ou cliquez sur le bouton ci-dessous</p>
                      <a 
                        :href="qrCodeUrl" 
                        target="_blank" 
                        class="mt-3 inline-block px-6 py-2 bg-[#DA9E19] text-white rounded-md hover:bg-[#c88e15] transition-colors duration-200 text-center"
                      >
                        Cliquez ici
                      </a>
                    </div>
                  </div>
                  
                  <!-- Paiement à la livraison -->
                  <div v-if="selectedPaymentMethod === 'delivery'" class="space-y-6">
                    <div class="p-4 bg-yellow-100 border border-yellow-400 rounded-lg">
                      <p class="text-sm text-yellow-800 font-semibold mb-2">
                        💳 Paiement à la livraison
                      </p>
                      <p class="text-sm text-yellow-800">
                        Vous paierez votre commande directement au livreur lors de la livraison. 
                        La commande sera enregistrée et vous recevrez un e-mail de confirmation.
                      </p>
                    </div>
                  </div>
                  
                  <!-- Carte bancaire - Commentée pour l'instant -->
                  <!--
                  <div v-if="selectedPaymentMethod === 'card'" class="space-y-6">
                    <div>
                      <label for="card-number" class="block text-sm text-gray-300 mb-2">Numéro de carte</label>
                      <input
                        id="card-number"
                        v-model="cardNumber"
                        type="text"
                        inputmode="numeric"
                        class="w-full bg-transparent text-white border-0 border-b-2 border-gray-500 focus:border-white focus:ring-0 px-0 py-3"
                        placeholder="1234 5678 9012 3456"
                      />
                    </div>
                    <div>
                      <label for="card-name" class="block text-sm text-gray-300 mb-2">Nom sur la carte</label>
                      <input
                        id="card-name"
                        v-model="cardHolder"
                        type="text"
                        class="w-full bg-transparent text-white border-0 border-b-2 border-gray-500 focus:border-white focus:ring-0 px-0 py-3"
                        placeholder="Nom complet"
                      />
                    </div>
                    <div class="grid grid-cols-2 gap-4">
                      <div>
                        <label for="card-expiry" class="block text-sm text-gray-300 mb-2">Expiration</label>
                        <input
                          id="card-expiry"
                          v-model="cardExpiry"
                          type="text"
                          class="w-full bg-transparent text-white border-0 border-b-2 border-gray-500 focus:border-white focus:ring-0 px-0 py-3"
                          placeholder="MM/AA"
                        />
                      </div>
                      <div>
                        <label for="card-cvc" class="block text-sm text-gray-300 mb-2">CVC</label>
                        <input
                          id="card-cvc"
                          v-model="cardCvc"
                          type="text"
                          inputmode="numeric"
                          class="w-full bg-transparent text-white border-0 border-b-2 border-gray-500 focus:border-white focus:ring-0 px-0 py-3"
                          placeholder="123"
                        />
                      </div>
                    </div>
                  </div>
                  -->
                </div>

                <!-- Bouton Payer / Valider -->
                <div class="mt-10 flex justify-end">
                  <button
                    @click="handlePayment"
                    :disabled="processingPayment || (selectedPaymentMethod === 'mobile' && (!mobilePhone || !mobileOperator || (mobileOperator === 'orange-money-ci' && !otpCode)))"
                    class="px-8 py-3 rounded-lg font-semibold text-black transition-all duration-300 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
                  >
                    <span v-if="!processingPayment">
                      {{ selectedPaymentMethod === 'delivery' ? 'Valider' : 'Payer' }}
                    </span>
                    <span v-else class="flex items-center">
                      <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Traitement...
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <Footer />
  </div>
</template>

<script setup lang="ts">
// @ts-ignore - definePageMeta is auto-imported by Nuxt
definePageMeta({
  layout: 'default'
})

// Étape actuelle (1 = Adresse Livraison, 2 = Paiement)
const currentStep = ref(1)

// Adresses de livraison
const shippingAddresses = ref<any[]>([])
const loadingAddresses = ref(false)
const selectedAddressId = ref<number | null>(null)
const showAddForm = ref(false)
const submittingAddress = ref(false)
const customerInfo = ref<any>(null)
const selectedPaymentMethod = ref<'mobile' | 'card' | 'delivery'>('mobile')
const mobileOperator = ref('')
const mobilePhone = ref('')
const otpCode = ref('')
const cardNumber = ref('')
const cardHolder = ref('')
const cardExpiry = ref('')
const cardCvc = ref('')
const processingPayment = ref(false)
const currentOrderId = ref<number | null>(null)
const showQRCode = ref(false)
const qrCodeUrl = ref('')
const detectedCountry = ref<'CI' | 'SN' | null>(null)

// Opérateurs disponibles selon le pays
const operatorsCI = [
  { value: 'mtn-ci', label: 'MTN Côte d\'Ivoire' },
  { value: 'moov-ci', label: 'MOOV Côte d\'Ivoire' },
  { value: 'orange-money-ci', label: 'Orange Money Côte d\'Ivoire' },
  { value: 'wave-ci', label: 'Wave Côte d\'Ivoire' },
]

const operatorsSN = [
  { value: 'wave-sn', label: 'Wave Sénégal' },
  { value: 'orange-money-sn', label: 'Orange Money Sénégal' },
]

const availableOperators = computed(() => {
  if (detectedCountry.value === 'CI') {
    return operatorsCI
  } else if (detectedCountry.value === 'SN') {
    return operatorsSN
  }
  // Par défaut, afficher tous les opérateurs
  return [...operatorsCI, ...operatorsSN]
})

const phonePlaceholder = computed(() => {
  if (detectedCountry.value === 'CI') {
    return '+225 07 12 34 56 78'
  } else if (detectedCountry.value === 'SN') {
    return '+221 77 123 45 67'
  }
  return '+221...'
})

// Utiliser le composable useCart
const { cartItems, loadCart, clearCart } = useCart()
const editingAddressId = ref<number | null>(null)

// Formulaire nouvelle adresse
const newAddress = ref({
  label: '',
  firstName: '',
  lastName: '',
  address: '',
  city: '',
  postalCode: '',
  country: '',
  phone: '',
  deliveryZoneId: null as number | null,
  isDefault: false,
})

// Zones de livraison
const deliveryZones = ref<any[]>([])
const loadingZones = ref(false)

// @ts-ignore - useApi is auto-imported by Nuxt
const { apiBase } = useApi()

// Charger les adresses de livraison
const loadShippingAddresses = async () => {
  const tokenCookie = useCookie('customer-token')
  if (!tokenCookie.value) {
    return
  }

  loadingAddresses.value = true
  try {
    const response = await fetch(`${apiBase}/api/shipping-addresses`, {
      headers: {
        'Authorization': `Bearer ${tokenCookie.value}`,
      },
    })
    
    if (response.ok) {
      shippingAddresses.value = await response.json()
      // Sélectionner l'adresse par défaut si elle existe
      const defaultAddress = shippingAddresses.value.find(addr => addr.isDefault)
      if (defaultAddress) {
        selectedAddressId.value = defaultAddress.id
      } else if (shippingAddresses.value.length > 0) {
        selectedAddressId.value = shippingAddresses.value[0].id
      }
    } else if (response.status === 401) {
      // Non authentifié, rediriger vers la connexion
      navigateTo('/boutique')
    }
  } catch (error) {
    console.error('Erreur lors du chargement des adresses:', error)
  } finally {
    loadingAddresses.value = false
  }
}

// Charger les zones de livraison
const loadDeliveryZones = async () => {
  loadingZones.value = true
  try {
    const response = await fetch(`${apiBase}/api/delivery-zones/active`)
    if (response.ok) {
      deliveryZones.value = await response.json()
    }
  } catch (error) {
    console.error('Erreur lors du chargement des zones de livraison:', error)
  } finally {
    loadingZones.value = false
  }
}

// Modifier une adresse
const editAddress = (address: any) => {
  editingAddressId.value = address.id
  // Préremplir le formulaire avec les données de l'adresse
  newAddress.value = {
    label: address.label || '',
    firstName: address.firstName || '',
    lastName: address.lastName || '',
    address: address.address || '',
    city: address.city || '',
    postalCode: address.postalCode || '',
    country: address.country || '',
    phone: address.phone || '',
    deliveryZoneId: address.deliveryZoneId || null,
    isDefault: address.isDefault || false,
  }
}

// Supprimer une adresse
const deleteAddress = async (addressId: number) => {
  if (!confirm('Êtes-vous sûr de vouloir supprimer cette adresse ?')) {
    return
  }

  const tokenCookie = useCookie('customer-token')
  if (!tokenCookie.value) {
    return
  }

  try {
    const response = await fetch(`${apiBase}/api/shipping-addresses/${addressId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${tokenCookie.value}`,
      },
    })
    
    if (response.ok) {
      await loadShippingAddresses()
      // Si l'adresse supprimée était sélectionnée, réinitialiser la sélection
      if (selectedAddressId.value === addressId) {
        selectedAddressId.value = null
      }
    }
  } catch (error) {
    console.error('Erreur lors de la suppression de l\'adresse:', error)
  }
}

// Charger les informations du client
const loadCustomerInfo = async () => {
  const tokenCookie = useCookie('customer-token')
  if (!tokenCookie.value) {
    return
  }

  try {
    // Essayer d'abord depuis le cookie
    const userCookie = useCookie('customer-user')
    if (userCookie.value) {
      try {
        customerInfo.value = typeof userCookie.value === 'string' ? JSON.parse(userCookie.value) : userCookie.value
      } catch (e) {
        // Si erreur de parsing, récupérer depuis l'API
        await fetchCustomerInfoFromAPI()
      }
    } else {
      // Si pas de cookie, récupérer depuis l'API
      await fetchCustomerInfoFromAPI()
    }
  } catch (error) {
    console.error('Erreur lors du chargement des informations client:', error)
  }
}

// Récupérer les informations du client depuis l'API
const fetchCustomerInfoFromAPI = async () => {
  const tokenCookie = useCookie('customer-token')
  if (!tokenCookie.value) {
    return
  }

  try {
    const response = await fetch(`${apiBase}/api/auth/customer/me`, {
      headers: {
        'Authorization': `Bearer ${tokenCookie.value}`,
      },
    })

    if (response.ok) {
      customerInfo.value = await response.json()
      // Sauvegarder dans le cookie
      const userCookie = useCookie('customer-user', {
        maxAge: 60 * 60 * 24 * 7, // 7 jours
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        httpOnly: false,
      })
      userCookie.value = JSON.stringify(customerInfo.value)
    }
  } catch (error) {
    console.error('Erreur lors de la récupération des informations client:', error)
  }
}

// Ouvrir le formulaire d'ajout d'adresse avec préremplissage
const openAddAddressForm = () => {
  showAddForm.value = true
  // Préremplir avec les informations du client
  if (customerInfo.value) {
    newAddress.value.firstName = customerInfo.value.firstName || ''
    newAddress.value.lastName = customerInfo.value.lastName || ''
    newAddress.value.phone = customerInfo.value.phone || ''
  }
}

// Annuler l'ajout d'adresse
const cancelAddAddress = () => {
  showAddForm.value = false
  // Réinitialiser le formulaire
  newAddress.value = {
    label: '',
    firstName: customerInfo.value?.firstName || '',
    lastName: customerInfo.value?.lastName || '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
    phone: customerInfo.value?.phone || '',
    deliveryZoneId: null,
    isDefault: false,
  }
}

// Annuler l'édition d'adresse
const cancelEditAddress = () => {
  editingAddressId.value = null
  // Réinitialiser le formulaire
  newAddress.value = {
    label: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
    phone: '',
    deliveryZoneId: null,
    isDefault: false,
  }
}

// Soumettre le formulaire (ajout ou modification)
const submitAddress = async () => {
  const tokenCookie = useCookie('customer-token')
  if (!tokenCookie.value) {
    return
  }

  submittingAddress.value = true
  try {
    let response
    if (editingAddressId.value) {
      // Modification d'une adresse existante
      response = await fetch(`${apiBase}/api/shipping-addresses/${editingAddressId.value}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${tokenCookie.value}`,
        },
        body: JSON.stringify(newAddress.value),
      })
    } else {
      // Création d'une nouvelle adresse
      response = await fetch(`${apiBase}/api/shipping-addresses`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${tokenCookie.value}`,
        },
        body: JSON.stringify(newAddress.value),
      })
    }

    if (response.ok) {
      await loadShippingAddresses()
      if (editingAddressId.value) {
        cancelEditAddress()
      } else {
        cancelAddAddress()
      }
    } else {
      const errorData = await response.json().catch(() => ({ message: 'Erreur lors de l\'enregistrement' }))
      alert(errorData.message || 'Une erreur est survenue lors de l\'enregistrement de l\'adresse')
    }
  } catch (error) {
    console.error('Erreur lors de l\'enregistrement de l\'adresse:', error)
    alert('Une erreur est survenue. Veuillez réessayer.')
  } finally {
    submittingAddress.value = false
  }
}

// Passer à l'étape de paiement
const goToPayment = () => {
  if (!selectedAddressId.value) {
    alert('Veuillez sélectionner une adresse de livraison')
    return
  }
  currentStep.value = 2
}

// Retourner en arrière
const goBack = () => {
  navigateTo('/boutique/panier')
}

// Adresse sélectionnée
const selectedAddress = computed(() => {
  if (!selectedAddressId.value) return null
  return shippingAddresses.value.find(addr => addr.id === selectedAddressId.value)
})

// Calculer les totaux du panier (avec promotions)
const cartTotalHT = computed(() => {
  return cartItems.value.reduce((total, item) => {
    // Utiliser le prix promotionnel s'il existe, sinon le prix normal
    const itemPrice = item.promoPrice !== undefined ? item.promoPrice : item.price
    return total + (Number(itemPrice) * (item.quantity || 1))
  }, 0)
})

// Prix de la zone de livraison
const deliveryZonePrice = computed(() => {
  if (!selectedAddress.value?.deliveryZone) return 0
  return typeof selectedAddress.value.deliveryZone.price === 'number' 
    ? selectedAddress.value.deliveryZone.price 
    : Number(selectedAddress.value.deliveryZone.price)
})

const cartTotalTTC = computed(() => {
  return cartTotalHT.value + deliveryZonePrice.value
})

// Formater le prix
const formatPrice = (price: number | string) => {
  const numPrice = typeof price === 'string' ? parseFloat(price) : price
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XOF',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(numPrice).replace('XOF', 'FCFA')
}

// Gérer les erreurs d'image
const handleQRCodeError = (event: Event) => {
  console.error('Erreur lors du chargement du QR code:', event)
  // Si l'image QR code ne charge pas, on peut essayer de générer un QR code à partir de l'URL
  const img = event.target as HTMLImageElement
  if (qrCodeUrl.value && !img.src.includes('qrserver.com')) {
    // Réessayer avec le service de génération de QR code
    img.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrCodeUrl.value)}`
  }
}

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.src = '/images/placeholder.png'
}

// Code promo saisi par le client
const promoCode = ref('')

// Détecter le pays depuis l'indicatif téléphonique
const detectCountryFromPhone = (phone: string): 'CI' | 'SN' | null => {
  if (!phone) return null
  
  // Nettoyer le numéro
  const cleanPhone = phone.replace(/\s+/g, '').replace(/-/g, '')
  
  // Côte d'Ivoire : +225
  if (cleanPhone.startsWith('+225') || cleanPhone.startsWith('225')) {
    return 'CI'
  }
  
  // Sénégal : +221
  if (cleanPhone.startsWith('+221') || cleanPhone.startsWith('221')) {
    return 'SN'
  }
  
  return null
}

// Mettre à jour le pays quand le téléphone change
const onPhoneChange = () => {
  const country = detectCountryFromPhone(mobilePhone.value)
  if (country) {
    detectedCountry.value = country
    // Réinitialiser l'opérateur si nécessaire
  }
}

// Réinitialiser l'OTP quand on change d'opérateur
watch(mobileOperator, (newValue) => {
  if (newValue !== 'orange-money-ci') {
    otpCode.value = ''
  }
})

// Mettre à jour quand l'opérateur change
const onOperatorChange = () => {
  // Réinitialiser le QR code si on change d'opérateur
  showQRCode.value = false
  qrCodeUrl.value = ''
}

// Créer la commande
const createOrder = async (): Promise<number | null> => {
  const tokenCookie = useCookie('customer-token')
  if (!tokenCookie.value) {
    alert('Vous devez être connecté pour passer une commande')
    return null
  }

  if (!selectedAddressId.value) {
    alert('Veuillez sélectionner une adresse de livraison')
    return null
  }

  if (cartItems.value.length === 0) {
    alert('Votre panier est vide')
    return null
  }

  try {
    const shareToken = typeof window !== 'undefined' ? sessionStorage.getItem('cart-share-token') : null

    const orderData: Record<string, unknown> = {
      items: cartItems.value.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        // Utiliser le prix promotionnel s'il existe, sinon le prix normal
        price: Number(item.promoPrice !== undefined ? item.promoPrice : item.price),
      })),
      shippingAddressId: selectedAddressId.value,
    }
    if (shareToken) {
      orderData.shareToken = shareToken
    }
    if (promoCode.value && promoCode.value.trim().length > 0) {
      orderData.promoCode = promoCode.value.trim()
    }

    const response = await fetch(`${apiBase}/api/orders/customer`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${tokenCookie.value}`,
      },
      body: JSON.stringify(orderData),
    })

    if (response.ok) {
      const order = await response.json()
      return order.id
    } else {
      const errorData = await response.json().catch(() => ({ message: 'Erreur lors de la création de la commande' }))
      alert(errorData.message || 'Une erreur est survenue lors de la création de la commande')
      return null
    }
  } catch (error) {
    console.error('Erreur lors de la création de la commande:', error)
    alert('Une erreur est survenue. Veuillez réessayer.')
    return null
  }
}

// Effectuer le paiement ou valider la commande
const handlePayment = async () => {
  // Si paiement à la livraison, créer juste la commande sans paiement
  if (selectedPaymentMethod.value === 'delivery') {
    processingPayment.value = true
    try {
      const orderId = await createOrder()
      if (!orderId) {
        processingPayment.value = false
        return
      }

      // Vider le panier après une commande réussie
      clearCart()
      
      // Rediriger vers la page d'accueil avec un message de confirmation
      alert('Votre commande a été enregistrée avec succès! Vous paierez à la livraison.')
      navigateTo('/boutique')
    } catch (error) {
      console.error('Erreur lors de la création de la commande:', error)
      alert('Une erreur est survenue. Veuillez réessayer.')
    } finally {
      processingPayment.value = false
    }
    return
  }

  // Paiement Mobile Money - vérifier les champs requis
  if (!mobilePhone.value || !mobileOperator.value) {
    alert('Veuillez remplir tous les champs')
    return
  }

  // Vérifier que l'OTP est fourni pour Orange Money CI
  if (mobileOperator.value === 'orange-money-ci' && !otpCode.value) {
    alert('Veuillez entrer le code de paiement (OTP) reçu après avoir composé #144*82#')
    return
  }

  processingPayment.value = true
  showQRCode.value = false
  qrCodeUrl.value = ''

  try {
    // Créer la commande d'abord
    const orderId = await createOrder()
    if (!orderId) {
      processingPayment.value = false
      return
    }

    currentOrderId.value = orderId

    const tokenCookie = useCookie('customer-token')
    if (!tokenCookie.value) {
      alert('Vous devez être connecté')
      processingPayment.value = false
      return
    }

    // Préparer les données de paiement
    // Nettoyer le numéro de téléphone : supprimer les espaces et retirer l'indicatif
    let cleanPhoneNumber = mobilePhone.value.replace(/\s+/g, '')
    
    // Retirer les indicatifs (+225, 225, +221, 221)
    cleanPhoneNumber = cleanPhoneNumber.replace(/^(\+?225|\+?221)/, '')
    
    const paymentData = {
      orderId,
      paymentMethod: mobileOperator.value.toUpperCase().replace(/-/g, '_'),
      phoneNumber: cleanPhoneNumber,
      fullName: customerInfo.value ? `${customerInfo.value.firstName} ${customerInfo.value.lastName}` : '',
      email: customerInfo.value?.email || '',
    }

    // Déterminer l'endpoint selon l'opérateur
    let endpoint = ''
    switch (mobileOperator.value) {
      case 'mtn-ci':
        endpoint = 'mtn-ci'
        break
      case 'moov-ci':
        endpoint = 'moov-ci'
        break
      case 'orange-money-ci':
        endpoint = 'orange-money-ci'
        break
      case 'wave-ci':
      case 'wave-sn':
        // Toujours utiliser wave-sn pour Wave
        endpoint = 'wave-sn'
        break
      case 'orange-money-sn':
        endpoint = 'orange-money-sn'
        break
      default:
        alert('Opérateur non reconnu')
        processingPayment.value = false
        return
    }

    // Appel API PayDunya
    const response = await fetch(`${apiBase}/api/payments/${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${tokenCookie.value}`,
      },
      body: JSON.stringify(paymentData),
    })

    const data = await response.json()

    console.log('Réponse complète du paiement:', data)

    if (response.ok && data.success) {
      // Vider le panier après une commande réussie
      clearCart()
      
      // Vérifier tous les champs possibles pour l'URL de redirection
      const qrUrl = data.url || 
                    data.qr_code_url || 
                    data.qr_code || 
                    data.response_text || 
                    data.checkout_url || 
                    data.checkout_invoice_url ||
                    (data.response && data.response.url) ||
                    null

      console.log('URL de redirection détectée:', qrUrl)
      console.log('Opérateur:', mobileOperator.value)

      if (qrUrl) {
        // Ne plus afficher de QR code, rediriger directement l'utilisateur
        if (process.client) {
          window.location.href = qrUrl
        }
      } else {
        console.log('Aucune URL de redirection détectée')
        alert(data.message || 'Paiement initié avec succès. Veuillez valider sur votre téléphone.')
      }
    } else {
      alert(data.message || 'Une erreur est survenue lors du paiement')
    }
  } catch (error) {
    console.error('Erreur lors du paiement:', error)
    alert('Une erreur est survenue. Veuillez réessayer.')
  } finally {
    processingPayment.value = false
  }
}

// Charger les adresses et les informations du client au montage
onMounted(async () => {
  await loadDeliveryZones()
  await loadCustomerInfo()
  await loadShippingAddresses()
  loadCart() // Charger le panier
  
  // Préremplir le téléphone Mobile Money si info client disponible
  if (customerInfo.value?.phone) {
    mobilePhone.value = customerInfo.value.phone
    // Détecter le pays depuis le téléphone du client
    detectedCountry.value = detectCountryFromPhone(mobilePhone.value)
    // Définir l'opérateur par défaut selon le pays
    if (detectedCountry.value === 'CI' && operatorsCI.length > 0) {
      mobileOperator.value = operatorsCI[0]?.value || ''
    } else if (detectedCountry.value === 'SN' && operatorsSN.length > 0) {
      mobileOperator.value = operatorsSN[0]?.value || ''
    }
  } else if (selectedAddress.value?.phone) {
    mobilePhone.value = selectedAddress.value.phone
    detectedCountry.value = detectCountryFromPhone(mobilePhone.value)
    if (detectedCountry.value === 'CI' && operatorsCI.length > 0) {
      mobileOperator.value = operatorsCI[0]?.value || ''
    } else if (detectedCountry.value === 'SN' && operatorsSN.length > 0) {
      mobileOperator.value = operatorsSN[0]?.value || ''
    }
  }
})
</script>
