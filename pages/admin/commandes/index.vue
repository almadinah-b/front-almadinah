<template>
  <div class="p-8 space-y-8">
    <!-- Header -->
    <div>
      <div
        class="bg-black rounded-2xl shadow-xl p-6 mb-2 flex items-center justify-between"
      >
        <div>
          <h1 class="text-lg font-bold text-white mb-1">Commandes</h1>
          <p class="text-white text-opacity-80 text-xs">
            Gérez toutes les commandes de votre boutique
          </p>
        </div>
        <button
          @click="showCreateOrderModal = true"
          class="px-4 py-2 bg-[#DA9E19] text-white rounded-lg font-semibold hover:bg-[#c88e15] transition"
        >
          Créer une commande
        </button>
      </div>
    </div>

    <!-- Tabs -->
    <div class="bg-white rounded-2xl shadow-lg">
      <div class="border-b border-gray-100 flex items-center justify-between px-4 pt-4">
      </div>

      <!-- Onglet Commandes -->
      <div class="p-4 space-y-4 text-xs">
        <div v-if="loading" class="text-center py-8 text-gray-500">
          Chargement...
        </div>
        <div v-else-if="orders.length === 0" class="text-center py-8 text-gray-400">
          Aucune commande pour le moment.
        </div>
        <div v-else class="overflow-x-auto">
          <table class="min-w-full text-left">
            <thead class="bg-gray-50 text-gray-500">
              <tr>
                <th class="px-4 py-3 font-medium">ID</th>
                <th class="px-4 py-3 font-medium">Client</th>
                <th class="px-4 py-3 font-medium">Total</th>
                <th class="px-4 py-3 font-medium">Statut</th>
                <th class="px-4 py-3 font-medium">Paiement</th>
                <th class="px-4 py-3 font-medium">Date</th>
                <th class="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="order in orders"
                :key="order.id"
                class="border-t border-gray-100 hover:bg-gray-50"
              >
                <td class="px-4 py-3 text-gray-900 font-semibold">#{{ order.id }}</td>
                <td class="px-4 py-3 text-gray-700">
                  {{ getCustomerName(order.user) }}
                </td>
                <td class="px-4 py-3 text-gray-700">
                  {{ formatPrice(typeof order.total === 'number' ? order.total : Number(order.total)) }}
                </td>
                <td class="px-4 py-3">
                  <span
                    class="px-2 py-1 rounded text-[10px] font-semibold"
                    :class="getStatusClass(order.status)"
                  >
                    {{ getStatusLabel(order.status) }}
                  </span>
                </td>
                <td class="px-4 py-3">
                  <span
                    class="px-2 py-1 rounded text-[10px] font-semibold"
                    :class="getPaymentStatusClass(order.invoice?.payment?.status)"
                  >
                    {{ getPaymentStatusLabel(order.invoice?.payment?.status) }}
                  </span>
                </td>
                <td class="px-4 py-3 text-gray-700">
                  {{ formatDate(order.createdAt) }}
                </td>
                <td class="px-4 py-3 text-right">
                  <button
                    @click="viewOrder(order.id)"
                    class="inline-flex items-center px-3 py-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition"
                  >
                    Voir
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  </div>

  <!-- Modal Créer une commande -->
  <div
    v-if="showCreateOrderModal"
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
    @click.self="closeCreateOrderModal"
  >
    <div class="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
      <div class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <h2 class="text-xl font-bold text-gray-900">Créer une commande</h2>
        <button
          @click="closeCreateOrderModal"
          class="text-gray-400 hover:text-gray-600 transition"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div class="p-6 space-y-6">
        <!-- Étape 1: Recherche/Création client -->
        <div>
          <h3 class="text-lg font-semibold text-gray-900 mb-4">1. Client</h3>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Rechercher par numéro de téléphone ou email
              </label>
              <div class="flex gap-2">
                <input
                  v-model="customerPhone"
                  type="text"
                  placeholder="+221 77 123 45 67 ou client@example.com"
                  class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                  @input="searchCustomer"
                />
                <button
                  @click="searchCustomer"
                  :disabled="searchingCustomer"
                  class="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
                >
                  {{ searchingCustomer ? 'Recherche...' : 'Rechercher' }}
                </button>
              </div>
            </div>

            <!-- Liste des clients trouvés (plusieurs résultats) -->
            <div v-if="foundCustomers.length > 0 && !selectedCustomer" class="p-4 bg-blue-50 rounded-lg space-y-2">
              <p class="text-sm font-medium text-blue-800 mb-3">
                {{ foundCustomers.length }} client(s) trouvé(s). Veuillez sélectionner un client :
              </p>
              <div class="space-y-2 max-h-60 overflow-y-auto">
                <div
                  v-for="customer in foundCustomers"
                  :key="customer.id"
                  @click="selectCustomer(customer)"
                  class="p-3 bg-white rounded-lg border border-blue-200 cursor-pointer hover:bg-blue-100 transition"
                >
                  <p class="text-sm font-medium text-gray-800">
                    <span v-if="customer.customerType === 'COMPANY' && customer.companyName">
                      {{ customer.companyName }}
                    </span>
                    <span v-else>
                      {{ customer.firstName }} {{ customer.lastName }}
                    </span>
                  </p>
                  <p class="text-xs text-gray-600">{{ customer.phone }}</p>
                  <p v-if="customer.email" class="text-xs text-gray-600">{{ customer.email }}</p>
                  <p v-if="customer.customerType === 'COMPANY' && customer.companyType" class="text-xs text-gray-500">
                    {{ customer.companyType }}
                  </p>
                </div>
              </div>
            </div>

            <!-- Client trouvé -->
            <div v-if="selectedCustomer && !editingCustomer" class="p-4 bg-green-50 rounded-lg">
              <div class="flex items-start justify-between">
                <div>
                  <p class="text-sm font-medium text-green-800">
                    Client trouvé: 
                    <span v-if="selectedCustomer.customerType === 'COMPANY' && selectedCustomer.companyName">
                      {{ selectedCustomer.companyName }}
                    </span>
                    <span v-else>
                      {{ selectedCustomer.firstName }} {{ selectedCustomer.lastName }}
                    </span>
                  </p>
                  <p class="text-xs text-green-600">{{ selectedCustomer.phone }}</p>
                  <p v-if="selectedCustomer.email" class="text-xs text-green-600">{{ selectedCustomer.email }}</p>
                  <p v-if="selectedCustomer.customerType === 'COMPANY' && selectedCustomer.companyType" class="text-xs text-gray-500">
                    {{ selectedCustomer.companyType }}
                  </p>
                </div>
                <div class="flex gap-2">
                  <button
                    @click="editingCustomer = true"
                    class="px-3 py-1 text-xs bg-[#DA9E19] text-white rounded hover:bg-[#c88e15] transition"
                  >
                    Modifier
                  </button>
                  <button
                    @click="deleteCustomer"
                    :disabled="deletingCustomer"
                    class="px-3 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700 transition disabled:opacity-50"
                  >
                    {{ deletingCustomer ? 'Suppression...' : 'Supprimer' }}
                  </button>
                </div>
              </div>
            </div>

            <!-- Formulaire modification client -->
            <div v-if="selectedCustomer && editingCustomer" class="p-4 bg-blue-50 rounded-lg space-y-4">
              <h4 class="font-medium text-gray-900">Modifier les informations du client</h4>
              
              <!-- Type de client -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Type de client *</label>
                <select
                  v-model="editCustomer.customerType"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                >
                  <option value="INDIVIDUAL">Individuel</option>
                  <option value="COMPANY">Entreprise</option>
                </select>
              </div>

              <!-- Champs pour client individuel -->
              <template v-if="editCustomer.customerType === 'INDIVIDUAL'">
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Prénom *</label>
                    <input
                      v-model="editCustomer.firstName"
                      type="text"
                      required
                      class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Nom *</label>
                    <input
                      v-model="editCustomer.lastName"
                      type="text"
                      required
                      class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                    />
                  </div>
                </div>
              </template>

              <!-- Champs pour entreprise -->
              <template v-else>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Nom de l'entreprise *</label>
                  <input
                    v-model="editCustomer.companyName"
                    type="text"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                  />
                </div>
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Type d'entreprise</label>
                    <input
                      v-model="editCustomer.companyType"
                      type="text"
                      placeholder="SARL, SA, etc."
                      class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Numéro d'identification fiscale</label>
                    <input
                      v-model="editCustomer.taxId"
                      type="text"
                      class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Adresse de l'entreprise</label>
                  <input
                    v-model="editCustomer.companyAddress"
                    type="text"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                  />
                </div>
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Prénom du contact</label>
                    <input
                      v-model="editCustomer.firstName"
                      type="text"
                      class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Nom du contact</label>
                    <input
                      v-model="editCustomer.lastName"
                      type="text"
                      class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                    />
                  </div>
                </div>
              </template>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Téléphone *</label>
                <input
                  v-model="editCustomer.phone"
                  type="tel"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                <input
                  v-model="editCustomer.email"
                  type="email"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                />
              </div>
              <div class="flex gap-2">
                <button
                  @click="updateCustomer"
                  :disabled="updatingCustomer"
                  class="px-4 py-2 bg-[#DA9E19] text-white rounded-lg hover:bg-[#c88e15] transition disabled:opacity-50"
                >
                  {{ updatingCustomer ? 'Enregistrement...' : 'Enregistrer' }}
                </button>
                <button
                  @click="cancelEditCustomer"
                  class="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                >
                  Annuler
                </button>
              </div>
            </div>

            <!-- Formulaire création client -->
            <div v-if="!selectedCustomer && showCreateCustomerForm" class="p-4 bg-gray-50 rounded-lg space-y-4">
              <h4 class="font-medium text-gray-900">Créer un nouveau client</h4>
              <p class="text-xs text-gray-600">Un email avec les identifiants de connexion sera envoyé au client.</p>
              
              <!-- Type de client -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Type de client *</label>
                <select
                  v-model="newCustomer.customerType"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                >
                  <option value="INDIVIDUAL">Individuel</option>
                  <option value="COMPANY">Entreprise</option>
                </select>
              </div>

              <!-- Champs pour client individuel -->
              <template v-if="newCustomer.customerType === 'INDIVIDUAL'">
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Prénom *</label>
                    <input
                      v-model="newCustomer.firstName"
                      type="text"
                      required
                      class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Nom *</label>
                    <input
                      v-model="newCustomer.lastName"
                      type="text"
                      required
                      class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                    />
                  </div>
                </div>
              </template>

              <!-- Champs pour entreprise -->
              <template v-else>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Nom de l'entreprise *</label>
                  <input
                    v-model="newCustomer.companyName"
                    type="text"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                  />
                </div>
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Type d'entreprise</label>
                    <input
                      v-model="newCustomer.companyType"
                      type="text"
                      placeholder="SARL, SA, etc."
                      class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Numéro d'identification fiscale</label>
                    <input
                      v-model="newCustomer.taxId"
                      type="text"
                      class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Adresse de l'entreprise</label>
                  <input
                    v-model="newCustomer.companyAddress"
                    type="text"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                  />
                </div>
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Prénom du contact</label>
                    <input
                      v-model="newCustomer.firstName"
                      type="text"
                      class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Nom du contact</label>
                    <input
                      v-model="newCustomer.lastName"
                      type="text"
                      class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                    />
                  </div>
                </div>
              </template>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Téléphone *</label>
                <input
                  v-model="newCustomer.phone"
                  type="tel"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  v-model="newCustomer.email"
                  type="email"
                  placeholder="client@example.com"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                />
                <p class="text-xs text-gray-500 mt-1">Si vous renseignez un email, un mot de passe sera généré et envoyé à cette adresse</p>
              </div>
              <button
                @click="createCustomer"
                :disabled="creatingCustomer || (newCustomer.customerType === 'INDIVIDUAL' && (!newCustomer.firstName || !newCustomer.lastName)) || (newCustomer.customerType === 'COMPANY' && !newCustomer.companyName)"
                class="px-4 py-2 bg-[#DA9E19] text-white rounded-lg hover:bg-[#c88e15] transition disabled:opacity-50"
              >
                {{ creatingCustomer ? 'Création...' : 'Créer le client' }}
              </button>
            </div>

            <!-- Bouton pour afficher le formulaire de création -->
            <button
              v-if="!selectedCustomer && !showCreateCustomerForm && !searchingCustomer"
              @click="showCreateCustomerForm = true"
              class="text-sm text-[#DA9E19] hover:underline"
            >
              Le client n'existe pas ? Créer un nouveau client
            </button>
          </div>
        </div>

        <!-- Étape 2: Sélection produits -->
        <div v-if="selectedCustomer">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">2. Produits</h3>
          <div v-if="loadingProducts" class="text-center py-8 text-gray-500">
            Chargement des produits...
          </div>
          <div v-else class="space-y-4">
            <!-- Recherche de produits -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Rechercher un produit
              </label>
              <input
                v-model="productSearchQuery"
                type="text"
                placeholder="Nom du produit..."
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
              />
            </div>
            <div class="max-h-96 overflow-y-auto border border-gray-200 rounded-lg p-4">
              <div class="grid grid-cols-1 gap-3">
                <div
                  v-for="product in filteredProducts"
                  :key="product.id"
                  class="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                  :class="{ 'bg-[#DA9E19] bg-opacity-10 border-[#DA9E19]': isProductSelected(product.id) }"
                  @click="toggleProduct(product)"
                >
                  <div class="flex items-start gap-3">
                    <input
                      type="checkbox"
                      :checked="isProductSelected(product.id)"
                      @change="toggleProduct(product)"
                      class="w-4 h-4 text-[#DA9E19] rounded focus:ring-[#DA9E19] mt-1"
                    />
                    <img
                      v-if="getProductImage(product)"
                      :src="getProductImage(product)"
                      :alt="product.name"
                      class="w-16 h-16 object-cover rounded flex-shrink-0"
                      @error="handleImageError"
                    />
                    <div v-else class="w-16 h-16 bg-gray-200 rounded flex-shrink-0 flex items-center justify-center">
                      <svg class="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div class="flex-1 min-w-0">
                      <p class="text-sm font-medium text-gray-900">{{ product.name }}</p>
                      <div class="text-xs text-gray-600 mb-1">
                        <span
                          v-if="product.promotions && product.promotions.length > 0 && getProductPriceWithPromo(product) !== Number(product.price)"
                        >
                          <span class="line-through mr-1">
                            {{ formatPrice(Number(product.price)) }}
                          </span>
                          <span class="font-semibold text-[#DA9E19]">
                            {{ formatPrice(getProductPriceWithPromo(product)) }}
                          </span>
                        </span>
                        <span v-else>
                          {{ formatPrice(Number(product.price)) }}
                        </span>
                      </div>
                      <div v-if="product.customizationOptions && Object.keys(product.customizationOptions).length > 0" class="mt-2">
                        <p class="text-xs text-blue-600 font-semibold mb-1">Personnalisation disponible:</p>
                        <div class="text-xs text-gray-600 space-y-0.5">
                          <div v-for="(options, name) in product.customizationOptions" :key="name">
                            <span class="font-medium">{{ name }}:</span>
                            <span class="ml-1">
                              {{ Array.isArray(options) ? options.join(', ') : String(options) }}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Produits sélectionnés -->
            <div v-if="selectedProducts.length > 0" class="space-y-2">
              <h4 class="font-medium text-gray-900">Produits sélectionnés:</h4>
              <div
                v-for="item in selectedProducts"
                :key="item.productId"
                class="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div class="flex-1">
                  <p class="text-sm font-medium text-gray-900">{{ getProductName(item.productId) }}</p>
                  <p class="text-xs text-gray-600">{{ formatPrice(Number(item.price)) }}</p>
                </div>
                <div class="flex items-center gap-2">
                  <button
                    @click="updateQuantity(item.productId, item.quantity - 1)"
                    class="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span class="w-12 text-center">{{ item.quantity }}</span>
                  <button
                    @click="updateQuantity(item.productId, item.quantity + 1)"
                    class="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100"
                  >
                    +
                  </button>
                  <button
                    @click="removeProduct(item.productId)"
                    class="ml-2 text-red-500 hover:text-red-700"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Étape 3: Total et paiement -->
        <div v-if="selectedCustomer && selectedProducts.length > 0">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">3. Paiement et livraison</h3>
          <div class="space-y-4">
            <!-- Total + code promo -->
            <div class="p-4 bg-gray-50 rounded-lg">
              <!-- Code promo avant le sous-total -->
              <div class="mb-3">
                <label class="block text-sm font-medium text-gray-700 mb-1">Code promo</label>
                <select
                  v-model="promoCode"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent bg-white text-sm"
                >
                  <option value="">Aucun code promo</option>
                  <option
                    v-for="code in orderPromoCodes"
                    :key="code.id"
                    :value="code.code"
                  >
                    {{ code.code }} - {{ code.name }}
                    ({{ code.type === 'PERCENTAGE' ? code.value + '%' : formatPrice(Number(code.value || 0)) }})
                  </option>
                </select>
              </div>

              <div class="flex justify-between items-center mb-1">
                <span class="text-gray-700">Sous-total:</span>
                <span class="font-semibold">{{ formatPrice(orderSubtotal) }}</span>
              </div>

              <div v-if="promoDiscount > 0" class="flex justify-between items-center mb-1">
                <span class="text-gray-700">Remise:</span>
                <span class="font-semibold text-green-700">-{{ formatPrice(promoDiscount) }}</span>
              </div>

              <div v-if="requiresDelivery && deliveryFee > 0" class="flex justify-between items-center mb-1">
                <span class="text-gray-700">Frais de livraison:</span>
                <span class="font-semibold">{{ formatPrice(deliveryFee) }}</span>
              </div>

              <div class="flex justify-between items-center pt-2 border-t border-gray-300 mt-1">
                <span class="text-lg font-bold text-gray-900">Total:</span>
                <span class="text-lg font-bold text-[#DA9E19]">{{ formatPrice(orderTotalWithDiscount) }}</span>
              </div>
            </div>

            <!-- Méthode de paiement -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Méthode de paiement *</label>
              <select
                v-model="paymentMethod"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
              >
                <option value="">-- Sélectionner --</option>
                <option value="CASH">Espèces</option>
                <option value="CARD">Carte bancaire</option>
                <option value="OM">Orange Money</option>
                <option value="WAVE">Wave</option>
                <option value="MTN">MTN</option>
                <option value="MOOV">Moov Money</option>
                <option value="OTHER">Autre</option>
              </select>
            </div>

            <!-- Livraison -->
            <div>
              <label class="flex items-center gap-2 cursor-pointer">
                <input
                  v-model="requiresDelivery"
                  type="checkbox"
                  class="w-4 h-4 text-[#DA9E19] rounded focus:ring-[#DA9E19]"
                />
                <span class="text-sm font-medium text-gray-700">Commande à livrer</span>
              </label>
            </div>

            <!-- Formulaire livraison -->
            <div v-if="requiresDelivery" class="p-4 bg-gray-50 rounded-lg space-y-4">
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Prénom *</label>
                  <input
                    v-model="shippingAddress.firstName"
                    type="text"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Nom *</label>
                  <input
                    v-model="shippingAddress.lastName"
                    type="text"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Adresse *</label>
                <input
                  v-model="shippingAddress.address"
                  type="text"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                />
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Ville *</label>
                  <input
                    v-model="shippingAddress.city"
                    type="text"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Code postal *</label>
                  <input
                    v-model="shippingAddress.postalCode"
                    type="text"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Pays *</label>
                <input
                  v-model="shippingAddress.country"
                  type="text"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Zone de livraison *</label>
                <select
                  v-model="shippingAddress.deliveryZoneId"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                  @change="updateDeliveryFee"
                >
                  <option value="">-- Sélectionner --</option>
                  <option
                    v-for="zone in deliveryZones"
                    :key="zone.id"
                    :value="zone.id"
                  >
            {{ zone.name }} - {{ formatPrice(Number(zone.price)) }}
                  </option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Livreur</label>
                <select
                  v-model="deliveryPersonId"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                >
                  <option value="">-- Sélectionner --</option>
                  <option
                    v-for="person in deliveryPersons"
                    :key="person.id"
                    :value="person.id"
                  >
                    {{ person.firstName }} {{ person.lastName }} - {{ person.phone }}
                  </option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <!-- Boutons d'action -->
        <div class="flex justify-end gap-3 pt-4 border-t border-gray-200">
          <button
            @click="closeCreateOrderModal"
            class="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
          >
            Annuler
          </button>
          <button
            @click="createOrder"
            :disabled="!canCreateOrder || creatingOrder"
            class="px-6 py-2 bg-[#DA9E19] text-white rounded-lg hover:bg-[#c88e15] transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ creatingOrder ? 'Création...' : 'Créer la commande' }}
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal Sélection des personnalisations -->
  <div
    v-if="showCustomizationModal && productForCustomization"
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
    @click.self="cancelCustomization"
  >
    <div class="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
      <div class="p-6">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-lg font-semibold text-gray-900">Personnalisation du produit</h3>
          <button
            @click="cancelCustomization"
            class="text-gray-400 hover:text-gray-600"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div class="mb-4">
          <p class="text-sm font-medium text-gray-900">{{ productForCustomization.name }}</p>
          <div class="text-xs text-gray-600">
            <span
              v-if="productForCustomization.promotions && productForCustomization.promotions.length > 0 && getProductPriceWithPromo(productForCustomization) !== Number(productForCustomization.price)"
            >
              <span class="line-through mr-1">
                {{ formatPrice(Number(productForCustomization.price)) }}
              </span>
              <span class="font-semibold text-[#DA9E19]">
                {{ formatPrice(getProductPriceWithPromo(productForCustomization)) }}
              </span>
            </span>
            <span v-else>
              {{ formatPrice(Number(productForCustomization.price)) }}
            </span>
          </div>
        </div>

        <div class="space-y-4 mb-6">
          <div
            v-for="(options, name) in productForCustomization.customizationOptions"
            :key="name"
          >
            <label class="block text-sm font-medium text-gray-700 mb-2">
              {{ name }} *
            </label>
            <select
              v-model="tempCustomizations[name]"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
              required
            >
              <option value="">-- Sélectionner {{ name }} --</option>
              <option
                v-if="Array.isArray(options)"
                v-for="option in options"
                :key="option"
                :value="option"
              >
                {{ option }}
              </option>
              <option
                v-else
                :value="options"
              >
                {{ options }}
              </option>
            </select>
          </div>
        </div>

        <div class="flex gap-3">
          <button
            @click="cancelCustomization"
            class="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition"
          >
            Annuler
          </button>
          <button
            @click="confirmCustomization"
            class="flex-1 px-4 py-2 bg-[#DA9E19] text-white rounded-lg font-medium hover:bg-[#c88e15] transition"
          >
            Confirmer
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal Ticket de caisse -->
  <div
    v-if="showReceiptModal && createdOrder"
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
    @click.self="closeReceiptModal"
  >
    <div class="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
      <div class="p-6">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-lg font-semibold text-gray-900">Ticket de caisse</h3>
          <button
            @click="closeReceiptModal"
            class="text-gray-400 hover:text-gray-600"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <!-- Ticket -->
        <div id="receipt-content" class="space-y-4">
          <!-- En-tête -->
          <div class="text-center border-b border-gray-300 pb-4">
            <h2 class="text-xl font-bold text-gray-900">Al Madina Boutique</h2>
            <p class="text-sm text-gray-600">Ticket de caisse</p>
            <p class="text-xs text-gray-500 mt-2">
              Commande #{{ createdOrder.id }}
            </p>
            <p class="text-xs text-gray-500">
              {{ formatReceiptDate(createdOrder.createdAt) }}
            </p>
          </div>

          <!-- Client -->
          <div class="border-b border-gray-300 pb-3">
            <p class="text-sm font-semibold text-gray-900 mb-1">Client:</p>
            <p class="text-sm text-gray-700">
              {{ getCustomerName(createdOrder.user) }}
            </p>
            <p v-if="createdOrder.user?.phone" class="text-xs text-gray-600">
              {{ createdOrder.user.phone }}
            </p>
          </div>

          <!-- Articles -->
          <div class="border-b border-gray-300 pb-3">
            <p class="text-sm font-semibold text-gray-900 mb-2">Articles:</p>
            <div class="space-y-2">
              <div
                v-for="item in createdOrder.items"
                :key="item.id"
                class="flex justify-between text-sm"
              >
                <div class="flex-1">
                  <p class="text-gray-900">{{ item.product?.name || 'Produit' }}</p>
                  <p class="text-xs text-gray-600">
                    Qté: {{ item.quantity }} × {{ formatPrice(Number(item.price)) }}
                  </p>
                </div>
                <p class="text-gray-900 font-semibold">
                  {{ formatPrice(Number(item.price) * item.quantity) }}
                </p>
              </div>
            </div>
          </div>

          <!-- Totaux -->
          <div class="space-y-2">
            <div class="flex justify-between text-sm">
              <span class="text-gray-700">Sous-total:</span>
              <span class="text-gray-900 font-semibold">{{ formatPrice(orderSubtotalFromReceipt) }}</span>
            </div>
            <div
              v-if="createdOrder.invoice?.discount && Number(createdOrder.invoice.discount) > 0"
              class="flex justify-between text-sm"
            >
              <span class="text-gray-700">
                Remise
                <span v-if="createdOrder.orderPromoCode?.code">
                  ({{ createdOrder.orderPromoCode.code }})
                </span>
                :
              </span>
              <span class="text-gray-900 font-semibold">
                -{{ formatPrice(Number(createdOrder.invoice.discount)) }}
              </span>
            </div>
            <div v-if="createdOrder.invoice?.shipping > 0" class="flex justify-between text-sm">
              <span class="text-gray-700">Livraison:</span>
              <span class="text-gray-900 font-semibold">{{ formatPrice(Number(createdOrder.invoice.shipping)) }}</span>
            </div>
            <div class="flex justify-between text-lg font-bold pt-2 border-t border-gray-300">
              <span class="text-gray-900">Total:</span>
              <span class="text-[#DA9E19]">{{ formatPrice(Number(createdOrder.invoice?.total || createdOrder.total)) }}</span>
            </div>
          </div>

          <!-- Paiement -->
          <div class="border-t border-gray-300 pt-3">
            <p class="text-sm font-semibold text-gray-900 mb-1">Mode de paiement:</p>
            <p class="text-sm text-gray-700">
              {{ getPaymentMethodLabel(createdOrder.invoice?.payment?.method) }}
            </p>
            <p class="text-xs text-gray-600 mt-1">
              Statut: {{ getPaymentStatusLabel(createdOrder.invoice?.payment?.status) }}
            </p>
          </div>

          <!-- Adresse de livraison si applicable -->
          <div v-if="createdOrder.shippingAddress" class="border-t border-gray-300 pt-3">
            <p class="text-sm font-semibold text-gray-900 mb-1">Adresse de livraison:</p>
            <p class="text-xs text-gray-700">
              {{ createdOrder.shippingAddress.address }}<br>
              {{ createdOrder.shippingAddress.city }}, {{ createdOrder.shippingAddress.postalCode }}<br>
              {{ createdOrder.shippingAddress.country }}
            </p>
          </div>

          <!-- Pied de page -->
          <div class="text-center border-t border-gray-300 pt-4">
            <p class="text-xs text-gray-500">Merci de votre achat !</p>
            <p class="text-xs text-gray-500 mt-1">Bon à conserver</p>
          </div>
        </div>

        <!-- Boutons d'action -->
        <div class="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
          <button
            @click="closeReceiptModal"
            class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
          >
            Fermer
          </button>
          <button
            @click="printReceipt"
            class="px-4 py-2 bg-[#DA9E19] text-white rounded-lg hover:bg-[#c88e15] transition"
          >
            Imprimer
          </button>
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

type Order = {
  id: number
  userId: number
  total: number
  status: string
  createdAt: string
  user?: {
    id: number
    email: string
    firstName: string
    lastName: string
    customerType?: string
    companyName?: string
  }
  items?: Array<{
    id: number
    productId: number
    quantity: number
    price: number
    product?: {
      id: number
      name: string
      category?: {
        name: string
      }
    }
  }>
  invoice?: {
    id: number
    payment?: {
      status: string
    }
  }
}

const loading = ref(false)
const orders = ref<Order[]>([])

const { apiBase } = useApi()
const authStore = useAuthStore()

// Modal création commande
const showCreateOrderModal = ref(false)
const customerPhone = ref('')
const searchingCustomer = ref(false)
const selectedCustomer = ref<any>(null)
const foundCustomers = ref<any[]>([]) // Liste des clients trouvés lors de la recherche
const showCreateCustomerForm = ref(false)
const creatingCustomer = ref(false)
const editingCustomer = ref(false)
const updatingCustomer = ref(false)
const deletingCustomer = ref(false)
const newCustomer = ref({
  customerType: 'INDIVIDUAL' as 'INDIVIDUAL' | 'COMPANY',
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  companyName: '',
  companyType: '',
  taxId: '',
  companyAddress: '',
})
const editCustomer = ref({
  customerType: 'INDIVIDUAL' as 'INDIVIDUAL' | 'COMPANY',
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  companyName: '',
  companyType: '',
  taxId: '',
  companyAddress: '',
})
const products = ref<any[]>([])
const loadingProducts = ref(false)
const productSearchQuery = ref('')
const selectedProducts = ref<Array<{ productId: number; quantity: number; price: number; customizations?: Record<string, any> }>>([])
const showCustomizationModal = ref(false)
const productForCustomization = ref<any>(null)
const tempCustomizations = ref<Record<string, any>>({})
const showReceiptModal = ref(false)
const createdOrder = ref<any>(null)
const paymentMethod = ref('')
const requiresDelivery = ref(false)
const shippingAddress = ref({
  firstName: '',
  lastName: '',
  address: '',
  city: '',
  postalCode: '',
  country: 'Sénégal',
  deliveryZoneId: null as number | null,
})
const deliveryZones = ref<any[]>([])
const deliveryPersons = ref<any[]>([])
const deliveryPersonId = ref<number | null>(null)
const creatingOrder = ref(false)

// Codes promo de commande
const orderPromoCodes = ref<any[]>([])
// Code promo sélectionné pour la commande manuelle
const promoCode = ref('')

const normalizePhoneNumber = (phone: string | null | undefined): string => {
  if (!phone) {
    return ''
  }
  // Supprimer tous les espaces
  let normalized = phone.replace(/\s+/g, '')
  // Supprimer les indicateurs de pays communs
  normalized = normalized.replace(/^\+221/, '') // Sénégal
  normalized = normalized.replace(/^\+225/, '') // Côte d'Ivoire
  normalized = normalized.replace(/^\+33/, '')  // France
  normalized = normalized.replace(/^\+\d{2,3}/, '')
  // Supprimer tous les caractères non numériques restants
  normalized = normalized.replace(/\D/g, '')
  return normalized
}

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

const getStatusLabel = (status: string) => {
  const labels: Record<string, string> = {
    PENDING: 'En attente',
    PROCESSING: 'En traitement',
    SHIPPED: 'Expédié',
    DELIVERED: 'Livré',
    CANCELLED: 'Annulé',
  }
  return labels[status] || status
}

const getStatusClass = (status: string) => {
  const classes: Record<string, string> = {
    PENDING: 'bg-yellow-100 text-yellow-700',
    PROCESSING: 'bg-purple-100 text-purple-700',
    SHIPPED: 'bg-indigo-100 text-indigo-700',
    DELIVERED: 'bg-green-100 text-green-700',
    CANCELLED: 'bg-gray-100 text-gray-700',
  }
  return classes[status] || 'bg-gray-100 text-gray-700'
}

const getPaymentStatusLabel = (status?: string) => {
  if (!status) return 'Non payé'
  const labels: Record<string, string> = {
    PENDING: 'En attente',
    COMPLETED: 'Payé',
    FAILED: 'Échoué',
    REFUNDED: 'Remboursé',
  }
  return labels[status] || status
}

const getPaymentStatusClass = (status?: string) => {
  if (!status) return 'bg-red-100 text-red-700'
  const classes: Record<string, string> = {
    PENDING: 'bg-yellow-100 text-yellow-700',
    COMPLETED: 'bg-green-100 text-green-700',
    FAILED: 'bg-red-100 text-red-700',
    REFUNDED: 'bg-gray-100 text-gray-700',
  }
  return classes[status] || 'bg-gray-100 text-gray-700'
}

const loadOrders = async () => {
  loading.value = true
  try {
    const response = await fetch(`${apiBase}/api/orders`, {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })
    if (response.ok) {
      orders.value = await response.json()
    }
  } catch (err) {
    console.error('Erreur de chargement des commandes', err)
    alert('Erreur lors du chargement des commandes')
  } finally {
    loading.value = false
  }
}

const viewOrder = (orderId: number) => {
  navigateTo(`/admin/commandes/${orderId}`)
}

// Fonctions pour la création de commande
const searchCustomer = async () => {
  if (!customerPhone.value.trim()) return

  searchingCustomer.value = true
  foundCustomers.value = []
  selectedCustomer.value = null
  try {
    // Utiliser l'endpoint qui retourne plusieurs résultats
    const response = await fetch(`${apiBase}/api/users/customers?search=${encodeURIComponent(customerPhone.value.trim())}`, {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (response.ok) {
      const customers = await response.json()
      if (customers && customers.length > 0) {
        if (customers.length === 1) {
          // Un seul client trouvé, le sélectionner directement
          selectCustomer(customers[0])
        } else {
          // Plusieurs clients trouvés, afficher la liste
          foundCustomers.value = customers
        }
      } else {
        showCreateCustomerForm.value = true
        // Préremplir avec la valeur recherchée selon le type
        if (customerPhone.value.includes('@')) {
          newCustomer.value.email = customerPhone.value.trim()
        } else {
          newCustomer.value.phone = normalizePhoneNumber(customerPhone.value) || customerPhone.value
        }
      }
    } else {
      showCreateCustomerForm.value = true
      // Préremplir avec la valeur recherchée selon le type
      if (customerPhone.value.includes('@')) {
        newCustomer.value.email = customerPhone.value.trim()
      } else {
        newCustomer.value.phone = normalizePhoneNumber(customerPhone.value) || customerPhone.value
      }
    }
  } catch (error) {
    console.error('Erreur recherche client:', error)
    showCreateCustomerForm.value = true
    // Préremplir avec la valeur recherchée selon le type
    if (customerPhone.value.includes('@')) {
      newCustomer.value.email = customerPhone.value.trim()
    } else {
      newCustomer.value.phone = normalizePhoneNumber(customerPhone.value) || customerPhone.value
    }
  } finally {
    searchingCustomer.value = false
  }
}

const selectCustomer = async (customer: any) => {
  selectedCustomer.value = customer
  editingCustomer.value = false
  showCreateCustomerForm.value = false
  foundCustomers.value = []
  // Initialiser les données d'édition
  editCustomer.value = {
    customerType: customer.customerType || 'INDIVIDUAL',
    firstName: customer.firstName || '',
    lastName: customer.lastName || '',
    phone: customer.phone || '',
    email: customer.email || '',
    companyName: customer.companyName || '',
    companyType: customer.companyType || '',
    taxId: customer.taxId || '',
    companyAddress: customer.companyAddress || '',
  }
  loadProducts()
  loadDeliveryZones()
  loadDeliveryPersons()
  // Charger et préremplir les adresses du client
  await loadCustomerAddresses(customer.id)
}

const deleteCustomer = async () => {
  if (!selectedCustomer.value) return
  
  if (!confirm(`Êtes-vous sûr de vouloir supprimer ce client ? Cette action est irréversible.`)) {
    return
  }

  deletingCustomer.value = true
  try {
    const response = await fetch(`${apiBase}/api/users/customers/${selectedCustomer.value.id}`, {
      method: 'DELETE',
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (response.ok) {
      alert('Client supprimé avec succès')
      selectedCustomer.value = null
      customerPhone.value = ''
      foundCustomers.value = []
    } else {
      const error = await response.json().catch(() => ({ message: 'Erreur' }))
      alert(error.message || 'Erreur lors de la suppression du client')
    }
  } catch (error) {
    console.error('Erreur suppression client:', error)
    alert('Une erreur est survenue')
  } finally {
    deletingCustomer.value = false
  }
}

const loadCustomerAddresses = async (userId: number) => {
  try {
    const response = await fetch(`${apiBase}/api/shipping-addresses/customer/${userId}`, {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (response.ok) {
      const addresses = await response.json()
      if (addresses && addresses.length > 0) {
        // Utiliser l'adresse par défaut ou la première adresse
        const defaultAddress = addresses.find((addr: any) => addr.isDefault) || addresses[0]
        
        // Préremplir les champs d'adresse
        shippingAddress.value = {
          firstName: defaultAddress.firstName || '',
          lastName: defaultAddress.lastName || '',
          address: defaultAddress.address || '',
          city: defaultAddress.city || '',
          postalCode: defaultAddress.postalCode || '',
          country: defaultAddress.country || 'Sénégal',
          deliveryZoneId: defaultAddress.deliveryZoneId || null,
        }
      }
    }
  } catch (error) {
    console.error('Erreur chargement adresses client:', error)
  }
}

const createCustomer = async () => {
  // Validation selon le type de client
  if (!newCustomer.value.phone || !newCustomer.value.email) {
    alert('Veuillez remplir le téléphone et l\'email')
    return
  }
  
  if (newCustomer.value.customerType === 'INDIVIDUAL') {
    if (!newCustomer.value.firstName || !newCustomer.value.lastName) {
      alert('Veuillez remplir tous les champs obligatoires pour un client individuel')
      return
    }
  } else if (newCustomer.value.customerType === 'COMPANY') {
    if (!newCustomer.value.companyName) {
      alert('Veuillez remplir le nom de l\'entreprise')
      return
    }
  }

  // Normaliser le numéro de téléphone avant l'envoi
  newCustomer.value.phone = normalizePhoneNumber(newCustomer.value.phone) || newCustomer.value.phone

  creatingCustomer.value = true
  try {
    const response = await fetch(`${apiBase}/api/users/customers`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
      body: JSON.stringify(newCustomer.value),
    })

    if (response.ok) {
      const customer = await response.json()
      selectedCustomer.value = customer
      editingCustomer.value = false
      showCreateCustomerForm.value = false
      // Initialiser les données d'édition
      editCustomer.value = {
        customerType: customer.customerType || 'INDIVIDUAL',
        firstName: customer.firstName || '',
        lastName: customer.lastName || '',
        phone: customer.phone || '',
        email: customer.email || '',
        companyName: customer.companyName || '',
        companyType: customer.companyType || '',
        taxId: customer.taxId || '',
        companyAddress: customer.companyAddress || '',
      }
      loadProducts()
      loadDeliveryZones()
      loadDeliveryPersons()
      // Préremplir les champs d'adresse avec les infos du client créé
      shippingAddress.value = {
        firstName: customer.firstName || '',
        lastName: customer.lastName || '',
        address: '',
        city: '',
        postalCode: '',
        country: 'Sénégal',
        deliveryZoneId: null,
      }
      alert('Client créé avec succès. Un email avec les identifiants de connexion a été envoyé.')
    } else {
      const error = await response.json().catch(() => ({ message: 'Erreur' }))
      alert(error.message || 'Erreur lors de la création du client')
    }
  } catch (error) {
    console.error('Erreur création client:', error)
    alert('Une erreur est survenue')
  } finally {
    creatingCustomer.value = false
  }
}

const updateCustomer = async () => {
  // Validation selon le type de client
  if (!selectedCustomer.value || !editCustomer.value.phone || !editCustomer.value.email) {
    alert('Veuillez remplir le téléphone et l\'email')
    return
  }
  
  if (editCustomer.value.customerType === 'INDIVIDUAL') {
    if (!editCustomer.value.firstName || !editCustomer.value.lastName) {
      alert('Veuillez remplir tous les champs obligatoires pour un client individuel')
      return
    }
  } else if (editCustomer.value.customerType === 'COMPANY') {
    if (!editCustomer.value.companyName) {
      alert('Veuillez remplir le nom de l\'entreprise')
      return
    }
  }

  // Normaliser le numéro de téléphone avant l'envoi
  editCustomer.value.phone = normalizePhoneNumber(editCustomer.value.phone) || editCustomer.value.phone

  updatingCustomer.value = true
  try {
    const response = await fetch(`${apiBase}/api/users/customers/${selectedCustomer.value.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
      body: JSON.stringify(editCustomer.value),
    })

    if (response.ok) {
      const updatedCustomer = await response.json()
      selectedCustomer.value = updatedCustomer
      editingCustomer.value = false
      alert('Informations du client mises à jour avec succès')
    } else {
      const error = await response.json().catch(() => ({ message: 'Erreur' }))
      alert(error.message || 'Erreur lors de la mise à jour du client')
    }
  } catch (error) {
    console.error('Erreur mise à jour client:', error)
    alert('Une erreur est survenue')
  } finally {
    updatingCustomer.value = false
  }
}

const cancelEditCustomer = () => {
  editingCustomer.value = false
  // Réinitialiser avec les valeurs du client sélectionné
  if (selectedCustomer.value) {
    editCustomer.value = {
      customerType: selectedCustomer.value.customerType || 'INDIVIDUAL',
      firstName: selectedCustomer.value.firstName || '',
      lastName: selectedCustomer.value.lastName || '',
      phone: selectedCustomer.value.phone || '',
      email: selectedCustomer.value.email || '',
      companyName: selectedCustomer.value.companyName || '',
      companyType: selectedCustomer.value.companyType || '',
      taxId: selectedCustomer.value.taxId || '',
      companyAddress: selectedCustomer.value.companyAddress || '',
    }
  }
}

const loadProducts = async () => {
  loadingProducts.value = true
  try {
    const response = await fetch(`${apiBase}/api/products`, {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (response.ok) {
      products.value = await response.json()
    }
  } catch (error) {
    console.error('Erreur chargement produits:', error)
  } finally {
    loadingProducts.value = false
  }
}

const filteredProducts = computed(() => {
  if (!productSearchQuery.value.trim()) {
    return products.value
  }
  const query = productSearchQuery.value.toLowerCase().trim()
  return products.value.filter(product => 
    product.name.toLowerCase().includes(query) ||
    (product.description && product.description.toLowerCase().includes(query))
  )
})

const loadDeliveryZones = async () => {
  try {
    const response = await fetch(`${apiBase}/api/delivery-zones/active`)
    if (response.ok) {
      deliveryZones.value = await response.json()
    }
  } catch (error) {
    console.error('Erreur chargement zones:', error)
  }
}

const loadDeliveryPersons = async () => {
  try {
    const response = await fetch(`${apiBase}/api/delivery-persons/active`, {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })
    if (response.ok) {
      deliveryPersons.value = await response.json()
    }
  } catch (error) {
    console.error('Erreur chargement livreurs:', error)
  }
}

const loadOrderPromoCodes = async () => {
  try {
    const response = await fetch(`${apiBase}/api/order-promo-codes`, {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })
    if (response.ok) {
      orderPromoCodes.value = await response.json()
    }
  } catch (error) {
    console.error('Erreur chargement codes promo:', error)
  }
}

const toggleProduct = (product: any) => {
  const existingIndex = selectedProducts.value.findIndex(item => item.productId === product.id)
  if (existingIndex >= 0) {
    selectedProducts.value.splice(existingIndex, 1)
  } else {
    // Si le produit a des customizations, ouvrir le modal
    if (product.customizationOptions && Object.keys(product.customizationOptions).length > 0) {
      productForCustomization.value = product
      tempCustomizations.value = {}
      // Initialiser les customizations vides pour chaque type
      Object.keys(product.customizationOptions).forEach(key => {
        tempCustomizations.value[key] = null
      })
      showCustomizationModal.value = true
    } else {
      // Pas de customizations, ajouter directement
      selectedProducts.value.push({
        productId: product.id,
        quantity: 1,
        price: getProductPriceWithPromo(product),
      })
    }
  }
}

const confirmCustomization = () => {
  if (!productForCustomization.value) return
  
  // Vérifier que toutes les customizations requises sont sélectionnées
  const customizationOptions = productForCustomization.value.customizationOptions
  const allSelected = Object.keys(customizationOptions).every(key => {
    const value = tempCustomizations.value[key]
    return value !== null && value !== undefined && value !== ''
  })
  
  if (!allSelected) {
    alert('Veuillez sélectionner une option pour chaque personnalisation')
    return
  }
  
  // Ajouter le produit avec ses customizations
  selectedProducts.value.push({
    productId: productForCustomization.value.id,
    quantity: 1,
    price: getProductPriceWithPromo(productForCustomization.value),
    customizations: { ...tempCustomizations.value },
  })
  
  // Fermer le modal
  showCustomizationModal.value = false
  productForCustomization.value = null
  tempCustomizations.value = {}
}

const cancelCustomization = () => {
  showCustomizationModal.value = false
  productForCustomization.value = null
  tempCustomizations.value = {}
}

const isProductSelected = (productId: number) => {
  return selectedProducts.value.some(item => item.productId === productId)
}

const updateQuantity = (productId: number, newQuantity: number) => {
  if (newQuantity < 1) return
  const item = selectedProducts.value.find(item => item.productId === productId)
  if (item) {
    item.quantity = newQuantity
  }
}

const removeProduct = (productId: number) => {
  selectedProducts.value = selectedProducts.value.filter(item => item.productId !== productId)
}

const getProductName = (productId: number) => {
  const product = products.value.find(p => p.id === productId)
  return product?.name || 'Produit'
}

const getProductImage = (product: any) => {
  if (product.images && product.images.length > 0) {
    // Si images est un tableau d'objets avec url
    const firstImage = product.images[0]
    return firstImage.url || firstImage
  }
  // Fallback sur l'image principale si disponible
  if (product.image) {
    return product.image
  }
  return null
}

const getProductPriceWithPromo = (product: any): number => {
  const basePrice = Number(product.price)
  if (!product.promotions || product.promotions.length === 0) {
    return basePrice
  }

  const rel = product.promotions[0]
  const promo = rel?.promotion || rel
  if (!promo || !promo.type || promo.value === undefined || promo.value === null) {
    return basePrice
  }

  const value = typeof promo.value === 'number' ? promo.value : Number(promo.value)
  let promoPrice = basePrice

  if (promo.type === 'PERCENTAGE') {
    promoPrice = basePrice * (1 - value / 100)
  } else if (promo.type === 'FIXED') {
    promoPrice = Math.max(0, basePrice - value)
  }

  return promoPrice
}

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.src = '/images/placeholder.png'
  img.onerror = null // Éviter les boucles infinies
}

const updateDeliveryFee = () => {
  // Le calcul se fait dans le computed orderTotal
}

const orderSubtotal = computed(() => {
  return selectedProducts.value.reduce((total, item) => {
    return total + (item.price * item.quantity)
  }, 0)
})

const deliveryFee = computed(() => {
  if (!requiresDelivery.value || !shippingAddress.value.deliveryZoneId) return 0
  const zone = deliveryZones.value.find(z => z.id === shippingAddress.value.deliveryZoneId)
  return zone ? Number(zone.price) : 0
})

// Montant de la remise liée au code promo sélectionné
const promoDiscount = computed(() => {
  if (!promoCode.value) return 0
  if (!orderPromoCodes.value || orderPromoCodes.value.length === 0) return 0

  const code = orderPromoCodes.value.find((c: any) => c.code === promoCode.value && c.isActive)
  if (!code) return 0

  const baseAmount = orderSubtotal.value + deliveryFee.value
  if (baseAmount <= 0) return 0

  const rawValue = (code as any).value
  const value = typeof rawValue === 'number' ? rawValue : Number(rawValue || 0)

  let discount = 0
  if (code.type === 'PERCENTAGE') {
    discount = baseAmount * (value / 100)
  } else {
    discount = value
  }

  if (discount > baseAmount) {
    discount = baseAmount
  }

  return discount
})

// Total affiché = sous-total + livraison - remise
const orderTotalWithDiscount = computed(() => {
  const base = orderSubtotal.value + deliveryFee.value
  const discount = promoDiscount.value
  return Math.max(0, base - discount)
})

const canCreateOrder = computed(() => {
  return selectedCustomer.value &&
    selectedProducts.value.length > 0 &&
    paymentMethod.value &&
    (!requiresDelivery.value || (shippingAddress.value.address && shippingAddress.value.city && shippingAddress.value.deliveryZoneId))
})

const createOrder = async () => {
  if (!canCreateOrder.value) return

  creatingOrder.value = true
  try {
    const orderData: any = {
      userId: selectedCustomer.value.id,
      items: selectedProducts.value.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.price,
        customization: item.customizations || null,
      })),
      paymentMethod: paymentMethod.value,
      requiresDelivery: requiresDelivery.value,
    }

    if (promoCode.value && promoCode.value.trim().length > 0) {
      orderData.promoCode = promoCode.value.trim()
    }

    if (requiresDelivery.value) {
      orderData.shippingAddress = {
        firstName: shippingAddress.value.firstName,
        lastName: shippingAddress.value.lastName,
        address: shippingAddress.value.address,
        city: shippingAddress.value.city,
        postalCode: shippingAddress.value.postalCode,
        country: shippingAddress.value.country,
        deliveryZoneId: shippingAddress.value.deliveryZoneId,
      }

      if (deliveryPersonId.value) {
        orderData.deliveryPersonId = deliveryPersonId.value
      }
    }

    const response = await fetch(`${apiBase}/api/orders/manual`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
      body: JSON.stringify(orderData),
    })

    if (response.ok) {
      const order = await response.json()
      createdOrder.value = order
      showReceiptModal.value = true
      closeCreateOrderModal()
      loadOrders()
    } else {
      const error = await response.json().catch(() => ({ message: 'Erreur' }))
      alert(error.message || 'Erreur lors de la création de la commande')
    }
  } catch (error) {
    console.error('Erreur création commande:', error)
    alert('Une erreur est survenue')
  } finally {
    creatingOrder.value = false
  }
}

const closeCreateOrderModal = () => {
  showCreateOrderModal.value = false
  customerPhone.value = ''
  selectedCustomer.value = null
  editingCustomer.value = false
  showCreateCustomerForm.value = false
  newCustomer.value = {
    customerType: 'INDIVIDUAL' as 'INDIVIDUAL' | 'COMPANY',
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    companyName: '',
    companyType: '',
    taxId: '',
    companyAddress: '',
  }
  editCustomer.value = {
    customerType: 'INDIVIDUAL' as 'INDIVIDUAL' | 'COMPANY',
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    companyName: '',
    companyType: '',
    taxId: '',
    companyAddress: '',
  }
  selectedProducts.value = []
  productSearchQuery.value = ''
  paymentMethod.value = ''
  requiresDelivery.value = false
  shippingAddress.value = {
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'Sénégal',
    deliveryZoneId: null,
  }
  deliveryPersonId.value = null
  promoCode.value = ''
}

const closeReceiptModal = () => {
  showReceiptModal.value = false
  createdOrder.value = null
}

const printReceipt = () => {
  const receiptContent = document.getElementById('receipt-content')
  if (!receiptContent) return

  const printWindow = window.open('', '_blank')
  if (!printWindow) return

  const receiptHTML = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Ticket de caisse - Commande #${createdOrder.value?.id}</title>
        <style>
          @page {
            size: 80mm 80mm;
            margin: 2mm;
          }
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          body {
            font-family: Arial, sans-serif;
            width: 76mm;
            height: 76mm;
            padding: 3mm;
            margin: 0;
            font-size: 8px;
            overflow: hidden;
          }
          .header {
            text-align: center;
            border-bottom: 1px solid #000;
            padding-bottom: 3mm;
            margin-bottom: 2mm;
          }
          .header h2 {
            font-size: 10px;
            font-weight: bold;
            margin-bottom: 1mm;
          }
          .header p {
            font-size: 7px;
            margin: 0.5mm 0;
          }
          .section {
            margin-bottom: 2mm;
            padding-bottom: 2mm;
            border-bottom: 0.5px solid #ccc;
          }
          .section-title {
            font-weight: bold;
            margin-bottom: 1mm;
            font-size: 8px;
          }
          .section-content {
            font-size: 7px;
          }
          .item {
            display: flex;
            justify-content: space-between;
            margin-bottom: 2mm;
            font-size: 7px;
            line-height: 1.2;
          }
          .item-name {
            flex: 1;
            word-break: break-word;
          }
          .item-price {
            font-weight: bold;
            margin-left: 2mm;
          }
          .total {
            display: flex;
            justify-content: space-between;
            font-weight: bold;
            font-size: 9px;
            margin-top: 2mm;
            padding-top: 2mm;
            border-top: 1px solid #000;
          }
          .footer {
            text-align: center;
            margin-top: 2mm;
            padding-top: 2mm;
            border-top: 0.5px solid #ccc;
            font-size: 6px;
            color: #666;
          }
          @media print {
            body {
              width: 80mm;
              height: 80mm;
            }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h2>Al Madina Boutique</h2>
          <p>Ticket de caisse</p>
          <p>Commande #${createdOrder.value?.id}</p>
          <p>${formatReceiptDate(createdOrder.value?.createdAt)}</p>
        </div>

        <div class="section">
          <div class="section-title">Client:</div>
          <div class="section-content">
            ${getCustomerName(createdOrder.value?.user)}
            ${createdOrder.value?.user?.phone ? `<br>${createdOrder.value.user.phone}` : ''}
          </div>
        </div>

        <div class="section">
          <div class="section-title">Articles:</div>
          ${createdOrder.value?.items?.map((item: any) => `
            <div class="item">
              <div class="item-name">
                ${item.product?.name || 'Produit'}<br>
                Qté: ${item.quantity} × ${formatPrice(Number(item.price))}
              </div>
              <div class="item-price">${formatPrice(Number(item.price) * item.quantity)}</div>
            </div>
          `).join('') || ''}
        </div>

        <div>
          <div class="item" style="font-size: 7px;">
            <span>Sous-total:</span>
            <span>${formatPrice(orderSubtotalFromReceipt.value)}</span>
          </div>
          ${createdOrder.value?.invoice?.shipping > 0 ? `
            <div class="item" style="font-size: 7px;">
              <span>Livraison:</span>
              <span>${formatPrice(Number(createdOrder.value.invoice.shipping))}</span>
            </div>
          ` : ''}
          <div class="total">
            <span>Total:</span>
            <span>${formatPrice(Number(createdOrder.value?.invoice?.total || createdOrder.value?.total))}</span>
          </div>
        </div>

        <div class="section">
          <div class="section-title">Paiement:</div>
          <div class="section-content">
            ${getPaymentMethodLabel(createdOrder.value?.invoice?.payment?.method)}
            <br>${getPaymentStatusLabel(createdOrder.value?.invoice?.payment?.status)}
          </div>
        </div>

        ${createdOrder.value?.shippingAddress ? `
          <div class="section" style="margin-bottom: 1mm;">
            <div class="section-title">Livraison:</div>
            <div class="section-content">
              ${createdOrder.value.shippingAddress.address}<br>
              ${createdOrder.value.shippingAddress.city}
            </div>
          </div>
        ` : ''}

        <div class="footer">
          <p>Merci de votre achat !</p>
        </div>
      </body>
    </html>
  `

  printWindow.document.write(receiptHTML)
  printWindow.document.close()
  printWindow.focus()
  setTimeout(() => {
    printWindow.print()
    printWindow.close()
  }, 250)
}

const formatReceiptDate = (dateString: string) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const getPaymentMethodLabel = (method?: string) => {
  if (!method) return 'Non spécifié'
  const labels: Record<string, string> = {
    CASH: 'Espèces',
    CARD: 'Carte bancaire',
    CREDIT_CARD: 'Carte bancaire',
    DEBIT_CARD: 'Carte bancaire',
    MOBILE_MONEY: 'Mobile Money',
    OM: 'Orange Money',
    ORANGE_MONEY_CI: 'Orange Money',
    WAVE: 'Wave',
    WAVE_CI: 'Wave',
    MTN: 'MTN',
    MTN_CI: 'MTN',
    MOOV: 'Moov Money',
    MOOV_CI: 'Moov Money',
    OTHER: 'Autre',
  }
  return labels[method] || method
}

const orderSubtotalFromReceipt = computed(() => {
  if (!createdOrder.value?.items) return 0
  return createdOrder.value.items.reduce((total: number, item: any) => {
    return total + (Number(item.price) * item.quantity)
  }, 0)
})

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XOF',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price).replace('XOF', 'FCFA')
}

onMounted(() => {
  loadOrders()
  loadOrderPromoCodes()
})

// Fonction helper pour obtenir le nom du client
const getCustomerName = (user: any) => {
  if (!user) return ''
  const customerType = user.customerType?.toUpperCase?.() || user.customerType
  console.log(customerType)
  var name = ''
  if (customerType === 'COMPANY') {
    name =  user.companyName
  } else {
    name = `${user.firstName || ''} ${user.lastName || ''}`.trim()
  }
  console.log(name)
  return name || user.email || 'Client'
}
</script>

