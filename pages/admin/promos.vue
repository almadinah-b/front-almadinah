<template>
  <div class="p-8 space-y-8">
    <!-- Header -->
    <div>
      <div
        class="bg-black rounded-2xl shadow-xl p-6 mb-2 flex items-center justify-between"
      >
        <div>
          <h1 class="text-lg font-bold text-white mb-1">Promotions</h1>
          <p class="text-white text-opacity-80 text-xs">
            Gérez vos promotions et codes promo
          </p>
        </div>
        <div class="flex items-center gap-2">
          <button
            class="px-4 py-2 rounded-xl text-xs font-semibold text-black shadow-md hover:shadow-lg transition"
            style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
            @click="openPromotionForm()"
          >
            <span class="flex items-center">
              <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v12m6-6H6" />
              </svg>
              Créer une promotion
            </span>
          </button>
          <button
            class="px-4 py-2 rounded-xl text-xs font-semibold text-black shadow-md hover:shadow-lg transition bg-white text-black"
            @click="openPromotionFormForCode()"
          >
            <span class="flex items-center">
              <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v12m6-6H6" />
              </svg>
              Créer un code promo
            </span>
          </button>
        </div>
      </div>
    </div>

    <!-- Liste des promotions / codes promo -->
    <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
      <div class="border-b border-gray-100 px-4 pt-3">
        <div class="inline-flex rounded-full bg-gray-100 p-1 text-[11px]">
          <button
            class="px-3 py-1 rounded-full font-semibold transition-colors"
            :class="activeTab === 'promotions' ? 'bg-black text-white' : 'text-gray-600'"
            @click="activeTab = 'promotions'"
          >
            Promotions ({{ promotions.length }})
          </button>
          <button
            class="px-3 py-1 rounded-full font-semibold transition-colors"
            :class="activeTab === 'codes' ? 'bg-black text-white' : 'text-gray-600'"
            @click="activeTab = 'codes'"
          >
            Codes promo ({{ orderPromoCodes.length }})
          </button>
        </div>
      </div>
      <div class="p-4">
        <div v-if="loading" class="text-center py-8 text-gray-500 text-xs">
          Chargement...
        </div>
        <div
          v-else-if="displayedPromotions.length === 0"
          class="text-center py-8 text-gray-400 text-xs"
        >
          <span v-if="activeTab === 'promotions'">
            Aucune promotion pour le moment.
          </span>
          <span v-else>
            Aucun code promo pour le moment.
          </span>
        </div>
        <div v-else class="space-y-4">
          <div
            v-for="promo in displayedPromotions"
            :key="promo.id"
            class="border border-gray-200 rounded-xl p-4 hover:shadow-md transition"
          >
            <div class="flex items-start justify-between">
              <div class="flex-1">
                <div class="flex items-center gap-3 mb-2">
                  <h3 class="text-sm font-semibold text-gray-900">{{ promo.name }}</h3>
                  <span
                    class="px-2 py-1 rounded text-[10px] font-semibold"
                    :class="promo.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'"
                  >
                    {{ promo.isActive ? 'Active' : 'Inactive' }}
                  </span>
                  <span
                    class="px-2 py-1 rounded text-[10px] font-semibold bg-blue-100 text-blue-700"
                  >
                    {{ promo.type === 'PERCENTAGE' ? `${promo.value}%` : `${promo.value} CFA` }}
                  </span>
                </div>
                <p v-if="promo.description" class="text-xs text-gray-600 mb-2">
                  {{ promo.description }}
                </p>
                <div class="flex items-center gap-4 text-[11px] text-gray-500 mb-2">
                  <span v-if="promo.startDate">Du {{ formatDate(promo.startDate) }}</span>
                  <span v-if="promo.endDate">Au {{ formatDate(promo.endDate) }}</span>
                  <span v-if="promo.code">Code: <strong>{{ promo.code }}</strong></span>
                </div>
                <div class="text-[11px] text-gray-500">
                  <template v-if="activeTab === 'promotions'">
                    <span v-if="promo.products && promo.products.length > 0">
                      {{ promo.products.length }} produit(s) associé(s)
                    </span>
                    <span v-else>Aucun produit associé</span>
                  </template>
                  <template v-else>
                    <span>Code promo de commande</span>
                  </template>
                </div>
              </div>
              <div class="flex items-center gap-2 ml-4">
                <template v-if="activeTab === 'promotions'">
                  <button
                    class="px-3 py-1.5 rounded-lg text-[11px] font-semibold transition"
                    :class="promo.isActive
                      ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      : 'bg-green-100 text-green-700 hover:bg-green-200'"
                    @click="toggleActive(promo)"
                  >
                    {{ promo.isActive ? 'Désactiver' : 'Activer' }}
                  </button>
                  <button
                    class="px-3 py-1.5 rounded-lg text-[11px] font-semibold text-blue-600 hover:bg-blue-50 transition"
                    @click="openAssignProductsModal(promo)"
                  >
                    Produits
                  </button>
                  <button
                    class="px-3 py-1.5 rounded-lg text-[11px] font-semibold text-[#DA9E19] hover:bg-[#DA9E19]/10 transition"
                    @click="openPromotionForm(promo)"
                  >
                    Modifier
                  </button>
                  <button
                    class="px-3 py-1.5 rounded-lg text-[11px] font-semibold text-red-600 hover:bg-red-50 transition"
                    @click="confirmDeletePromotion(promo)"
                  >
                    Supprimer
                  </button>
                </template>
                <template v-else>
                  <button
                    class="px-3 py-1.5 rounded-lg text-[11px] font-semibold text-red-600 hover:bg-red-50 transition"
                    @click="confirmDeleteOrderPromo(promo)"
                  >
                    Supprimer
                  </button>
                </template>
              </div>
            </div>
            <div v-if="promo.banniere" class="mt-3">
              <img
                :src="promo.banniere"
                alt="Bannière promotion"
                class="h-24 w-full object-cover rounded-lg border border-gray-200"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modale de création/édition de promotion -->
    <div
      v-if="showPromotionModal"
      class="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-6 text-xs max-h-[90vh] overflow-y-auto">
        <div class="flex items-center justify-between mb-4 border-b border-gray-100 pb-3">
          <h3 class="text-base font-semibold text-gray-900">
            {{ editingPromotion ? 'Modifier la promotion' : 'Nouvelle promotion' }}
          </h3>
          <button
            class="text-gray-400 hover:text-gray-600 text-sm"
            @click="closePromotionForm"
          >
            ✕
          </button>
        </div>

        <form @submit.prevent="savePromotion" class="space-y-4">
          <div>
            <label class="block text-[11px] font-medium text-gray-700 mb-1">Nom *</label>
            <input
              v-model="promotionForm.name"
              type="text"
              required
              class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
            />
          </div>

          <div>
            <label class="block text-[11px] font-medium text-gray-700 mb-1">Description</label>
            <textarea
              v-model="promotionForm.description"
              rows="3"
              class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
            ></textarea>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] font-medium text-gray-700 mb-1">Type *</label>
              <select
                v-model="promotionForm.type"
                required
                class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] bg-white focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
              >
                <option value="PERCENTAGE">Pourcentage</option>
                <option value="FIXED">Montant fixe (CFA)</option>
              </select>
            </div>
            <div>
              <label class="block text-[11px] font-medium text-gray-700 mb-1">Valeur *</label>
              <input
                v-model.number="promotionForm.value"
                type="number"
                step="0.01"
                min="0"
                :max="promotionForm.type === 'PERCENTAGE' ? 100 : undefined"
                required
                class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
              />
            </div>
          </div>

          <!-- Le code promo est maintenant géré séparément pour les commandes -->

          <!-- Dates uniquement pour les promotions produits, pas pour les codes promo -->
          <div v-if="activeTab === 'promotions'" class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] font-medium text-gray-700 mb-1">
                Date de début
                <span class="text-gray-400 text-[10px]">(optionnelle)</span>
              </label>
              <input
                v-model="promotionForm.startDate"
                type="datetime-local"
                class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
              />
            </div>
            <div>
              <label class="block text-[11px] font-medium text-gray-700 mb-1">
                Date de fin
                <span class="text-gray-400 text-[10px]">(optionnelle)</span>
              </label>
              <input
                v-model="promotionForm.endDate"
                type="datetime-local"
                class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
              />
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] font-medium text-gray-700 mb-1">Montant minimum (CFA)</label>
              <input
                v-model.number="promotionForm.minPurchase"
                type="number"
                step="0.01"
                min="0"
                class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
              />
            </div>
            <div>
              <label class="block text-[11px] font-medium text-gray-700 mb-1">Utilisations max</label>
              <input
                v-model.number="promotionForm.maxUses"
                type="number"
                min="1"
                class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label class="block text-[11px] font-medium text-gray-700 mb-1">Bannière</label>
            <div class="space-y-3">
              <input
                ref="bannerFileInput"
                type="file"
                accept=".png,.jpg,.jpeg,image/png,image/jpeg,image/jpg"
                class="block w-full text-xs text-gray-700 file:mr-4 file:py-2 file:px-4
                       file:rounded-full file:border-0 file:text-xs file:font-semibold
                       file:bg-[#DA9E19] file:text-black hover:file:bg-[#DBB536]"
                @change="onBannerFileSelected"
              />
              <p class="text-[11px] text-gray-400">
                Sélectionnez une image pour la bannière de la promotion.
              </p>
              <div v-if="promotionForm.banniere || bannerPreview" class="relative">
                <img
                  :src="bannerPreview || promotionForm.banniere"
                  alt="Bannière"
                  class="h-32 w-full object-cover rounded-lg border border-gray-200"
                />
                <button
                  type="button"
                  class="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                  @click="removeBanner"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div class="flex items-center gap-2">
            <input
              v-model="promotionForm.isActive"
              type="checkbox"
              id="isActive"
              class="rounded border-gray-300 text-[#DA9E19] focus:ring-[#DA9E19]"
            />
            <label for="isActive" class="text-[11px] font-medium text-gray-700">
              Promotion active
            </label>
          </div>

          <div class="flex justify-end space-x-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              class="px-4 py-2 rounded-xl text-[11px] font-semibold text-gray-600 hover:bg-gray-100"
              @click="closePromotionForm"
            >
              Annuler
            </button>
            <button
              type="submit"
              :disabled="loading"
              class="px-4 py-2 rounded-xl text-[11px] font-semibold text-black disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
            >
              <svg v-if="loading" class="animate-spin -ml-1 mr-2 h-3 w-3 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {{ loading ? 'Enregistrement...' : (editingPromotion ? 'Modifier' : 'Créer') }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Modale de création de code promo de commande -->
    <div
      v-if="showOrderPromoModal"
      class="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-xl p-6 text-xs max-h-[90vh] overflow-y-auto">
        <div class="flex items-center justify-between mb-4 border-b border-gray-100 pb-3">
          <h3 class="text-base font-semibold text-gray-900">
            Nouveau code promo
          </h3>
          <button
            class="text-gray-400 hover:text-gray-600 text-sm"
            @click="showOrderPromoModal = false"
          >
            ✕
          </button>
        </div>

        <form @submit.prevent="saveOrderPromo" class="space-y-4">
          <div>
            <label class="block text-[11px] font-medium text-gray-700 mb-1">Nom *</label>
            <input
              v-model="orderPromoForm.name"
              type="text"
              required
              class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
            />
          </div>

          <div>
            <label class="block text-[11px] font-medium text-gray-700 mb-1">Description</label>
            <textarea
              v-model="orderPromoForm.description"
              rows="3"
              class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
            ></textarea>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] font-medium text-gray-700 mb-1">Code *</label>
              <input
                v-model="orderPromoForm.code"
                type="text"
                required
                class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
              />
            </div>
            <div>
              <label class="block text-[11px] font-medium text-gray-700 mb-1">Type *</label>
              <select
                v-model="orderPromoForm.type"
                required
                class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] bg-white focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
              >
                <option value="PERCENTAGE">Pourcentage</option>
                <option value="FIXED">Montant fixe (CFA)</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] font-medium text-gray-700 mb-1">Valeur *</label>
              <input
                v-model.number="orderPromoForm.value"
                type="number"
                step="0.01"
                min="0"
                :max="orderPromoForm.type === 'PERCENTAGE' ? 100 : undefined"
                required
                class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
              />
            </div>
            <div>
              <label class="block text-[11px] font-medium text-gray-700 mb-1">Montant minimum (CFA)</label>
              <input
                v-model.number="orderPromoForm.minPurchase"
                type="number"
                step="0.01"
                min="0"
                class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
              />
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] font-medium text-gray-700 mb-1">Utilisations max</label>
              <input
                v-model.number="orderPromoForm.maxUses"
                type="number"
                min="1"
                class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
              />
            </div>
            <div>
              <label class="block text-[11px] font-medium text-gray-700 mb-1">
                Date de fin
                <span class="text-gray-400 text-[10px]">(optionnelle)</span>
              </label>
              <input
                v-model="orderPromoForm.endDate"
                type="datetime-local"
                class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label class="block text-[11px] font-medium text-gray-700 mb-1">
              Date de début
              <span class="text-gray-400 text-[10px]">(optionnelle)</span>
            </label>
            <input
              v-model="orderPromoForm.startDate"
              type="datetime-local"
              class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
            />
          </div>

          <div class="flex items-center gap-2">
            <input
              v-model="orderPromoForm.isActive"
              type="checkbox"
              id="orderPromoIsActive"
              class="rounded border-gray-300 text-[#DA9E19] focus:ring-[#DA9E19]"
            />
            <label for="orderPromoIsActive" class="text-[11px] font-medium text-gray-700">
              Code promo actif
            </label>
          </div>

          <div class="flex justify-end space-x-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              class="px-4 py-2 rounded-xl text-[11px] font-semibold text-gray-600 hover:bg-gray-100"
              @click="showOrderPromoModal = false"
            >
              Annuler
            </button>
            <button
              type="submit"
              :disabled="loading"
              class="px-4 py-2 rounded-xl text-[11px] font-semibold text-black disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
            >
              <svg v-if="loading" class="animate-spin -ml-1 mr-2 h-3 w-3 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {{ loading ? 'Enregistrement...' : 'Créer' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Modale d'assignation de produits -->
    <div
      v-if="showAssignProductsModal"
      class="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-3xl p-6 text-xs max-h-[90vh] overflow-y-auto">
        <div class="flex items-center justify-between mb-4 border-b border-gray-100 pb-3">
          <h3 class="text-base font-semibold text-gray-900">
            Assigner des produits à: {{ selectedPromotion?.name }}
          </h3>
          <button
            class="text-gray-400 hover:text-gray-600 text-sm"
            @click="closeAssignProductsModal"
          >
            ✕
          </button>
        </div>

        <div class="space-y-4">
          <!-- Assigner par catégorie -->
          <div>
            <label class="block text-[11px] font-medium text-gray-700 mb-1">
              Assigner tous les produits d'une catégorie
            </label>
            <div class="flex gap-2">
              <select
                v-model="assignForm.categoryId"
                class="flex-1 rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] bg-white focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
              >
                <option :value="null">Sélectionner une catégorie...</option>
                <option
                  v-for="cat in categories"
                  :key="cat.id"
                  :value="cat.id"
                >
                  {{ cat.name }}
                </option>
              </select>
              <button
                type="button"
                class="px-4 py-2 rounded-xl text-[11px] font-semibold text-black"
                style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
                @click="assignByCategory"
              >
                Assigner
              </button>
            </div>
          </div>

          <!-- Assigner des produits individuels -->
          <div>
            <label class="block text-[11px] font-medium text-gray-700 mb-1">
              Assigner des produits individuels
            </label>
            <div class="space-y-2">
              <div class="flex gap-2">
                <select
                  v-model="assignForm.productId"
                  class="flex-1 rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] bg-white focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
                >
                  <option :value="null">Sélectionner un produit...</option>
                  <option
                    v-for="product in availableProducts"
                    :key="product.id"
                    :value="product.id"
                  >
                    {{ product.name }} - {{ product.price }} CFA
                  </option>
                </select>
                <button
                  type="button"
                  class="px-4 py-2 rounded-xl text-[11px] font-semibold text-black"
                  style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
                  @click="assignProduct"
                >
                  Ajouter
                </button>
              </div>
            </div>
          </div>

          <!-- Liste des produits assignés -->
          <div>
            <label class="block text-[11px] font-medium text-gray-700 mb-2">
              Produits assignés ({{ selectedPromotion?.products?.length || 0 }})
            </label>
            <div
              v-if="selectedPromotion?.products && selectedPromotion.products.length > 0"
              class="space-y-2 max-h-64 overflow-y-auto"
            >
              <div
                v-for="productPromo in selectedPromotion.products"
                :key="productPromo.id"
                class="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
              >
                <span class="text-sm text-gray-900">{{ productPromo.product.name }}</span>
                <button
                  class="text-red-500 hover:text-red-700 text-[11px] font-semibold"
                  @click="removeProduct(productPromo.product.id)"
                >
                  Retirer
                </button>
              </div>
            </div>
            <p v-else class="text-[11px] text-gray-400">
              Aucun produit assigné
            </p>
          </div>

          <div class="flex justify-end space-x-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              class="px-4 py-2 rounded-xl text-[11px] font-semibold text-gray-600 hover:bg-gray-100"
              @click="closeAssignProductsModal"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// @ts-ignore - definePageMeta is auto-imported by Nuxt
definePageMeta({
  layout: 'admin',
  middleware: 'admin-auth',
})

type Promotion = {
  id: number
  name: string
  description?: string
  code?: string
  type: 'PERCENTAGE' | 'FIXED'
  value: number
  banniere?: string
  startDate: string
  endDate: string
  isActive: boolean
  minPurchase?: number
  maxUses?: number
  currentUses: number
  products?: Array<{
    id: number
    product: {
      id: number
      name: string
      price?: number
      image?: string
    }
  }>
}

type Category = {
  id: number
  name: string
  description?: string
}

type Product = {
  id: number
  name: string
  price: number
  categoryId?: number | null
}

const loading = ref(false)
const promotions = ref<Promotion[]>([])
const categories = ref<Category[]>([])
const products = ref<Product[]>([])
const showPromotionModal = ref(false)
const showAssignProductsModal = ref(false)
const editingPromotion = ref<Promotion | null>(null)
const selectedPromotion = ref<Promotion | null>(null)
const activeTab = ref<'promotions' | 'codes'>('promotions')

const { apiBase } = useApi()
const authStore = useAuthStore()

const promotionForm = reactive({
  name: '',
  description: '',
  type: 'PERCENTAGE' as 'PERCENTAGE' | 'FIXED',
  value: 0,
  banniere: '',
  startDate: '',
  endDate: '',
  isActive: true,
})

const assignForm = reactive({
  categoryId: null as number | null,
  productId: null as number | null,
})

const bannerFileInput = ref<HTMLInputElement | null>(null)
const bannerFile = ref<File | null>(null)
const bannerPreview = ref<string | null>(null)

const availableProducts = computed(() => {
  if (!selectedPromotion.value) return []
  const assignedIds = selectedPromotion.value.products?.map(p => p.product.id) || []
  return products.value.filter(p => !assignedIds.includes(p.id))
})

const orderPromoCodes = ref<any[]>([])

const displayedPromotions = computed(() =>
  activeTab.value === 'promotions' ? promotions.value : orderPromoCodes.value,
)

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const loadPromotions = async () => {
  loading.value = true
  try {
    const response = await fetch(`${apiBase}/api/promotions`, {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })
    if (response.ok) {
      promotions.value = await response.json()
    }
  } catch (err) {
    console.error('Erreur de chargement des promotions', err)
    alert('Erreur lors du chargement des promotions')
  } finally {
    loading.value = false
  }
}

const loadOrderPromoCodes = async () => {
  loading.value = true
  try {
    const response = await fetch(`${apiBase}/api/order-promo-codes`, {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })
    if (response.ok) {
      orderPromoCodes.value = await response.json()
    }
  } catch (err) {
    console.error('Erreur de chargement des codes promo', err)
    alert('Erreur lors du chargement des codes promo')
  } finally {
    loading.value = false
  }
}

const loadCategories = async () => {
  try {
    const response = await fetch(`${apiBase}/api/categories`, {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })
    if (response.ok) {
      categories.value = await response.json()
    }
  } catch (err) {
    console.error('Erreur de chargement des catégories', err)
  }
}

const loadProducts = async () => {
  try {
    const response = await fetch(`${apiBase}/api/products`, {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })
    if (response.ok) {
      products.value = await response.json()
    }
  } catch (err) {
    console.error('Erreur de chargement des produits', err)
  }
}

const onBannerFileSelected = (event: Event) => {
  const input = event.target as HTMLInputElement
  if (!input.files || input.files.length === 0) return

  const file = input.files[0]
  if (!file) return
  
  bannerFile.value = file
  
  // Créer une préview locale
  if (bannerPreview.value) {
    URL.revokeObjectURL(bannerPreview.value)
  }
  bannerPreview.value = URL.createObjectURL(file)

  // Reset pour pouvoir re-sélectionner le même fichier si besoin
  input.value = ''
}

const removeBanner = () => {
  if (bannerPreview.value) {
    URL.revokeObjectURL(bannerPreview.value)
    bannerPreview.value = null
  }
  bannerFile.value = null
  promotionForm.banniere = ''
  if (bannerFileInput.value) {
    bannerFileInput.value.value = ''
  }
}

const openPromotionForm = (promo?: Promotion) => {
  // Nettoyer la bannière avant d'ouvrir le formulaire
  if (bannerPreview.value) {
    URL.revokeObjectURL(bannerPreview.value)
    bannerPreview.value = null
  }
  bannerFile.value = null
  if (bannerFileInput.value) {
    bannerFileInput.value.value = ''
  }
  
  editingPromotion.value = promo || null
  if (promo) {
    promotionForm.name = promo.name
    promotionForm.description = promo.description || ''
    promotionForm.type = promo.type
    promotionForm.value = typeof promo.value === 'number' ? promo.value : Number(promo.value)
    promotionForm.banniere = promo.banniere || ''
    promotionForm.startDate = new Date(promo.startDate).toISOString().slice(0, 16)
    promotionForm.endDate = new Date(promo.endDate).toISOString().slice(0, 16)
    promotionForm.isActive = promo.isActive
  } else {
    resetPromotionForm()
  }
  showPromotionModal.value = true
}

const closePromotionForm = () => {
  showPromotionModal.value = false
  editingPromotion.value = null
  resetPromotionForm()
}

const orderPromoForm = reactive({
  name: '',
  description: '',
  code: '',
  type: 'PERCENTAGE' as 'PERCENTAGE' | 'FIXED',
  value: 0,
  startDate: '',
  endDate: '',
  isActive: true,
  minPurchase: undefined as number | undefined,
  maxUses: undefined as number | undefined,
})

const showOrderPromoModal = ref(false)

const resetOrderPromoForm = () => {
  orderPromoForm.name = ''
  orderPromoForm.description = ''
  orderPromoForm.code = ''
  orderPromoForm.type = 'PERCENTAGE'
  orderPromoForm.value = 0
  orderPromoForm.startDate = ''
  orderPromoForm.endDate = ''
  orderPromoForm.isActive = true
  orderPromoForm.minPurchase = undefined
  orderPromoForm.maxUses = undefined
}

const openPromotionFormForCode = () => {
  resetOrderPromoForm()
  showOrderPromoModal.value = true
}

const resetPromotionForm = () => {
  promotionForm.name = ''
  promotionForm.description = ''
  promotionForm.type = 'PERCENTAGE'
  promotionForm.value = 0
  promotionForm.banniere = ''
  promotionForm.startDate = ''
  promotionForm.endDate = ''
  promotionForm.isActive = true
  
  // Nettoyer la bannière
  if (bannerPreview.value) {
    URL.revokeObjectURL(bannerPreview.value)
    bannerPreview.value = null
  }
  bannerFile.value = null
  if (bannerFileInput.value) {
    bannerFileInput.value.value = ''
  }
}

const savePromotion = async () => {
  loading.value = true
  try {
    // Si un nouveau fichier bannière a été sélectionné, on l'upload maintenant
    if (bannerFile.value) {
      const formData = new FormData()
      formData.append('files', bannerFile.value as File)

      const uploadRes = await fetch(`${apiBase}/api/uploads/promotions`, {
        method: 'POST',
        headers: {
          Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
        },
        body: formData,
      })

      if (!uploadRes.ok) {
        throw new Error(`Erreur upload bannière: ${uploadRes.status}`)
      }

      const uploadData = await uploadRes.json()
      if (uploadData.url) {
        promotionForm.banniere = uploadData.url
      }

      // Nettoyage local
      if (bannerPreview.value) {
        URL.revokeObjectURL(bannerPreview.value)
        bannerPreview.value = null
      }
      bannerFile.value = null
      if (bannerFileInput.value) {
        bannerFileInput.value.value = ''
      }
    }

    const url = editingPromotion.value
      ? `${apiBase}/api/promotions/${editingPromotion.value.id}`
      : `${apiBase}/api/promotions`
    const method = editingPromotion.value ? 'PATCH' : 'POST'

    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
      body: JSON.stringify({
        ...promotionForm,
      }),
    })

    if (response.ok) {
      alert(editingPromotion.value ? 'Promotion modifiée avec succès' : 'Promotion créée avec succès')
      closePromotionForm()
      await loadPromotions()
    } else {
      const error = await response.json().catch(() => ({ message: 'Erreur' }))
      alert(error.message || 'Erreur lors de la sauvegarde')
    }
  } catch (err: any) {
    console.error('Erreur sauvegarde promotion', err)
    alert(`Erreur: ${err.message || 'Erreur lors de la sauvegarde'}`)
  } finally {
    loading.value = false
  }
}

const saveOrderPromo = async () => {
  loading.value = true
  try {
    const payload: any = {
      name: orderPromoForm.name,
      description: orderPromoForm.description || undefined,
      code: orderPromoForm.code,
      type: orderPromoForm.type,
      value: orderPromoForm.value,
      isActive: orderPromoForm.isActive,
      minPurchase: orderPromoForm.minPurchase ?? null,
      maxUses: orderPromoForm.maxUses ?? null,
    }

    if (orderPromoForm.startDate) {
      payload.startDate = orderPromoForm.startDate
    }
    if (orderPromoForm.endDate) {
      payload.endDate = orderPromoForm.endDate
    }

    const response = await fetch(`${apiBase}/api/order-promo-codes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
      body: JSON.stringify(payload),
    })

    if (response.ok) {
      alert('Code promo créé avec succès')
      showOrderPromoModal.value = false
      resetOrderPromoForm()
      await loadOrderPromoCodes()
    } else {
      const error = await response.json().catch(() => ({ message: 'Erreur' }))
      alert(error.message || 'Erreur lors de la sauvegarde du code promo')
    }
  } catch (err: any) {
    console.error('Erreur sauvegarde code promo', err)
    alert(`Erreur: ${err.message || 'Erreur lors de la sauvegarde du code promo'}`)
  } finally {
    loading.value = false
  }
}

const confirmDeletePromotion = async (promo: Promotion) => {
  if (!confirm(`Êtes-vous sûr de vouloir supprimer la promotion "${promo.name}" ?`)) {
    return
  }

  loading.value = true
  try {
    const response = await fetch(`${apiBase}/api/promotions/${promo.id}`, {
      method: 'DELETE',
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (response.ok) {
      alert('Promotion supprimée avec succès')
      await loadPromotions()
    } else {
      alert('Erreur lors de la suppression')
    }
  } catch (err) {
    console.error('Erreur suppression promotion', err)
    alert('Erreur lors de la suppression')
  } finally {
    loading.value = false
  }
}

const confirmDeleteOrderPromo = async (promo: any) => {
  if (!confirm(`Êtes-vous sûr de vouloir supprimer le code promo "${promo.name}" ?`)) {
    return
  }

  loading.value = true
  try {
    const response = await fetch(`${apiBase}/api/order-promo-codes/${promo.id}`, {
      method: 'DELETE',
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (response.ok) {
      alert('Code promo supprimé avec succès')
      await loadOrderPromoCodes()
    } else {
      alert('Erreur lors de la suppression du code promo')
    }
  } catch (err) {
    console.error('Erreur suppression code promo', err)
    alert('Erreur lors de la suppression du code promo')
  } finally {
    loading.value = false
  }
}

const toggleActive = async (promo: Promotion) => {
  loading.value = true
  try {
    const response = await fetch(`${apiBase}/api/promotions/${promo.id}/toggle-active`, {
      method: 'PATCH',
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (response.ok) {
      await loadPromotions()
    } else {
      alert('Erreur lors de la modification')
    }
  } catch (err) {
    console.error('Erreur toggle active', err)
    alert('Erreur lors de la modification')
  } finally {
    loading.value = false
  }
}

const openAssignProductsModal = async (promo: Promotion) => {
  selectedPromotion.value = promo
  assignForm.categoryId = null
  assignForm.productId = null
  // Recharger la promotion pour avoir les produits à jour
  try {
    const response = await fetch(`${apiBase}/api/promotions/${promo.id}`, {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })
    if (response.ok) {
      selectedPromotion.value = await response.json()
    }
  } catch (err) {
    console.error('Erreur chargement promotion', err)
  }
  showAssignProductsModal.value = true
}

const closeAssignProductsModal = () => {
  showAssignProductsModal.value = false
  selectedPromotion.value = null
  assignForm.categoryId = null
  assignForm.productId = null
}

const assignByCategory = async () => {
  if (!selectedPromotion.value || !assignForm.categoryId) return

  loading.value = true
  try {
    const response = await fetch(`${apiBase}/api/promotions/${selectedPromotion.value.id}/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
      body: JSON.stringify({
        categoryId: assignForm.categoryId,
      }),
    })

    if (response.ok) {
      selectedPromotion.value = await response.json()
      assignForm.categoryId = null
      alert('Produits assignés avec succès')
    } else {
      const error = await response.json().catch(() => ({ message: 'Erreur' }))
      alert(error.message || 'Erreur lors de l\'assignation')
    }
  } catch (err) {
    console.error('Erreur assignation catégorie', err)
    alert('Erreur lors de l\'assignation')
  } finally {
    loading.value = false
  }
}

const assignProduct = async () => {
  if (!selectedPromotion.value || !assignForm.productId) return

  loading.value = true
  try {
    const response = await fetch(`${apiBase}/api/promotions/${selectedPromotion.value.id}/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
      body: JSON.stringify({
        productIds: [assignForm.productId],
      }),
    })

    if (response.ok) {
      selectedPromotion.value = await response.json()
      assignForm.productId = null
      alert('Produit assigné avec succès')
    } else {
      const error = await response.json().catch(() => ({ message: 'Erreur' }))
      alert(error.message || 'Erreur lors de l\'assignation')
    }
  } catch (err) {
    console.error('Erreur assignation produit', err)
    alert('Erreur lors de l\'assignation')
  } finally {
    loading.value = false
  }
}

const removeProduct = async (productId: number) => {
  if (!selectedPromotion.value) return

  loading.value = true
  try {
    const response = await fetch(
      `${apiBase}/api/promotions/${selectedPromotion.value.id}/products/${productId}`,
      {
        method: 'DELETE',
        headers: {
          Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
        },
      }
    )

    if (response.ok) {
      selectedPromotion.value = await response.json()
      alert('Produit retiré avec succès')
    } else {
      alert('Erreur lors du retrait')
    }
  } catch (err) {
    console.error('Erreur retrait produit', err)
    alert('Erreur lors du retrait')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadPromotions()
  loadOrderPromoCodes()
  loadCategories()
  loadProducts()
})
</script>
