<template>
  <div class="p-8 space-y-8">
    <!-- Header -->
    <div>
      <div
        class="bg-black rounded-2xl shadow-xl p-6 mb-2 flex items-center justify-between"
      >
        <div>
          <h1 class="text-lg font-bold text-white mb-1">
            Produits & catégories
          </h1>
          <p class="text-white text-opacity-80 text-xs">
            Gérez votre catalogue de produits et les catégories associées
          </p>
        </div>
        <div class="flex items-center space-x-3">
          <button
            class="px-4 py-2 rounded-xl text-xs font-semibold text-black shadow-md hover:shadow-lg transition"
            style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
            @click="openCategoryForm()"
          >
            <span class="flex items-center">
              <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v12m6-6H6" />
              </svg>
              Nouvelle catégorie
            </span>
          </button>
          <button
            class="px-4 py-2 rounded-xl text-xs font-semibold text-black shadow-md hover:shadow-lg transition"
            style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
            @click="openSubCategoryForm()"
          >
            <span class="flex items-center">
              <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v12m6-6H6" />
              </svg>
              Nouvelle sous-catégorie
            </span>
          </button>
          <button
            class="px-4 py-2 rounded-xl text-xs font-semibold text-black shadow-md hover:shadow-lg transition"
            style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
            @click="openProductForm()"
          >
            <span class="flex items-center">
              <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v12m6-6H6" />
              </svg>
              Nouveau produit
            </span>
          </button>
        </div>
      </div>
      <p class="text-gray-500 text-xs">
        Gestion des produits et catégories via l'API backend.
      </p>
    </div>

    <!-- Tabs -->
    <div class="bg-white rounded-2xl shadow-lg">
      <div class="border-b border-gray-100 flex items-center justify-between px-4 pt-4">
        <div class="flex space-x-3 text-xs">
          <button
            class="px-3 py-2 rounded-t-xl font-semibold transition"
            :class="activeTab === 'products'
              ? 'bg-white text-[#DA9E19] border border-b-0 border-gray-200'
              : 'text-gray-500 hover:text-gray-700'"
            @click="activeTab = 'products'"
          >
            Produits
          </button>
          <button
            class="px-3 py-2 rounded-t-xl font-semibold transition"
            :class="activeTab === 'categories'
              ? 'bg-white text-[#DA9E19] border border-b-0 border-gray-200'
              : 'text-gray-500 hover:text-gray-700'"
            @click="activeTab = 'categories'"
          >
            Catégories
          </button>
          <button
            class="px-3 py-2 rounded-t-xl font-semibold transition"
            :class="activeTab === 'sub-categories'
              ? 'bg-white text-[#DA9E19] border border-b-0 border-gray-200'
              : 'text-gray-500 hover:text-gray-700'"
            @click="activeTab = 'sub-categories'"
          >
            Sous-catégories
          </button>
        </div>
      </div>

      <!-- Onglet Produits -->
      <div v-if="activeTab === 'products'" class="p-4 space-y-4 text-xs">
        <!-- Filtres -->
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div class="flex items-center gap-3">
            <div>
              <label class="block text-[11px] font-medium text-gray-700 mb-1">Recherche</label>
              <input
                v-model="productFilters.search"
                type="text"
                placeholder="Nom ou description..."
                class="w-56 rounded-xl border border-gray-200 px-3 py-2 text-[11px] text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
              />
            </div>
            <div>
              <label class="block text-[11px] font-medium text-gray-700 mb-1">Catégorie</label>
              <select
                v-model="productFilters.categoryId"
                class="w-40 rounded-xl border border-gray-200 px-3 py-2 text-[11px] text-[#6E6F70] bg-white focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
              >
                <option value="">Toutes</option>
                <option
                  v-for="cat in categories"
                  :key="cat.id"
                  :value="cat.id"
                >
                  {{ cat.name }}
                </option>
              </select>
            </div>
          </div>
          <p class="text-[11px] text-gray-400">
            Produits affichés: {{ filteredProducts.length }}
          </p>
        </div>

        <!-- Tableau produits -->
        <div class="border border-gray-100 rounded-2xl overflow-hidden">
          <table class="min-w-full text-left text-[11px]">
            <thead class="bg-gray-50 text-gray-500">
              <tr>
                <th class="px-3 py-2 font-medium">Produit</th>
                <th class="px-3 py-2 font-medium">Catégorie</th>
                <th class="px-3 py-2 font-medium">Prix</th>
                <th class="px-3 py-2 font-medium">Stock</th>
                <th class="px-3 py-2 font-medium">Statut</th>
                <th class="px-3 py-2 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="product in filteredProducts"
                :key="product.id"
                class="border-t border-gray-100 hover:bg-gray-50"
              >
                <td class="px-3 py-2">
                  <div class="flex items-center space-x-2">
                    <div
                      class="h-8 w-8 rounded-lg bg-gray-100 flex items-center justify-center text-[10px] text-gray-400 overflow-hidden"
                    >
                      <span v-if="!product.image && (!product.images || product.images.length === 0)">IMG</span>
                      <img
                        v-else
                        :src="product.image || (product.images && product.images.length > 0 ? (typeof product.images[0] === 'string' ? product.images[0] : (product.images[0] as any)?.url || '') : '')"
                        :alt="product.name"
                        class="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <div class="font-semibold text-gray-900">
                        {{ product.name }}
                      </div>
                      <div class="text-[10px] text-gray-400">
                        {{ product.description }}
                      </div>
                    </div>
                  </div>
                </td>
                <td class="px-3 py-2 text-gray-700">
                  <div v-if="product.subCategory">
                    <div class="font-semibold">{{ product.subCategory.name }}</div>
                    <div class="text-[10px] text-gray-400">{{ getCategoryName(product.subCategory.category?.id ?? null) }}</div>
                  </div>
                  <div v-else>
                    {{ getCategoryName(product.categoryId ?? null) }}
                  </div>
                </td>
                <td class="px-3 py-2 text-gray-900 font-semibold">
                  {{ typeof product.price === 'number' ? product.price.toFixed(2) : Number(product.price).toFixed(2) }} CFA
                </td>
                <td class="px-3 py-2 text-gray-700">
                  <span
                    v-if="product.stock > 0"
                    class="inline-flex items-center px-2 py-1 rounded-full text-[10px] bg-emerald-50 text-emerald-700"
                  >
                    {{ product.stock }}
                  </span>
                  <span
                    v-else
                    class="inline-flex items-center px-2 py-1 rounded-full text-[10px] bg-red-50 text-red-700 font-semibold"
                  >
                    Rupture de stock
                  </span>
                </td>
                <td class="px-3 py-2">
                  <span
                    class="inline-flex items-center px-2 py-1 rounded-full text-[10px]"
                    :class="product.isActive ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-500'"
                  >
                    <span
                      class="h-1.5 w-1.5 rounded-full mr-1.5"
                      :class="product.isActive ? 'bg-emerald-500' : 'bg-gray-400'"
                    ></span>
                    {{ product.isActive ? 'Actif' : 'Inactif' }}
                  </span>
                </td>
                <td class="px-3 py-2 text-right">
                  <button
                    class="text-[11px] text-blue-600 hover:text-blue-700 font-semibold mr-3"
                    @click="viewProductDetails(product)"
                  >
                    Voir
                  </button>
                  <button
                    class="text-[11px] text-[#DA9E19] hover:text-[#DBB536] font-semibold mr-3"
                    @click="openProductForm(product)"
                  >
                    Modifier
                  </button>
                  <button
                    class="text-[11px] text-red-500 hover:text-red-600 font-semibold"
                    @click="confirmDeleteProduct(product)"
                  >
                    Supprimer
                  </button>
                </td>
              </tr>

              <tr v-if="filteredProducts.length === 0">
                <td colspan="6" class="px-3 py-4 text-center text-[11px] text-gray-400">
                  Aucun produit pour le moment. Utilisez le bouton "Nouveau produit" pour en ajouter.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Onglet Sous-catégories -->
      <div v-else-if="activeTab === 'sub-categories'" class="p-4 space-y-4 text-xs">
        <p class="text-[11px] text-gray-500">
          Les sous-catégories permettent d'organiser vos produits de manière plus fine (ex: "Bougies parfumées" dans la catégorie "Bougies").
        </p>

          <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <label class="block text-[11px] font-medium text-gray-700 mb-1">Recherche</label>
            <input
              v-model="subCategorySearch"
              type="text"
              placeholder="Nom de sous-catégorie..."
              class="w-56 rounded-xl border border-gray-200 px-3 py-2 text-[11px] text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
            />
          </div>
          <p class="text-[11px] text-gray-400">
            Sous-catégories: {{ filteredSubCategories.length }}
          </p>
        </div>

        <div class="border border-gray-100 rounded-2xl overflow-hidden">
          <table class="min-w-full text-left text-[11px]">
            <thead class="bg-gray-50 text-gray-500">
              <tr>
                <th class="px-3 py-2 font-medium">Nom</th>
                <th class="px-3 py-2 font-medium">Catégorie parente</th>
                <th class="px-3 py-2 font-medium">Description</th>
                <th class="px-3 py-2 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="subCat in filteredSubCategories"
                :key="subCat.id"
                class="border-t border-gray-100 hover:bg-gray-50"
              >
                <td class="px-3 py-2 text-gray-900 font-semibold">
                  {{ subCat.name }}
                </td>
                <td class="px-3 py-2 text-gray-700">
                  {{ getCategoryName(subCat.categoryId) }}
                </td>
                <td class="px-3 py-2 text-gray-700">
                  {{ subCat.description || '—' }}
                </td>
                <td class="px-3 py-2 text-right">
                  <button
                    class="text-[11px] text-[#DA9E19] hover:text-[#DBB536] font-semibold mr-3"
                    @click="openSubCategoryForm(subCat)"
                  >
                    Modifier
                  </button>
                  <button
                    class="text-[11px] text-red-500 hover:text-red-600 font-semibold"
                    @click="confirmDeleteSubCategory(subCat)"
                  >
                    Supprimer
                  </button>
                </td>
              </tr>

              <tr v-if="filteredSubCategories.length === 0">
                <td colspan="4" class="px-3 py-4 text-center text-[11px] text-gray-400">
                  Aucune sous-catégorie pour le moment. Utilisez le bouton "Ajouter une sous-catégorie" pour en ajouter.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Onglet Catégories -->
      <div v-else class="p-4 space-y-4 text-xs">
        <p class="text-[11px] text-gray-500">
          Les catégories permettent d’organiser vos produits (ex: “Bougies”, “Coffrets cadeaux”, etc.).
        </p>

        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <label class="block text-[11px] font-medium text-gray-700 mb-1">Recherche</label>
            <input
              v-model="categorySearch"
              type="text"
              placeholder="Nom de catégorie..."
              class="w-56 rounded-xl border border-gray-200 px-3 py-2 text-[11px] text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
            />
          </div>
          <p class="text-[11px] text-gray-400">
            Catégories: {{ filteredCategories.length }}
          </p>
        </div>

        <div class="border border-gray-100 rounded-2xl overflow-hidden">
          <table class="min-w-full text-left text-[11px]">
            <thead class="bg-gray-50 text-gray-500">
              <tr>
                <th class="px-3 py-2 font-medium">Nom</th>
                <th class="px-3 py-2 font-medium">Description</th>
                <th class="px-3 py-2 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="cat in filteredCategories"
                :key="cat.id"
                class="border-t border-gray-100 hover:bg-gray-50"
              >
                <td class="px-3 py-2 text-gray-900 font-semibold">
                  {{ cat.name }}
                </td>
                <td class="px-3 py-2 text-gray-700">
                  {{ cat.description || '—' }}
                </td>
                <td class="px-3 py-2 text-right">
                  <button
                    class="text-[11px] text-[#DA9E19] hover:text-[#DBB536] font-semibold mr-3"
                    @click="openCategoryForm(cat)"
                  >
                    Modifier
                  </button>
                  <button
                    class="text-[11px] text-red-500 hover:text-red-600 font-semibold"
                    @click="confirmDeleteCategory(cat)"
                  >
                    Supprimer
                  </button>
                </td>
              </tr>

              <tr v-if="filteredCategories.length === 0">
                <td colspan="3" class="px-3 py-4 text-center text-[11px] text-gray-400">
                  Aucune catégorie pour le moment. Utilisez le bouton "Nouvelle catégorie" pour en ajouter.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Modale produit -->
    <div
      v-if="showProductModal"
      class="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 overflow-y-auto py-8"
    >
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col my-auto">
        <div class="flex items-center justify-between p-5 pb-3 border-b border-gray-100">
          <h3 class="text-base font-semibold text-gray-900">
            {{ editingProduct ? 'Modifier le produit' : 'Nouveau produit' }}
          </h3>
          <button
            class="text-gray-400 hover:text-gray-600 text-sm"
            @click="closeProductForm"
          >
            ✕
          </button>
        </div>

        <div class="overflow-y-auto flex-1 p-5">
          <div class="space-y-3">
          <div>
            <label class="block text-[11px] font-medium text-gray-700 mb-1">Nom du produit</label>
            <input
              v-model="productForm.name"
              type="text"
              class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
            />
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] font-medium text-gray-700 mb-1">Catégorie</label>
              <select
                v-model="productForm.categoryId"
                class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] bg-white focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
                @change="onCategoryChange"
              >
                <option :value="null">Sélectionner...</option>
                <option
                  v-for="cat in categories"
                  :key="cat.id"
                  :value="cat.id"
                >
                  {{ cat.name }}
                </option>
              </select>
            </div>
            <div>
              <label class="block text-[11px] font-medium text-gray-700 mb-1">Sous-catégorie (optionnel)</label>
              <select
                v-model="productForm.subCategoryId"
                class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] bg-white focus:outline-none focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                :disabled="!productForm.categoryId"
              >
                <option :value="null">
                  {{ productForm.categoryId ? 'Sélectionner une sous-catégorie (optionnel)...' : 'Sélectionnez d\'abord une catégorie' }}
                </option>
                <option
                  v-for="subCat in availableSubCategoriesForProduct"
                  :key="subCat.id"
                  :value="subCat.id"
                >
                  {{ subCat.name }}
                </option>
              </select>
            </div>
          </div>

          <!-- Prix & coûts -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label class="block text-[11px] font-medium text-gray-700 mb-1">Prix de vente (FCFA)</label>
              <input
                v-model.number="productForm.price"
                type="number"
                step="0.01"
                class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
              />
            </div>
            <div>
              <label class="block text-[11px] font-medium text-gray-700 mb-1">Prix d'achat (FCFA)</label>
              <input
                v-model.number="productForm.purchasePrice"
                type="number"
                step="0.01"
                class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
              />
            </div>
            <div>
              <label class="block text-[11px] font-medium text-gray-700 mb-1">Prix de revient (FCFA)</label>
              <input
                v-model.number="productForm.costPrice"
                type="number"
                step="0.01"
                class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
              />
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] font-medium text-gray-700 mb-1">Stock</label>
              <input
                v-model.number="productForm.stock"
                type="number"
                class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
              />
            </div>
            <div class="flex flex-col gap-3 mt-4 md:mt-6">
              <div class="flex items-center">
                <input
                  id="isActive"
                  v-model="productForm.isActive"
                  type="checkbox"
                  class="h-3 w-3 text-[#DA9E19] border-gray-300 rounded mr-2"
                />
                <label for="isActive" class="text-[11px] text-gray-700">
                  Produit actif (visible sur le site vitrine)
                </label>
              </div>
              <div class="flex items-center">
                <input
                  id="isFeatured"
                  v-model="productForm.isFeatured"
                  type="checkbox"
                  class="h-3 w-3 text-[#DA9E19] border-gray-300 rounded mr-2"
                />
                <label for="isFeatured" class="text-[11px] text-gray-700">
                  Produit phare
                </label>
              </div>
            </div>
          </div>

          <div>
            <label class="block text-[11px] font-medium text-gray-700 mb-1">Description</label>
            <textarea
              v-model="productForm.description"
              rows="3"
              class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
            ></textarea>
          </div>

          <!-- Personnalisations / customisations du produit -->
          <div>
            <label class="block text-[11px] font-medium text-gray-700 mb-1">
              Personnalisations du produit
            </label>
            <p class="text-[11px] text-gray-400 mb-2">
              Définissez ici les options de personnalisation (par exemple&nbsp;: Taille, Couleur). Ces données
              seront envoyées au backend en JSON.
            </p>

            <!-- Liste des personnalisations existantes -->
            <div v-if="productForm.customizations.length" class="space-y-2 mb-3">
              <div
                v-for="(cust, index) in productForm.customizations"
                :key="'cust-' + index"
                class="grid grid-cols-1 md:grid-cols-12 gap-2 items-center"
              >
                <div class="md:col-span-3">
                  <input
                    v-model="cust.name"
                    type="text"
                    placeholder="Nom (ex: Taille, Couleur)"
                    class="w-full rounded-xl border border-gray-200 px-3 py-2 text-[11px] text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
                  />
                </div>
                <div class="md:col-span-8">
                  <input
                    v-model="cust.optionsText"
                    type="text"
                    placeholder="Options séparées par des virgules (ex: S,M,L)"
                    class="w-full rounded-xl border border-gray-200 px-3 py-2 text-[11px] text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
                    @change="onCustomizationOptionsChange(index)"
                  />
                </div>
                <div class="md:col-span-1 flex justify-end">
                  <button
                    type="button"
                    class="px-2 py-1 rounded-xl text-[10px] font-semibold text-red-600 hover:bg-red-50"
                    @click="removeCustomization(index)"
                  >
                    Suppr.
                  </button>
                </div>
              </div>
            </div>

            <!-- Ajout d'une nouvelle personnalisation -->
            <div class="grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
              <div class="md:col-span-3">
                <input
                  v-model="newCustomizationName"
                  type="text"
                  placeholder="Nom (ex: Taille)"
                  class="w-full rounded-xl border border-gray-200 px-3 py-2 text-[11px] text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
                />
              </div>
              <div class="md:col-span-7">
                <input
                  v-model="newCustomizationOptionsText"
                  type="text"
                  placeholder="Options séparées par des virgules (ex: S,M,L)"
                  class="w-full rounded-xl border border-gray-200 px-3 py-2 text-[11px] text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
                />
              </div>
              <div class="md:col-span-2 flex justify-end">
                <button
                  type="button"
                  class="px-3 py-2 rounded-xl text-[11px] font-semibold text-white shadow-md hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                  style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
                  @click="addCustomization"
                >
                  Ajouter
                </button>
              </div>
            </div>
          </div>

          <!-- Photos du produit -->
          <div>
            <label class="block text-[11px] font-medium text-gray-700 mb-1">Photos du produit</label>
            <div class="space-y-3">
              <input
                ref="productFileInput"
                type="file"
                accept="image/*,video/*"
                multiple
                class="block w-full text-xs text-gray-700 file:mr-4 file:py-2 file:px-4
                       file:rounded-full file:border-0 file:text-xs file:font-semibold
                       file:bg-[#DA9E19] file:text-black hover:file:bg-[#DBB536]"
                @change="onProductFilesSelected"
              />

              <p class="text-[11px] text-gray-400">
                Vous pouvez sélectionner plusieurs images et vidéos. Elles seront affichées ci-dessous.
              </p>

              <div
                v-if="(productForm.images && productForm.images.length > 0) || productPreviews.length > 0 || (productForm.videos && productForm.videos.length > 0) || productVideoPreviews.length > 0"
                class="grid grid-cols-2 md:grid-cols-3 gap-3"
              >
                <!-- Images déjà enregistrées -->
                <div
                  v-for="(img, index) in (productForm.images || [])"
                  :key="'saved-product-' + index"
                  class="relative group cursor-pointer"
                  @click="openImage(img)"
                >
                  <img
                    :src="img"
                    alt="Image produit"
                    class="h-28 w-full object-cover rounded-xl border border-gray-200 shadow-sm group-hover:opacity-80 transition"
                  />
                  <button
                    type="button"
                    class="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 text-xs opacity-80 hover:opacity-100"
                    @click.stop="removeProductImage(index)"
                  >
                    ✕
                  </button>
                </div>

                <!-- Nouvelles images (préviews locales) -->
                <div
                  v-for="(img, index) in productPreviews"
                  :key="'local-product-' + index"
                  class="relative group cursor-pointer"
                  @click="openImage(img)"
                >
                  <img
                    :src="img"
                    alt="Image produit preview"
                    class="h-28 w-full object-cover rounded-xl border border-gray-200 shadow-sm group-hover:opacity-80 transition"
                  />
                  <button
                    type="button"
                    class="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 text-xs opacity-80 hover:opacity-100"
                    @click.stop="removeLocalProductImage(index)"
                  >
                    ✕
                  </button>
                </div>

                <!-- Vidéos URL (YouTube, Vimeo, etc.) -->
                <div
                  v-for="(video, index) in (productForm.videos || [])"
                  :key="'video-url-' + index"
                  class="relative group"
                >
                  <div class="h-28 w-full bg-gray-800 rounded-xl border border-gray-200 shadow-sm flex items-center justify-center">
                    <svg class="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                  <div class="absolute top-1 left-1 bg-black bg-opacity-60 text-white text-[9px] px-1.5 py-0.5 rounded">
                    VIDÉO
                  </div>
                  <button
                    type="button"
                    class="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 text-xs opacity-80 hover:opacity-100"
                    @click.stop="removeVideo(index)"
                  >
                    ✕
                  </button>
                </div>

                <!-- Vidéos locales (fichiers uploadés) -->
                <div
                  v-for="(video, index) in productVideoPreviews"
                  :key="'local-video-' + index"
                  class="relative group"
                >
                  <div class="h-28 w-full rounded-xl border border-gray-200 shadow-sm overflow-hidden relative">
                    <img
                      v-if="video.thumbnail"
                      :src="video.thumbnail"
                      alt="Video thumbnail"
                      class="h-full w-full object-cover"
                    />
                    <div v-else class="h-full w-full bg-gray-800 flex items-center justify-center">
                      <svg class="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                    <div class="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30">
                      <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                  </div>
                  <div class="absolute top-1 left-1 bg-black bg-opacity-60 text-white text-[9px] px-1.5 py-0.5 rounded">
                    VIDÉO
                  </div>
                  <button
                    type="button"
                    class="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 text-xs opacity-80 hover:opacity-100"
                    @click.stop="removeLocalVideo(index)"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <p v-else class="text-[11px] text-gray-400">
                Aucune image ou vidéo pour le moment.
              </p>
            </div>
          </div>

          <!-- Vidéos du produit -->
          <div>
            <label class="block text-[11px] font-medium text-gray-700 mb-1">Vidéos du produit</label>
            <div class="space-y-3">
              <div class="flex gap-2">
                <input
                  v-model="newVideoUrl"
                  type="text"
                  placeholder="URL de la vidéo (YouTube, Vimeo, etc.)"
                  class="flex-1 rounded-xl border border-gray-200 px-3 py-2 text-[11px] text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
                  @keyup.enter="addVideoUrl"
                />
                <button
                  type="button"
                  @click="addVideoUrl"
                  class="px-4 py-2 rounded-xl text-[11px] font-semibold text-white shadow-md hover:shadow-lg transition"
                  style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
                >
                  Ajouter
                </button>
              </div>

              <p class="text-[11px] text-gray-400">
                Entrez l'URL complète de la vidéo (ex: https://www.youtube.com/watch?v=...). Les vidéos apparaîtront dans la galerie ci-dessus.
              </p>
            </div>
          </div>

            <div class="flex justify-end space-x-3 pt-2">
              <button
                class="px-3 py-2 rounded-xl text-[11px] font-semibold text-gray-600 hover:bg-gray-100"
                @click="closeProductForm"
              >
                Annuler
              </button>
              <button
                :disabled="loading"
                class="px-4 py-2 rounded-xl text-[11px] font-semibold text-white shadow-md hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
                @click="saveProduct"
              >
                <svg v-if="loading" class="animate-spin -ml-1 mr-2 h-3 w-3 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {{ loading ? 'Enregistrement...' : 'Enregistrer' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modale détails produit -->
    <div
      v-if="showProductDetailsModal && viewingProduct"
      class="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 overflow-y-auto py-8"
      @click.self="closeProductDetails"
    >
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col my-auto">
        <div class="flex items-center justify-between p-5 pb-3 border-b border-gray-100">
          <h3 class="text-base font-semibold text-gray-900">
            Fiche produit
          </h3>
          <button
            class="text-gray-400 hover:text-gray-600 text-sm"
            @click="closeProductDetails"
          >
            ✕
          </button>
        </div>

        <div class="overflow-y-auto flex-1 p-5">
          <div class="space-y-4">
            <!-- Images et vidéos du produit -->
            <div v-if="productGalleryItems.length > 0" class="mb-4">
              <label class="block text-[11px] font-medium text-gray-500 mb-2">Photos et vidéos du produit</label>
              <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
                <!-- Images -->
                <div
                  v-for="(item, index) in productGalleryItems"
                  :key="item.type + '-' + index"
                  class="relative group"
                  :class="item.type === 'image' ? 'cursor-pointer' : ''"
                  @click="item.type === 'image' ? openImage(item.url) : null"
                >
                  <!-- Image -->
                  <template v-if="item.type === 'image'">
                    <img
                      :src="item.url"
                      alt="Image produit"
                      class="h-32 w-full object-cover rounded-xl border border-gray-200 shadow-sm group-hover:opacity-80 transition"
                    />
                  </template>
                  <!-- Vidéo -->
                  <template v-else>
                    <div 
                      class="h-32 w-full rounded-xl border border-gray-200 shadow-sm overflow-hidden relative bg-gray-800 flex items-center justify-center cursor-pointer hover:bg-gray-700 transition"
                      @click="openVideo(item.url)"
                    >
                      <svg class="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                      <div class="absolute top-1 left-1 bg-black bg-opacity-60 text-white text-[9px] px-1.5 py-0.5 rounded">
                        VIDÉO
                      </div>
                    </div>
                  </template>
                </div>
              </div>
            </div>

            <!-- Informations principales -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-[11px] font-medium text-gray-500 mb-1">Nom</label>
                <p class="text-sm font-semibold text-gray-900">{{ viewingProduct.name }}</p>
              </div>
              <div>
                <label class="block text-[11px] font-medium text-gray-500 mb-1">Prix de vente</label>
                <p class="text-sm font-semibold text-gray-900">
                  {{ typeof viewingProduct.price === 'number' ? viewingProduct.price.toFixed(2) : Number(viewingProduct.price).toFixed(2) }} CFA
                </p>
              </div>
              <div v-if="(viewingProduct as any).purchasePrice !== undefined && (viewingProduct as any).purchasePrice !== null">
                <label class="block text-[11px] font-medium text-gray-500 mb-1">Prix d'achat</label>
                <p class="text-sm font-semibold text-gray-900">
                  {{ typeof (viewingProduct as any).purchasePrice === 'number'
                    ? (viewingProduct as any).purchasePrice.toFixed(2)
                    : Number((viewingProduct as any).purchasePrice).toFixed(2)
                  }} CFA
                </p>
              </div>
              <div v-if="(viewingProduct as any).costPrice !== undefined && (viewingProduct as any).costPrice !== null">
                <label class="block text-[11px] font-medium text-gray-500 mb-1">Prix de revient</label>
                <p class="text-sm font-semibold text-gray-900">
                  {{ typeof (viewingProduct as any).costPrice === 'number'
                    ? (viewingProduct as any).costPrice.toFixed(2)
                    : Number((viewingProduct as any).costPrice).toFixed(2)
                  }} CFA
                </p>
              </div>
              <div>
                <label class="block text-[11px] font-medium text-gray-500 mb-1">Stock</label>
                <p class="text-sm font-semibold text-gray-900">{{ viewingProduct.stock }}</p>
              </div>
              <div>
                <label class="block text-[11px] font-medium text-gray-500 mb-1">Statut</label>
                <span
                  class="inline-flex items-center px-2 py-1 rounded-full text-xs"
                  :class="viewingProduct.isActive ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-500'"
                >
                  <span
                    class="h-1.5 w-1.5 rounded-full mr-1.5"
                    :class="viewingProduct.isActive ? 'bg-emerald-500' : 'bg-gray-400'"
                  ></span>
                  {{ viewingProduct.isActive ? 'Actif' : 'Inactif' }}
                </span>
              </div>
              <div>
                <label class="block text-[11px] font-medium text-gray-500 mb-1">Catégorie</label>
                <p class="text-sm text-gray-900">
                  <span v-if="viewingProduct.subCategory">
                    {{ viewingProduct.subCategory.name }} 
                    <span class="text-gray-500">({{ getCategoryName(viewingProduct.subCategory.category?.id ?? null) }})</span>
                  </span>
                  <span v-else>
                    {{ getCategoryName(viewingProduct.categoryId ?? null) }}
                  </span>
                </p>
              </div>
            </div>

            <!-- Description -->
            <div v-if="viewingProduct.description">
              <label class="block text-[11px] font-medium text-gray-500 mb-1">Description</label>
              <p class="text-sm text-gray-700 whitespace-pre-wrap">{{ viewingProduct.description }}</p>
            </div>

            <!-- Personnalisations / customisations -->
            <div
              v-if="(viewingProduct as any).customizationOptions && Object.keys((viewingProduct as any).customizationOptions).length"
              class="mt-4"
            >
              <label class="block text-[11px] font-medium text-gray-500 mb-1">
                Personnalisations disponibles
              </label>
              <div class="space-y-1">
                <div
                  v-for="(options, name) in (viewingProduct as any).customizationOptions"
                  :key="'view-cust-' + name"
                  class="text-sm text-gray-700"
                >
                  <span class="font-semibold">{{ name }} :</span>
                  <span>
                    {{
                      Array.isArray(options)
                        ? options.join(', ')
                        : ''
                    }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="p-5 pt-3 border-t border-gray-100 flex justify-end space-x-3">
          <button
            class="px-4 py-2 rounded-xl text-[11px] font-semibold text-white shadow-md hover:shadow-lg transition"
            style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
            @click="openProductForm(viewingProduct); closeProductDetails()"
          >
            Modifier
          </button>
          <button
            class="px-3 py-2 rounded-xl text-[11px] font-semibold text-gray-600 hover:bg-gray-100"
            @click="closeProductDetails"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>

    <!-- Modale catégorie -->
    <div
      v-if="showCategoryModal"
      class="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md p-5 text-xs">
        <div class="flex items-center justify-between mb-3">
          <h3 class="text-base font-semibold text-gray-900">
            {{ editingCategory ? 'Modifier la catégorie' : 'Nouvelle catégorie' }}
          </h3>
          <button
            class="text-gray-400 hover:text-gray-600 text-sm"
            @click="closeCategoryForm"
          >
            ✕
          </button>
        </div>

        <div class="space-y-3">
          <div>
            <label class="block text-[11px] font-medium text-gray-700 mb-1">Nom de la catégorie</label>
            <input
              v-model="categoryForm.name"
              type="text"
              class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
            />
          </div>
          <div>
            <label class="block text-[11px] font-medium text-gray-700 mb-1">Description</label>
            <textarea
              v-model="categoryForm.description"
              rows="3"
              class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
            ></textarea>
          </div>

          <div class="flex justify-end space-x-3 pt-2">
            <button
              class="px-3 py-2 rounded-xl text-[11px] font-semibold text-gray-600 hover:bg-gray-100"
              @click="closeCategoryForm"
            >
              Annuler
            </button>
            <button
              :disabled="loading"
              class="px-4 py-2 rounded-xl text-[11px] font-semibold text-white shadow-md hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
              @click="saveCategory"
            >
              <svg v-if="loading" class="animate-spin -ml-1 mr-2 h-3 w-3 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {{ loading ? 'Enregistrement...' : 'Enregistrer' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modale sous-catégorie -->
    <div
      v-if="showSubCategoryModal"
      class="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md p-5 text-xs">
        <div class="flex items-center justify-between mb-3">
          <h3 class="text-base font-semibold text-gray-900">
            {{ editingSubCategory ? 'Modifier la sous-catégorie' : 'Nouvelle sous-catégorie' }}
          </h3>
          <button
            class="text-gray-400 hover:text-gray-600 text-sm"
            @click="closeSubCategoryForm"
          >
            ✕
          </button>
        </div>

        <div class="space-y-3">
          <div>
            <label class="block text-[11px] font-medium text-gray-700 mb-1">Catégorie parente</label>
            <select
              v-model="subCategoryForm.categoryId"
              class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] bg-white focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
            >
              <option :value="null">Sélectionner...</option>
              <option
                v-for="cat in categories"
                :key="cat.id"
                :value="cat.id"
              >
                {{ cat.name }}
              </option>
            </select>
          </div>
          <div>
            <label class="block text-[11px] font-medium text-gray-700 mb-1">Nom de la sous-catégorie</label>
            <input
              v-model="subCategoryForm.name"
              type="text"
              class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
            />
          </div>
          <div>
            <label class="block text-[11px] font-medium text-gray-700 mb-1">Description</label>
            <textarea
              v-model="subCategoryForm.description"
              rows="3"
              class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
            ></textarea>
          </div>

          <div class="flex justify-end space-x-3 pt-2">
            <button
              class="px-3 py-2 rounded-xl text-[11px] font-semibold text-gray-600 hover:bg-gray-100"
              @click="closeSubCategoryForm"
            >
              Annuler
            </button>
            <button
              :disabled="loading"
              class="px-4 py-2 rounded-xl text-[11px] font-semibold text-white shadow-md hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
              @click="saveSubCategory"
            >
              <svg v-if="loading" class="animate-spin -ml-1 mr-2 h-3 w-3 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {{ loading ? 'Enregistrement...' : 'Enregistrer' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Alertes -->
    <div v-if="errorMessage" class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
      {{ errorMessage }}
    </div>
    <div
      v-if="successMessage"
      class="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
    >
      {{ successMessage }}
    </div>

    <!-- Aperçu plein écran d'une image -->
    <div
      v-if="selectedImage"
      class="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
      @click="selectedImage = null"
    >
      <div class="max-w-5xl max-h-[90vh] px-4">
        <img
          :src="selectedImage"
          alt="Aperçu"
          class="max-h-[90vh] w-auto mx-auto rounded-2xl shadow-2xl border border-gray-700"
        />
        <p class="mt-3 text-center text-sm text-gray-200">
          Cliquez n'importe où pour fermer
        </p>
      </div>
    </div>

    <!-- Modal de visionnage vidéo -->
    <div
      v-if="selectedVideo"
      class="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
      @click="selectedVideo = null"
    >
      <div class="max-w-5xl w-full px-4">
        <div class="relative bg-black rounded-2xl overflow-hidden" style="padding-bottom: 56.25%;">
          <iframe
            :src="getEmbedVideoUrl(selectedVideo)"
            class="absolute top-0 left-0 w-full h-full"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
        <p class="mt-3 text-center text-sm text-gray-200">
          Cliquez n'importe où pour fermer
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Les imports Vue (ref, reactive, computed, watch, onMounted) sont auto-importés par Nuxt
definePageMeta({
  layout: 'admin',
  middleware: 'admin-auth',
})

type Category = {
  id: number
  name: string
  description?: string
}

type SubCategory = {
  id: number
  name: string
  description?: string
  categoryId: number
  category?: { id: number; name: string }
}

type ProductCustomization = {
  name: string
  options: string[]
  // Utilisé uniquement côté frontend pour l'édition conviviale
  optionsText?: string
}

type CustomizationOptionsObject = Record<string, string[]>

type Product = {
  id: number
  name: string
  description?: string
  price: number
  // Prix d'achat (coût d'acquisition)
  purchasePrice?: number
  // Prix de revient (coût complet)
  costPrice?: number
  stock: number
  image?: string // Image principale (maintenu pour compatibilité)
  images?: Array<{ id: number; url: string; isMain: boolean }> | string[] // Images du produit
  videos?: Array<{ id: number; url: string }> | string[] // Vidéos du produit
  categoryId?: number | null
  category?: { id: number; name: string }
  subCategoryId?: number | null
  subCategory?: { id: number; name: string; category?: { id: number; name: string } }
  isActive: boolean
  isFeatured?: boolean
  // Champ JSON côté API : objet { [nomOption]: string[] }
  customizationOptions?: CustomizationOptionsObject
}

const activeTab = ref<'products' | 'categories' | 'sub-categories'>('products')
const loading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

const { apiBase } = useApi()
const authStore = useAuthStore()
const loadingStore = useLoadingStore()

// Données depuis l'API
const categories = ref<Category[]>([])
const subCategories = ref<SubCategory[]>([])
const products = ref<Product[]>([])

// Filtres produits
const productFilters = reactive({
  search: '',
  categoryId: '' as string | '',
})

const filteredProducts = computed(() => {
  return products.value.filter((p) => {
    const matchSearch =
      !productFilters.search ||
      p.name.toLowerCase().includes(productFilters.search.toLowerCase()) ||
      (p.description || '').toLowerCase().includes(productFilters.search.toLowerCase())

    const matchCategory =
      !productFilters.categoryId || p.categoryId === Number(productFilters.categoryId)

    return matchSearch && matchCategory
  })
})

// Filtres catégories
const categorySearch = ref('')
const filteredCategories = computed(() => {
  if (!categorySearch.value) return categories.value
  return categories.value.filter((c) =>
    c.name.toLowerCase().includes(categorySearch.value.toLowerCase()),
  )
})

// Filtres sous-catégories
const subCategorySearch = ref('')
const filteredSubCategories = computed(() => {
  if (!subCategorySearch.value) return subCategories.value
  return subCategories.value.filter((sc) =>
    sc.name.toLowerCase().includes(subCategorySearch.value.toLowerCase()),
  )
})

// Sous-catégories disponibles pour le formulaire de produit (filtrées par catégorie sélectionnée)
const availableSubCategoriesForProduct = computed(() => {
  if (!productForm.categoryId) {
    // Si aucune catégorie n'est sélectionnée, ne pas afficher de sous-catégories
    return []
  }
  // Filtrer les sous-catégories de la catégorie sélectionnée
  return subCategories.value.filter(sc => sc.categoryId === productForm.categoryId)
})

const showProductModal = ref(false)
const showProductDetailsModal = ref(false)
const viewingProduct = ref<Product | null>(null)
const showCategoryModal = ref(false)
const showSubCategoryModal = ref(false)

const editingProduct = ref<Product | null>(null)
const editingCategory = ref<Category | null>(null)
const editingSubCategory = ref<SubCategory | null>(null)

const productForm = reactive({
  name: '',
  description: '',
  price: 0,
  purchasePrice: 0,
  costPrice: 0,
  stock: 0,
  categoryId: null as number | null,
  subCategoryId: null as number | null,
  isActive: true,
  isFeatured: false,
  images: [] as string[],
  videos: [] as string[],
  customizations: [] as ProductCustomization[],
})

const subCategoryForm = reactive({
  name: '',
  description: '',
  categoryId: null as number | null,
})

// Fonctions pour charger les données depuis l'API
const loadSubCategories = async () => {
  try {
    await authStore.checkAuth()
    const response = await fetch(`${apiBase}/api/sub-categories`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (!response.ok) {
      throw new Error(`Erreur lors du chargement des sous-catégories: ${response.status}`)
    }

    subCategories.value = await response.json()
  } catch (err: any) {
    console.error('Erreur de chargement des sous-catégories', err)
    errorMessage.value = err.message || 'Impossible de charger les sous-catégories.'
  }
}

const loadCategories = async () => {
  try {
    await authStore.checkAuth()
    const response = await fetch(`${apiBase}/api/categories`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (!response.ok) {
      throw new Error(`Erreur lors du chargement des catégories: ${response.status}`)
    }

    categories.value = await response.json()
  } catch (err: any) {
    console.error('Erreur de chargement des catégories', err)
    errorMessage.value = err.message || 'Impossible de charger les catégories.'
  }
}

const loadProducts = async () => {
  try {
    await authStore.checkAuth()
    const response = await fetch(`${apiBase}/api/products`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (!response.ok) {
      throw new Error(`Erreur lors du chargement des produits: ${response.status}`)
    }

    const data = await response.json()
    // Transformer les images et vidéos de la structure backend vers la structure frontend
    products.value = data.map((p: any) => ({
      ...p,
      images: p.images ? p.images.map((img: any) => img.url) : [],
      videos: p.videos ? p.videos.map((video: any) => typeof video === 'string' ? video : video.url) : [],
      image: p.images && p.images.length > 0 ? p.images[0].url : undefined,
    }))
  } catch (err: any) {
    console.error('Erreur de chargement des produits', err)
    errorMessage.value = err.message || 'Impossible de charger les produits.'
  }
}

const productFileInput = ref<HTMLInputElement | null>(null)
const productFiles = ref<File[]>([])
const productPreviews = ref<string[]>([])
const productVideoFiles = ref<File[]>([])
const productVideoPreviews = ref<{ url: string; thumbnail: string; file: File }[]>([])
const selectedImage = ref<string | null>(null)
const selectedVideo = ref<string | null>(null)
const newVideoUrl = ref('')

// Gestion des personnalisations / customisations
const newCustomizationName = ref('')
const newCustomizationOptionsText = ref('')

const addCustomization = () => {
  const name = newCustomizationName.value.trim()
  const optionsRaw = newCustomizationOptionsText.value.trim()

  if (!name || !optionsRaw) {
    return
  }

  const options = optionsRaw
    .split(',')
    .map((o) => o.trim())
    .filter((o) => o.length > 0)

  if (!options.length) {
    return
  }

  productForm.customizations.push({
    name,
    options,
    optionsText: options.join(', '),
  })

  newCustomizationName.value = ''
  newCustomizationOptionsText.value = ''
}

const removeCustomization = (index: number) => {
  productForm.customizations.splice(index, 1)
}

const onCustomizationOptionsChange = (index: number) => {
  const item = productForm.customizations[index]
  if (!item) return

  const text = (item.optionsText || '').trim()
  if (!text) {
    item.options = []
    return
  }

  const options = text
    .split(',')
    .map((o) => o.trim())
    .filter((o) => o.length > 0)

  item.options = options
  item.optionsText = options.join(', ')
}

const categoryForm = reactive({
  name: '',
  description: '',
})

const getCategoryName = (id: number | null) => {
  if (id == null) return '—'
  const cat = categories.value.find((c) => c.id === id)
  return cat ? cat.name : '—'
}

const onCategoryChange = () => {
  // Si on change de catégorie, vérifier si la sous-catégorie sélectionnée appartient toujours à la nouvelle catégorie
  if (productForm.categoryId && productForm.subCategoryId) {
    const selectedSubCat = subCategories.value.find(sc => sc.id === productForm.subCategoryId)
    // Si la sous-catégorie sélectionnée n'appartient pas à la nouvelle catégorie, la réinitialiser
    if (selectedSubCat && selectedSubCat.categoryId !== productForm.categoryId) {
      productForm.subCategoryId = null
    }
  }
}

const resetProductForm = () => {
  productForm.name = ''
  productForm.description = ''
  productForm.price = 0
  productForm.purchasePrice = 0
  productForm.costPrice = 0
  productForm.stock = 0
  productForm.categoryId = null
  productForm.subCategoryId = null
  productForm.isActive = true
  productForm.isFeatured = false
  productForm.images = []
  productForm.videos = []
  productForm.customizations = []
  newCustomizationName.value = ''
  newCustomizationOptionsText.value = ''
  // Nettoyer les préviews locales
  productPreviews.value.forEach(url => URL.revokeObjectURL(url))
  productPreviews.value = []
  productFiles.value = []
  // Nettoyer les vidéos locales
  productVideoPreviews.value.forEach(video => {
    URL.revokeObjectURL(video.url)
  })
  productVideoPreviews.value = []
  productVideoFiles.value = []
}

const resetCategoryForm = () => {
  categoryForm.name = ''
  categoryForm.description = ''
}

const openProductForm = (product?: Product) => {
  // Nettoyer les préviews locales avant d'ouvrir le formulaire
  productPreviews.value.forEach(url => URL.revokeObjectURL(url))
  productPreviews.value = []
  productFiles.value = []
  // Nettoyer les vidéos locales
  productVideoPreviews.value.forEach(video => {
    URL.revokeObjectURL(video.url)
  })
  productVideoPreviews.value = []
  productVideoFiles.value = []
  
  if (product) {
    editingProduct.value = product
    productForm.name = product.name
    productForm.description = product.description || ''
    productForm.price = typeof product.price === 'number' ? product.price : Number(product.price)
    productForm.purchasePrice = product.purchasePrice !== undefined
      ? (typeof product.purchasePrice === 'number' ? product.purchasePrice : Number(product.purchasePrice))
      : 0
    productForm.costPrice = product.costPrice !== undefined
      ? (typeof product.costPrice === 'number' ? product.costPrice : Number(product.costPrice))
      : 0
    productForm.stock = product.stock
    productForm.categoryId = (product.categoryId ?? null) as number | null
    productForm.subCategoryId = (product.subCategoryId ?? null) as number | null
    productForm.isActive = product.isActive
    productForm.isFeatured = product.isFeatured || false
    // Extraire les URLs si c'est un tableau d'objets
    productForm.images = Array.isArray(product.images) 
      ? product.images.map((img: any) => typeof img === 'string' ? img : img.url)
      : []
    // Extraire les URLs des vidéos
    productForm.videos = Array.isArray(product.videos) 
      ? product.videos.map((video: any) => typeof video === 'string' ? video : video.url)
      : []
    // Personnalisations / customisations (champ API: customizationOptions)
    const rawCustomizations = (product as any).customizationOptions

    if (rawCustomizations && typeof rawCustomizations === 'object' && !Array.isArray(rawCustomizations)) {
      // Format objet attendu par l'API : { Taille: ['S','M','L'], Couleur: ['Rouge','Bleu'] }
      productForm.customizations = Object.entries(rawCustomizations as CustomizationOptionsObject).map(
        ([name, options]) => {
          const opts = Array.isArray(options) ? options : []
          return {
            name: name || '',
            options: opts,
            optionsText: opts.join(', '),
          } as ProductCustomization
        },
      )
    } else if (Array.isArray(rawCustomizations)) {
      // Compatibilité si l'API renvoie encore un tableau
      productForm.customizations = rawCustomizations.map((c: any) => {
        const opts = Array.isArray(c.options) ? c.options : []
        return {
          name: c.name || '',
          options: opts,
          optionsText: opts.join(', '),
        } as ProductCustomization
      })
    } else {
      productForm.customizations = []
    }
  } else {
    editingProduct.value = null
    resetProductForm()
  }
  showProductModal.value = true
}

const closeProductForm = () => {
  showProductModal.value = false
}

const viewProductDetails = (product: Product) => {
  viewingProduct.value = product
  showProductDetailsModal.value = true
}

// Liste unifiée des images et vidéos pour la galerie de la fiche produit
const productGalleryItems = computed(() => {
  if (!viewingProduct.value) return []
  
  const items: Array<{ type: 'image' | 'video'; url: string }> = []
  
  // Ajouter toutes les images
  if (viewingProduct.value.images && Array.isArray(viewingProduct.value.images)) {
    const images = viewingProduct.value.images.map((img: any) => typeof img === 'string' ? img : img.url)
    images.forEach((img: string) => {
      items.push({ type: 'image', url: img })
    })
  }
  
  // Ajouter toutes les vidéos
  if (viewingProduct.value.videos && Array.isArray(viewingProduct.value.videos)) {
    const videos = viewingProduct.value.videos.map((video: any) => typeof video === 'string' ? video : video.url)
    videos.forEach((video: string) => {
      items.push({ type: 'video', url: video })
    })
  }
  
  return items
})

const closeProductDetails = () => {
  showProductDetailsModal.value = false
  viewingProduct.value = null
}

const saveProduct = async () => {
  errorMessage.value = ''
  successMessage.value = ''

  if (!productForm.name.trim()) {
    errorMessage.value = 'Veuillez renseigner un nom de produit.'
    alert('Veuillez renseigner un nom de produit.')
    return
  }

  // Validation : le produit doit avoir au moins une catégorie
  if (!productForm.categoryId) {
    errorMessage.value = 'Veuillez sélectionner une catégorie.'
    alert('Veuillez sélectionner une catégorie.')
    return
  }

  loading.value = true
  loadingStore.show('Sauvegarde en cours...')

  try {
    await authStore.checkAuth()

    // Si des nouveaux fichiers ont été sélectionnés, on les upload maintenant
    if (productFiles.value.length > 0) {
      // Valider les fichiers avant l'upload
      for (const file of productFiles.value) {
        if (!file.type || (!file.type.startsWith('image/') && !file.type.startsWith('video/'))) {
          throw new Error(`Le fichier "${file.name}" n'a pas un type valide (image ou vidéo)`)
        }
        if (file.size === 0) {
          throw new Error(`Le fichier "${file.name}" est vide`)
        }
      }
      
      const formData = new FormData()
      productFiles.value.forEach(file => formData.append('files', file))

      const uploadRes = await fetch(`${apiBase}/api/uploads/products`, {
        method: 'POST',
        headers: {
          Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
        },
        body: formData,
      })

      if (!uploadRes.ok) {
        const errorData = await uploadRes.json().catch(() => ({ message: 'Erreur inconnue' }))
        throw new Error(errorData.message || `Erreur upload produits: ${uploadRes.status}`)
      }

      const uploadData = await uploadRes.json()
      if (Array.isArray(uploadData.urls)) {
        // On ajoute les nouvelles URLs aux anciennes
        productForm.images.push(...uploadData.urls)
      }

      // Nettoyage local
      productPreviews.value.forEach(url => URL.revokeObjectURL(url))
      productPreviews.value = []
      productFiles.value = []
    }

    // Si des nouveaux fichiers vidéo ont été sélectionnés, on les upload maintenant
    if (productVideoFiles.value.length > 0) {
      // Valider les fichiers vidéo avant l'upload
      for (const file of productVideoFiles.value) {
        if (!file.type || !file.type.startsWith('video/')) {
          throw new Error(`Le fichier "${file.name}" n'est pas une vidéo valide`)
        }
        if (file.size === 0) {
          throw new Error(`Le fichier vidéo "${file.name}" est vide`)
        }
      }
      
      const formData = new FormData()
      productVideoFiles.value.forEach(file => formData.append('files', file))

      const uploadRes = await fetch(`${apiBase}/api/uploads/products`, {
        method: 'POST',
        headers: {
          Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
        },
        body: formData,
      })

      if (!uploadRes.ok) {
        const errorData = await uploadRes.json().catch(() => ({ message: 'Erreur inconnue' }))
        throw new Error(errorData.message || `Erreur upload vidéos: ${uploadRes.status}`)
      }

      const uploadData = await uploadRes.json()
      if (Array.isArray(uploadData.urls)) {
        // On ajoute les nouvelles URLs aux vidéos existantes
        if (!productForm.videos) {
          productForm.videos = []
        }
        productForm.videos.push(...uploadData.urls)
      }

      // Nettoyage local
      productVideoPreviews.value.forEach(video => {
        URL.revokeObjectURL(video.url)
      })
      productVideoPreviews.value = []
      productVideoFiles.value = []
    }

    // Préparer le payload : on peut avoir categoryId et subCategoryId en même temps
    const payload: any = {
      name: productForm.name,
      description: productForm.description || undefined,
      price: productForm.price,
      purchasePrice: productForm.purchasePrice || undefined,
      costPrice: productForm.costPrice || undefined,
      stock: productForm.stock,
      categoryId: productForm.categoryId || undefined,
      subCategoryId: productForm.subCategoryId || undefined,
      isActive: productForm.isActive,
      isFeatured: productForm.isFeatured,
      images: productForm.images,
      videos: productForm.videos,
      // Champ attendu par l'API : customizationOptions (objet)
      // Exemple : { Taille: ['S','M','L'], Couleur: ['Rouge','Bleu'] }
      customizationOptions: productForm.customizations.reduce((acc, c) => {
        const name = c.name.trim()
        if (!name || !c.options || !c.options.length) return acc
        acc[name] = c.options
        return acc
      }, {} as CustomizationOptionsObject),
    }

    let response: Response
    if (editingProduct.value) {
      // Mise à jour
      response = await fetch(`${apiBase}/api/products/${editingProduct.value.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
        },
        body: JSON.stringify(payload),
      })
    } else {
      // Création
      response = await fetch(`${apiBase}/api/products`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
        },
        body: JSON.stringify(payload),
      })
    }

    if (!response.ok) {
      let msg = `Erreur lors de la sauvegarde: ${response.status}`
      try {
        const errData = await response.json()
        if (errData.message) msg = errData.message
      } catch {}
      throw new Error(msg)
    }

    successMessage.value = 'Produit enregistré avec succès.'
    alert('Produit enregistré avec succès.')
    
    // Recharger les produits
    await loadProducts()
    closeProductForm()
  } catch (err: any) {
    console.error('Erreur de sauvegarde du produit', err)
    errorMessage.value = err.message || "Impossible d'enregistrer le produit."
    alert(`Erreur: ${err.message || "Impossible d'enregistrer le produit."}`)
  } finally {
    loading.value = false
    loadingStore.hide()
  }
}

const confirmDeleteProduct = async (product: Product) => {
  if (!confirm(`Supprimer le produit "${product.name}" ?`)) {
    return
  }

  loading.value = true
  loadingStore.show('Suppression en cours...')

  try {
    await authStore.checkAuth()

    const response = await fetch(`${apiBase}/api/products/${product.id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (!response.ok) {
      let msg = `Erreur lors de la suppression: ${response.status}`
      try {
        const errData = await response.json()
        if (errData.message) msg = errData.message
      } catch {}
      throw new Error(msg)
    }

    successMessage.value = 'Produit supprimé avec succès.'
    alert('Produit supprimé avec succès.')
    
    // Recharger les produits
    await loadProducts()
  } catch (err: any) {
    console.error('Erreur de suppression du produit', err)
    errorMessage.value = err.message || 'Impossible de supprimer le produit.'
    alert(`Erreur: ${err.message || 'Impossible de supprimer le produit.'}`)
  } finally {
    loading.value = false
    loadingStore.hide()
  }
}

const onProductFilesSelected = async (event: Event) => {
  const input = event.target as HTMLInputElement
  if (!input.files || input.files.length === 0) return

  for (const file of Array.from(input.files)) {
    // Valider que le fichier a un type MIME
    if (!file.type) {
      alert(`Le fichier "${file.name}" n'a pas de type MIME défini. Veuillez sélectionner un autre fichier.`)
      continue
    }
    
    // Valider que le fichier n'est pas vide
    if (file.size === 0) {
      alert(`Le fichier "${file.name}" est vide. Veuillez sélectionner un autre fichier.`)
      continue
    }
    
    if (file.type.startsWith('image/')) {
      productFiles.value.push(file)
      const url = URL.createObjectURL(file)
      productPreviews.value.push(url)
    } else if (file.type.startsWith('video/')) {
      productVideoFiles.value.push(file)
      const url = URL.createObjectURL(file)
      // Créer une thumbnail pour la vidéo
      const thumbnail = await createVideoThumbnail(file)
      productVideoPreviews.value.push({ url, thumbnail, file })
    } else {
      alert(`Le fichier "${file.name}" (type: ${file.type}) n'est pas supporté. Seules les images et vidéos sont acceptées.`)
    }
  }

  // Reset pour pouvoir re-sélectionner les mêmes fichiers si besoin
  input.value = ''
}

const createVideoThumbnail = (file: File): Promise<string> => {
  return new Promise((resolve) => {
    const video = document.createElement('video')
    const url = URL.createObjectURL(file)
    video.src = url
    video.preload = 'metadata'
    video.muted = true
    video.playsInline = true
    
    video.onloadedmetadata = () => {
      // Prendre une frame à 1 seconde ou au début si la vidéo est plus courte
      video.currentTime = Math.min(1, video.duration / 2)
      
      const canvas = document.createElement('canvas')
      canvas.width = video.videoWidth || 320
      canvas.height = video.videoHeight || 240
      const ctx = canvas.getContext('2d')
      
      video.onseeked = () => {
        if (ctx && video.videoWidth > 0 && video.videoHeight > 0) {
          canvas.width = video.videoWidth
          canvas.height = video.videoHeight
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
          const thumbnail = canvas.toDataURL('image/jpeg', 0.7)
          URL.revokeObjectURL(url)
          resolve(thumbnail)
        } else {
          URL.revokeObjectURL(url)
          resolve('')
        }
      }
      
      video.onerror = () => {
        URL.revokeObjectURL(url)
        resolve('')
      }
    }
    
    video.onerror = () => {
      URL.revokeObjectURL(url)
      resolve('')
    }
    
    // Timeout de sécurité
    setTimeout(() => {
      if (video.readyState < 2) {
        URL.revokeObjectURL(url)
        resolve('')
      }
    }, 5000)
  })
}

const removeProductImage = (index: number) => {
  productForm.images.splice(index, 1)
}

const removeLocalProductImage = (index: number) => {
  const url = productPreviews.value[index]
  if (url) {
    URL.revokeObjectURL(url)
  }
  productPreviews.value.splice(index, 1)
  productFiles.value.splice(index, 1)
}

const removeLocalVideo = (index: number) => {
  const video = productVideoPreviews.value[index]
  if (video) {
    URL.revokeObjectURL(video.url)
  }
  productVideoPreviews.value.splice(index, 1)
  productVideoFiles.value.splice(index, 1)
}

const addVideoUrl = () => {
  if (newVideoUrl.value.trim()) {
    productForm.videos.push(newVideoUrl.value.trim())
    newVideoUrl.value = ''
  }
}

const removeVideo = (index: number) => {
  productForm.videos.splice(index, 1)
}

const openImage = (img: string) => {
  selectedImage.value = img
}

const openVideo = (video: string) => {
  selectedVideo.value = video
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
  
  // Si c'est une URL de fichier vidéo directe (uploadée), la retourner telle quelle
  if (url.match(/\.(mp4|webm|ogg|mov)$/i)) {
    return url
  }
  
  // Par défaut, retourner l'URL telle quelle
  return url
}

const openCategoryForm = (category?: Category) => {
  if (category) {
    editingCategory.value = category
    categoryForm.name = category.name
    categoryForm.description = category.description || ''
  } else {
    editingCategory.value = null
    resetCategoryForm()
  }
  showCategoryModal.value = true
}

const closeCategoryForm = () => {
  showCategoryModal.value = false
}

const saveCategory = async () => {
  errorMessage.value = ''
  successMessage.value = ''

  if (!categoryForm.name.trim()) {
    errorMessage.value = 'Veuillez renseigner un nom de catégorie.'
    alert('Veuillez renseigner un nom de catégorie.')
    return
  }

  loading.value = true
  loadingStore.show('Sauvegarde en cours...')

  try {
    await authStore.checkAuth()

    const payload: any = {
      name: categoryForm.name,
      description: categoryForm.description || undefined,
    }

    let response: Response
    if (editingCategory.value) {
      // Mise à jour
      response = await fetch(`${apiBase}/api/categories/${editingCategory.value.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
        },
        body: JSON.stringify(payload),
      })
    } else {
      // Création
      response = await fetch(`${apiBase}/api/categories`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
        },
        body: JSON.stringify(payload),
      })
    }

    if (!response.ok) {
      let msg = `Erreur lors de la sauvegarde: ${response.status}`
      try {
        const errData = await response.json()
        if (errData.message) msg = errData.message
      } catch {}
      throw new Error(msg)
    }

    successMessage.value = 'Catégorie enregistrée avec succès.'
    alert('Catégorie enregistrée avec succès.')
    
    // Recharger les catégories
    await loadCategories()
    closeCategoryForm()
  } catch (err: any) {
    console.error('Erreur de sauvegarde de la catégorie', err)
    errorMessage.value = err.message || "Impossible d'enregistrer la catégorie."
    alert(`Erreur: ${err.message || "Impossible d'enregistrer la catégorie."}`)
  } finally {
    loading.value = false
    loadingStore.hide()
  }
}

const confirmDeleteCategory = async (category: Category) => {
  if (!confirm(`Supprimer la catégorie "${category.name}" ?`)) {
    return
  }

  loading.value = true
  loadingStore.show('Suppression en cours...')

  try {
    await authStore.checkAuth()

    const response = await fetch(`${apiBase}/api/categories/${category.id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (!response.ok) {
      let msg = `Erreur lors de la suppression: ${response.status}`
      try {
        const errData = await response.json()
        if (errData.message) msg = errData.message
      } catch {}
      throw new Error(msg)
    }

    successMessage.value = 'Catégorie supprimée avec succès.'
    alert('Catégorie supprimée avec succès.')
    
    // Recharger les catégories
    await loadCategories()
  } catch (err: any) {
    console.error('Erreur de suppression de la catégorie', err)
    errorMessage.value = err.message || 'Impossible de supprimer la catégorie.'
    alert(`Erreur: ${err.message || 'Impossible de supprimer la catégorie.'}`)
  } finally {
    loading.value = false
    loadingStore.hide()
  }
}

// Fonctions pour les sous-catégories
const resetSubCategoryForm = () => {
  subCategoryForm.name = ''
  subCategoryForm.description = ''
  subCategoryForm.categoryId = null
}

const openSubCategoryForm = (subCategory?: SubCategory) => {
  if (subCategory) {
    editingSubCategory.value = subCategory
    subCategoryForm.name = subCategory.name
    subCategoryForm.description = subCategory.description || ''
    subCategoryForm.categoryId = subCategory.categoryId
  } else {
    editingSubCategory.value = null
    resetSubCategoryForm()
  }
  showSubCategoryModal.value = true
}

const closeSubCategoryForm = () => {
  showSubCategoryModal.value = false
}

const saveSubCategory = async () => {
  errorMessage.value = ''
  successMessage.value = ''

  if (!subCategoryForm.name.trim()) {
    errorMessage.value = 'Veuillez renseigner un nom de sous-catégorie.'
    alert('Veuillez renseigner un nom de sous-catégorie.')
    return
  }

  if (!subCategoryForm.categoryId) {
    errorMessage.value = 'Veuillez sélectionner une catégorie parente.'
    alert('Veuillez sélectionner une catégorie parente.')
    return
  }

  loading.value = true
  loadingStore.show('Sauvegarde en cours...')

  try {
    await authStore.checkAuth()

    const payload: any = {
      name: subCategoryForm.name,
      description: subCategoryForm.description || undefined,
      categoryId: subCategoryForm.categoryId,
    }

    let response: Response
    if (editingSubCategory.value) {
      // Mise à jour
      response = await fetch(`${apiBase}/api/sub-categories/${editingSubCategory.value.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
        },
        body: JSON.stringify(payload),
      })
    } else {
      // Création
      response = await fetch(`${apiBase}/api/sub-categories`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
        },
        body: JSON.stringify(payload),
      })
    }

    if (!response.ok) {
      let msg = `Erreur lors de la sauvegarde: ${response.status}`
      try {
        const errData = await response.json()
        if (errData.message) msg = errData.message
      } catch {}
      throw new Error(msg)
    }

    successMessage.value = 'Sous-catégorie enregistrée avec succès.'
    alert('Sous-catégorie enregistrée avec succès.')
    
    // Recharger les sous-catégories
    await loadSubCategories()
    closeSubCategoryForm()
  } catch (err: any) {
    console.error('Erreur de sauvegarde de la sous-catégorie', err)
    errorMessage.value = err.message || "Impossible d'enregistrer la sous-catégorie."
    alert(`Erreur: ${err.message || "Impossible d'enregistrer la sous-catégorie."}`)
  } finally {
    loading.value = false
    loadingStore.hide()
  }
}

const confirmDeleteSubCategory = async (subCategory: SubCategory) => {
  if (!confirm(`Supprimer la sous-catégorie "${subCategory.name}" ?`)) {
    return
  }

  loading.value = true
  loadingStore.show('Suppression en cours...')

  try {
    await authStore.checkAuth()

    const response = await fetch(`${apiBase}/api/sub-categories/${subCategory.id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (!response.ok) {
      let msg = `Erreur lors de la suppression: ${response.status}`
      try {
        const errData = await response.json()
        if (errData.message) msg = errData.message
      } catch {}
      throw new Error(msg)
    }

    successMessage.value = 'Sous-catégorie supprimée avec succès.'
    alert('Sous-catégorie supprimée avec succès.')
    
    // Recharger les sous-catégories
    await loadSubCategories()
  } catch (err: any) {
    console.error('Erreur de suppression de la sous-catégorie', err)
    errorMessage.value = err.message || 'Impossible de supprimer la sous-catégorie.'
    alert(`Erreur: ${err.message || 'Impossible de supprimer la sous-catégorie.'}`)
  } finally {
    loading.value = false
    loadingStore.hide()
  }
}

// Charger les données au montage
onMounted(async () => {
  loadingStore.show('Chargement des données...')
  try {
    await Promise.all([loadCategories(), loadSubCategories(), loadProducts()])
  } catch (err) {
    console.error('Erreur lors du chargement initial', err)
  } finally {
    loadingStore.hide()
  }
})

// Watchers pour les alertes
watch(errorMessage, (val) => {
  if (val) {
    setTimeout(() => {
      errorMessage.value = ''
    }, 5000)
  }
})

watch(successMessage, (val) => {
  if (val) {
    setTimeout(() => {
      successMessage.value = ''
    }, 3000)
  }
})
</script>