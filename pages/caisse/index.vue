<template>
  <div class="p-8 space-y-8">
    <!-- Header -->
    <div>
      <div class="bg-black rounded-2xl shadow-xl p-6 mb-2">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-lg font-bold text-white mb-1">Gestion de la Caisse</h1>
            <p class="text-white text-opacity-80 text-xs">
              Gérez votre caisse journalière et consultez l'historique
            </p>
          </div>
          <button
            v-if="(!loadingHistory && history && history.length > 0) && (!todayCashRegister || todayCashRegister.status === 'CLOSED')"
            @click="showOpenModal = true"
            class="px-4 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Ouvrir la caisse
          </button>
          <button
            v-else-if="todayCashRegister && todayCashRegister.status === 'OPEN'"
            @click="showCloseModal = true"
            class="px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition"
          >
            Fermer la caisse
          </button>
        </div>
      </div>
    </div>

    <!-- Caisse du jour -->
    <div v-if="loading" class="text-center py-12 text-gray-500">
      Chargement...
    </div>

    <div v-else-if="!todayCashRegister" class="bg-white rounded-2xl shadow-lg p-8 text-center">
      <svg class="w-16 h-16 mx-auto mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
      <template v-if="!loadingHistory && (!history || history.length === 0)">
        <h3 class="text-lg font-semibold text-gray-900 mb-2">Aucune caisse créée</h3>
        <p class="text-gray-500 mb-4">Veuillez contacter l'administrateur</p>
      </template>
      <template v-else>
        <h3 class="text-lg font-semibold text-gray-900 mb-2">Aucune caisse ouverte aujourd'hui</h3>
        <p class="text-gray-500 mb-4">Ouvrez une caisse pour commencer les transactions</p>
        <button
          @click="showOpenModal = true"
          class="px-6 py-2 bg-[#DA9E19] text-white rounded-lg font-semibold hover:bg-[#c88e15] transition"
        >
          Ouvrir la caisse
        </button>
      </template>
    </div>

    <div v-else class="space-y-6">
      <!-- Statut de la caisse -->
      <div class="bg-white rounded-2xl shadow-lg p-6">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-base font-bold text-gray-900">Caisse du {{ formatDate(new Date()) }}</h2>
          <span
            class="px-3 py-1 rounded text-xs font-semibold"
            :class="todayCashRegister.status === 'OPEN' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'"
          >
            {{ todayCashRegister.status === 'OPEN' ? 'OUVERTE' : 'FERMÉE' }}
          </span>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div class="p-4 bg-gray-50 rounded-lg">
            <p class="text-xs text-gray-500 mb-1">Solde d'ouverture</p>
            <p class="text-lg font-bold text-gray-900">
              {{ formatPrice(Number(todayCashRegister.openingBalance)) }}
            </p>
          </div>
          <div v-if="todayCashRegister.status === 'OPEN'" class="p-4 bg-blue-50 rounded-lg">
            <p class="text-xs text-blue-600 mb-1">Solde actuel</p>
            <p class="text-lg font-bold text-blue-900">
              {{ formatPrice(Number(todayCashRegister.currentExpectedBalance || todayCashRegister.openingBalance)) }}
            </p>
          </div>
          <div v-if="todayCashRegister.status === 'CLOSED'" class="p-4 bg-green-50 rounded-lg">
            <p class="text-xs text-green-600 mb-1">Solde réel</p>
            <p class="text-lg font-bold text-green-900">
              {{ formatPrice(Number(todayCashRegister.actualBalance || todayCashRegister.closingBalance || 0)) }}
            </p>
          </div>
          <div v-if="todayCashRegister.status === 'CLOSED' && todayCashRegister.difference" class="p-4 rounded-lg"
            :class="Number(todayCashRegister.difference) >= 0 ? 'bg-green-50' : 'bg-red-50'"
          >
            <p class="text-xs mb-1"
              :class="Number(todayCashRegister.difference) >= 0 ? 'text-green-600' : 'text-red-600'"
            >
              Différence
            </p>
            <p class="text-lg font-bold"
              :class="Number(todayCashRegister.difference) >= 0 ? 'text-green-900' : 'text-red-900'"
            >
              {{ formatPrice(Number(todayCashRegister.difference)) }}
            </p>
          </div>
        </div>

        <div v-if="todayCashRegister.status === 'OPEN'" class="mt-4 pt-4 border-t border-gray-200">
          <div>
            <p class="text-xs text-gray-500">Ouverte à</p>
            <p class="text-sm font-medium text-gray-900">{{ formatDateTime(todayCashRegister.openTime) }}</p>
          </div>
        </div>

        <div v-else class="mt-4 pt-4 border-t border-gray-200">
          <div>
            <p class="text-xs text-gray-500">Ouverte à</p>
            <p class="text-sm font-medium text-gray-900">{{ formatDateTime(todayCashRegister.openTime) }}</p>
            <p class="text-xs text-gray-500 mt-1">Fermée à</p>
            <p class="text-sm font-medium text-gray-900">{{ formatDateTime(todayCashRegister.closeTime) }}</p>
          </div>
        </div>
      </div>

      <!-- Actions rapides -->
      <div v-if="todayCashRegister.status === 'OPEN'" class="bg-white rounded-2xl shadow-lg p-6">
        <h2 class="text-base font-bold text-gray-900 mb-4">Actions rapides</h2>
        <div class="flex flex-wrap gap-3">
          <button
            @click="showCreateOrderModal = true"
            class="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Créer une commande
          </button>
          <button
            @click="showCreateTransactionModal = true"
            class="px-4 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Créer une transaction
          </button>
        </div>
      </div>

      <!-- Voir les commandes (toujours visible) -->
      <div class="bg-white rounded-2xl shadow-lg p-6">
        <div class="flex items-center justify-between">
          <div>
            <h2 class="text-base font-bold text-gray-900 mb-1">Commandes de la boutique</h2>
            <p class="text-xs text-gray-500">Consultez toutes les commandes de la boutique</p>
          </div>
          <button
            @click="showOrdersModal = true; loadOrders()"
            class="px-4 py-2 bg-[#DA9E19] text-white rounded-lg font-semibold hover:bg-[#c88e15] transition"
          >
            Voir les commandes
          </button>
        </div>
      </div>

      <!-- Transactions récentes -->
      <div v-if="todayCashRegister.transactions && todayCashRegister.transactions.length > 0" class="bg-white rounded-2xl shadow-lg p-6">
        <h2 class="text-base font-bold text-gray-900 mb-4">Transactions récentes</h2>
        <div class="space-y-2">
          <div
            v-for="transaction in todayCashRegister.transactions.slice(0, 5)"
            :key="transaction.id"
            class="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
          >
            <div class="flex-1">
              <p class="text-sm font-medium text-gray-900">{{ getTransactionTypeLabel(transaction.type) }}</p>
              <p class="text-xs text-gray-500">{{ transaction.description || 'Aucune description' }}</p>
              <p class="text-xs text-gray-400 mt-1">{{ formatDateTime(transaction.createdAt) }}</p>
            </div>
            <div class="text-right">
              <p
                class="text-sm font-semibold"
                :class="Number(transaction.amount) >= 0 ? 'text-green-600' : 'text-red-600'"
              >
                {{ Number(transaction.amount) >= 0 ? '+' : '' }}{{ formatPrice(Number(transaction.amount)) }} CFA
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Historique -->
    <div class="bg-white rounded-2xl shadow-lg p-6">
      <h2 class="text-base font-bold text-gray-900 mb-4">Historique des caisses</h2>
      <div v-if="loadingHistory" class="text-center py-8 text-gray-500">
        Chargement...
      </div>
      <div v-else-if="history.length === 0" class="text-center py-8 text-gray-400">
        Aucun historique disponible
      </div>
      <div v-else class="overflow-x-auto">
        <table class="min-w-full text-left">
          <thead class="bg-gray-50 text-gray-500">
            <tr>
              <th class="px-4 py-3 font-medium text-xs">Date</th>
              <th class="px-4 py-3 font-medium text-xs">Statut</th>
              <th class="px-4 py-3 font-medium text-xs">Solde d'ouverture</th>
              <th class="px-4 py-3 font-medium text-xs">Solde de fermeture</th>
                <th class="px-4 py-3 font-medium text-xs">Différence</th>
              <th class="px-4 py-3 font-medium text-xs text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="cashRegister in history"
              :key="cashRegister.id"
              class="border-t border-gray-100 hover:bg-gray-50"
            >
              <td class="px-4 py-3 text-gray-700 text-xs">{{ formatDate(new Date(cashRegister.date)) }}</td>
              <td class="px-4 py-3">
                <span
                  class="px-2 py-1 rounded text-[10px] font-semibold"
                  :class="cashRegister.status === 'OPEN' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'"
                >
                  {{ cashRegister.status === 'OPEN' ? 'OUVERTE' : 'FERMÉE' }}
                </span>
              </td>
              <td class="px-4 py-3 text-gray-700 text-xs">{{ formatPrice(Number(cashRegister.openingBalance)) }}</td>
              <td class="px-4 py-3 text-gray-700 text-xs">
                {{ cashRegister.closingBalance ? formatPrice(Number(cashRegister.closingBalance)) : '-' }}
              </td>
              <td class="px-4 py-3 text-xs"
                :class="cashRegister.difference && Number(cashRegister.difference) >= 0 ? 'text-green-600' : cashRegister.difference ? 'text-red-600' : 'text-gray-500'"
              >
                {{ cashRegister.difference ? formatPrice(Number(cashRegister.difference)) : '-' }}
              </td>
              <td class="px-4 py-3 text-right">
                <NuxtLink
                  :to="`/caisse/${cashRegister.id}`"
                  class="inline-flex items-center px-3 py-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition"
                >
                  Voir
                </NuxtLink>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal Ouvrir la caisse -->
    <div
      v-if="showOpenModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="showOpenModal = false"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div class="p-6 border-b border-gray-200">
          <h2 class="text-xl font-bold text-gray-900">Ouvrir la caisse</h2>
        </div>
        <div class="p-6 space-y-4">
          <div v-if="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {{ error }}
          </div>
          <div class="flex gap-3 justify-end">
            <button
              @click="showOpenModal = false"
              class="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
            >
              Annuler
            </button>
            <button
              @click="openCashRegister"
              :disabled="opening"
              class="px-4 py-2 bg-[#DA9E19] text-white rounded-lg font-semibold hover:bg-[#c88e15] transition disabled:opacity-50"
            >
              {{ opening ? 'Ouverture...' : 'Ouvrir' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Fermer la caisse -->
    <div
      v-if="showCloseModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="showCloseModal = false"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div class="p-6 border-b border-gray-200">
          <h2 class="text-xl font-bold text-gray-900">Fermer la caisse</h2>
        </div>
        <div class="p-6 space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Solde de fermeture (CFA)
            </label>
            <div class="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg">
              <p class="text-xl font-bold text-gray-900">
                {{ formatPrice(Number(todayCashRegister?.currentExpectedBalance || todayCashRegister?.openingBalance || 0)) }}
              </p>
              <p class="text-xs text-gray-500 mt-1">Solde calculé automatiquement</p>
            </div>
          </div>
          <div class="bg-blue-50 border border-blue-200 text-blue-800 px-4 py-3 rounded-lg text-sm">
            <p class="font-semibold mb-1">Information</p>
            <p>Le solde de fermeture est calculé automatiquement à partir des transactions de la journée.</p>
          </div>
          <div v-if="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {{ error }}
          </div>
          <div class="flex gap-3 justify-end">
            <button
              @click="showCloseModal = false"
              class="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
            >
              Annuler
            </button>
            <button
              @click="closeCashRegister"
              :disabled="closing"
              class="px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition disabled:opacity-50"
            >
              {{ closing ? 'Fermeture...' : 'Fermer' }}
            </button>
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

              <!-- Client trouvé -->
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
                  <p class="text-xs text-gray-500 mt-1">
                    Si vous renseignez un email, un mot de passe sera généré et envoyé à cette adresse
                  </p>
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
                class="flex items-start justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div class="flex-1">
                  <p class="text-sm font-medium text-gray-900">{{ getProductName(item.productId) }}</p>
                  <p class="text-xs text-gray-600">{{ formatPrice(Number(item.price)) }}</p>
                  <div v-if="item.customizations && Object.keys(item.customizations).length > 0" class="mt-2 text-xs text-gray-600">
                    <p class="font-medium mb-1">Personnalisations:</p>
                    <div v-for="(value, key) in item.customizations" :key="key" class="ml-2">
                      <span class="font-medium">{{ key }}:</span>
                      <span class="ml-1">{{ Array.isArray(value) ? value.join(', ') : String(value) }}</span>
                    </div>
                  </div>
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
                      {{ zone.name }} - {{ formatPrice(Number(zone.price)) }} CFA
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

    <!-- Modal Voir les commandes -->
    <div
      v-if="showOrdersModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="showOrdersModal = false"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        <div class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 class="text-xl font-bold text-gray-900">Commandes de la boutique</h2>
          <button
            @click="showOrdersModal = false"
            class="text-gray-400 hover:text-gray-600 transition"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div class="p-6">
          <!-- Barre de recherche -->
          <div class="mb-6">
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Rechercher une commande
            </label>
            <input
              v-model="orderSearchQuery"
              type="text"
              placeholder="Rechercher par ID, nom client, téléphone..."
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
            />
          </div>

          <!-- Tableau des commandes -->
          <div v-if="loadingOrders" class="text-center py-8 text-gray-500">
            Chargement...
          </div>
          <div v-else-if="filteredOrders.length === 0" class="text-center py-8 text-gray-400">
            Aucune commande trouvée.
          </div>
          <div v-else class="overflow-x-auto">
            <table class="min-w-full text-left text-xs">
              <thead class="bg-gray-50 text-gray-500">
                <tr>
                  <th class="px-4 py-3 font-medium">ID</th>
                  <th class="px-4 py-3 font-medium">Client</th>
                  <th class="px-4 py-3 font-medium">Total</th>
                  <th class="px-4 py-3 font-medium">Statut</th>
                  <th class="px-4 py-3 font-medium">Paiement</th>
                  <th class="px-4 py-3 font-medium">Date</th>
                  <th class="px-4 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="order in filteredOrders"
                  :key="order.id"
                  class="border-t border-gray-100 hover:bg-gray-50"
                >
                  <td class="px-4 py-3 text-gray-900 font-semibold">#{{ order.id }}</td>
                  <td class="px-4 py-3 text-gray-700">
                    {{ order.user?.firstName }} {{ order.user?.lastName }}
                    <span v-if="order.user?.phone" class="text-gray-500 block text-[10px]">
                      {{ order.user.phone }}
                    </span>
                  </td>
                  <td class="px-4 py-3 text-gray-700">
                    {{ formatPrice(Number(order.total)) }}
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
                    {{ formatDateTime(order.createdAt) }}
                  </td>
                  <td class="px-4 py-3">
                    <button
                      @click="viewOrder(order)"
                      class="inline-flex items-center px-3 py-1 text-[10px] font-semibold text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition"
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

    <!-- Modal Détail de commande -->
    <div
      v-if="showOrderDetailModal && selectedOrder"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto"
      @click.self="closeOrderDetailModal"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto my-8">
        <!-- Header -->
        <div class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 class="text-xl font-bold text-gray-900">Commande #{{ selectedOrder.id }}</h2>
          <button
            @click="closeOrderDetailModal"
            class="text-gray-400 hover:text-gray-600 transition"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div v-if="loadingOrderDetail" class="text-center py-12 text-gray-500">
          Chargement...
        </div>

        <div v-else class="p-6 space-y-6">
          <!-- Informations générales -->
          <div class="bg-gray-50 rounded-lg p-4">
            <h3 class="text-base font-bold text-gray-900 mb-4">Informations générales</h3>
            <div class="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p class="text-gray-500 mb-1">Statut</p>
                <span
                  class="inline-block px-3 py-1 rounded text-xs font-semibold"
                  :class="getStatusClass(selectedOrder.status)"
                >
                  {{ getStatusLabel(selectedOrder.status) }}
                </span>
              </div>
              <div>
                <p class="text-gray-500 mb-1">Date</p>
                <p class="text-gray-900">{{ formatDateTime(selectedOrder.createdAt) }}</p>
              </div>
              <div>
                <p class="text-gray-500 mb-1">Total</p>
                <p class="text-gray-900 font-semibold">
                  {{ formatPrice(typeof selectedOrder.total === 'number' ? selectedOrder.total : Number(selectedOrder.total || 0)) }}
                </p>
              </div>
              <div>
                <p class="text-gray-500 mb-1">Paiement</p>
                <span
                  class="inline-block px-3 py-1 rounded text-xs font-semibold"
                  :class="getPaymentStatusClass(selectedOrder.invoice?.payment?.status)"
                >
                  {{ getPaymentStatusLabel(selectedOrder.invoice?.payment?.status) }}
                </span>
              </div>
              <div v-if="selectedOrder.shippingAddress?.deliveryZone?.price">
                <p class="text-gray-500 mb-1">Prix de livraison</p>
                <p class="text-gray-900 font-semibold">
                  {{ formatPrice(Number(selectedOrder.shippingAddress.deliveryZone.price)) }}
                </p>
              </div>
            </div>
          </div>

          <!-- Client -->
          <div class="bg-gray-50 rounded-lg p-4">
            <h3 class="text-base font-bold text-gray-900 mb-4">Client</h3>
            <div class="text-sm space-y-2">
              <p class="text-gray-900">
                <span class="font-semibold">{{ selectedOrder.user?.firstName }} {{ selectedOrder.user?.lastName }}</span>
              </p>
              <p class="text-gray-600" v-if="selectedOrder.user?.email">{{ selectedOrder.user.email }}</p>
              <p class="text-gray-600" v-if="selectedOrder.user?.phone">{{ selectedOrder.user.phone }}</p>
            </div>
          </div>

          <!-- Adresse de livraison -->
          <div v-if="selectedOrder.shippingAddress" class="bg-gray-50 rounded-lg p-4">
            <h3 class="text-base font-bold text-gray-900 mb-4">Adresse de livraison</h3>
            <div class="text-sm space-y-1 text-gray-700">
              <p>{{ selectedOrder.shippingAddress.firstName }} {{ selectedOrder.shippingAddress.lastName }}</p>
              <p>{{ selectedOrder.shippingAddress.address }}</p>
              <p>{{ selectedOrder.shippingAddress.city }}, {{ selectedOrder.shippingAddress.postalCode }}</p>
              <p>{{ selectedOrder.shippingAddress.country }}</p>
              <p v-if="selectedOrder.shippingAddress.phone" class="mt-2">Téléphone: {{ selectedOrder.shippingAddress.phone }}</p>
              <p v-if="selectedOrder.shippingAddress.deliveryZone" class="mt-2">
                Zone de livraison: <span class="font-semibold">{{ selectedOrder.shippingAddress.deliveryZone.name }}</span>
                <span v-if="selectedOrder.shippingAddress.deliveryZone.price">
                  ({{ formatPrice(Number(selectedOrder.shippingAddress.deliveryZone.price)) }})
                </span>
              </p>
            </div>
          </div>

          <!-- Gestion livreur -->
          <div v-if="selectedOrder.shippingAddress" class="bg-gray-50 rounded-lg p-4">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-base font-bold text-gray-900">Gestion livreur</h3>
              <button
                v-if="canAssignDeliveryPerson"
                @click="showAssignModal = true; loadAvailableDeliveryPersons()"
                class="px-4 py-2 text-xs font-semibold text-white bg-black hover:bg-gray-800 rounded-lg transition"
              >
                {{ selectedOrder.deliveryPerson ? 'Changer le livreur' : 'Affecter un livreur' }}
              </button>
            </div>
            <div v-if="selectedOrder.deliveryPerson" class="text-sm space-y-1 text-gray-700">
              <p class="font-semibold">{{ selectedOrder.deliveryPerson.firstName }} {{ selectedOrder.deliveryPerson.lastName }}</p>
              <p>Téléphone: {{ selectedOrder.deliveryPerson.phone }}</p>
              <p v-if="selectedOrder.deliveryPerson.email">Email: {{ selectedOrder.deliveryPerson.email }}</p>
              <p v-if="selectedOrder.deliveryPerson.vehicleType" class="mt-2">
                Véhicule: {{ selectedOrder.deliveryPerson.vehicleType }}
                <span v-if="selectedOrder.deliveryPerson.licensePlate"> ({{ selectedOrder.deliveryPerson.licensePlate }})</span>
              </p>
            </div>
            <p v-else class="text-sm text-gray-500 italic">Aucun livreur affecté</p>
          </div>

          <!-- Livreur (Section séparée si pas d'adresse) -->
          <div v-else-if="!selectedOrder.shippingAddress" class="bg-gray-50 rounded-lg p-4">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-base font-bold text-gray-900">Livreur</h3>
              <button
                v-if="canAssignDeliveryPerson"
                @click="showAssignModal = true; loadAvailableDeliveryPersons()"
                class="px-4 py-2 text-xs font-semibold text-white bg-black hover:bg-gray-800 rounded-lg transition"
              >
                {{ selectedOrder.deliveryPerson ? 'Changer le livreur' : 'Affecter un livreur' }}
              </button>
            </div>
            <div v-if="selectedOrder.deliveryPerson" class="text-sm space-y-1 text-gray-700">
              <p class="font-semibold">{{ selectedOrder.deliveryPerson.firstName }} {{ selectedOrder.deliveryPerson.lastName }}</p>
              <p>Téléphone: {{ selectedOrder.deliveryPerson.phone }}</p>
              <p v-if="selectedOrder.deliveryPerson.email">Email: {{ selectedOrder.deliveryPerson.email }}</p>
              <p v-if="selectedOrder.deliveryPerson.vehicleType" class="mt-2">
                Véhicule: {{ selectedOrder.deliveryPerson.vehicleType }}
                <span v-if="selectedOrder.deliveryPerson.licensePlate"> ({{ selectedOrder.deliveryPerson.licensePlate }})</span>
              </p>
            </div>
            <p v-else class="text-sm text-gray-500 italic">Aucun livreur affecté</p>
          </div>

          <!-- Produits -->
          <div class="bg-gray-50 rounded-lg p-4">
            <h3 class="text-base font-bold text-gray-900 mb-4">Produits</h3>
            <div class="overflow-x-auto">
              <table class="min-w-full text-sm">
                <thead class="bg-white">
                  <tr>
                    <th class="px-4 py-3 text-left text-gray-700 font-medium">Produit</th>
                    <th class="px-4 py-3 text-center text-gray-700 font-medium">Quantité</th>
                    <th class="px-4 py-3 text-right text-gray-700 font-medium">Prix unitaire</th>
                    <th class="px-4 py-3 text-right text-gray-700 font-medium">Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="item in selectedOrder.items" :key="item.id" class="border-t border-gray-200">
                    <td class="px-4 py-3 text-gray-900">{{ item.product?.name || 'Produit' }}</td>
                    <td class="px-4 py-3 text-center text-gray-700">{{ item.quantity }}</td>
                    <td class="px-4 py-3 text-right text-gray-700">
                      {{ formatPrice(typeof item.price === 'number' ? item.price : Number(item.price || 0)) }}
                    </td>
                    <td class="px-4 py-3 text-right text-gray-900 font-semibold">
                      {{ formatPrice((typeof item.price === 'number' ? item.price : Number(item.price || 0)) * (item.quantity || 0)) }}
                    </td>
                  </tr>
                </tbody>
                <tfoot class="bg-white">
                  <tr class="border-t-2 border-gray-300">
                    <td colspan="3" class="px-4 py-3 text-right text-gray-700 font-semibold">
                      Sous-total produits:
                    </td>
                    <td class="px-4 py-3 text-right text-gray-900 font-semibold">
                      {{ formatPrice(selectedOrder.items?.reduce((sum: number, item: any) => {
                        const price = typeof item.price === 'number' ? item.price : Number(item.price || 0)
                        const qty = item.quantity || 0
                        return sum + (price * qty)
                      }, 0) || 0) }}
                    </td>
                  </tr>
                  <tr v-if="selectedOrder.shippingAddress?.deliveryZone?.price">
                    <td colspan="3" class="px-4 py-3 text-right text-gray-700 font-semibold">
                      Livraison:
                    </td>
                    <td class="px-4 py-3 text-right text-gray-900 font-semibold">
                      {{ formatPrice(Number(selectedOrder.shippingAddress.deliveryZone.price || 0)) }}
                    </td>
                  </tr>
                  <tr v-else-if="selectedOrder.invoice?.shipping">
                    <td colspan="3" class="px-4 py-3 text-right text-gray-700 font-semibold">
                      Livraison:
                    </td>
                    <td class="px-4 py-3 text-right text-gray-900 font-semibold">
                      {{ formatPrice(Number(selectedOrder.invoice.shipping || 0)) }}
                    </td>
                  </tr>
                  <tr v-else>
                    <td colspan="3" class="px-4 py-3 text-right text-gray-700 font-semibold">
                      Livraison:
                    </td>
                    <td class="px-4 py-3 text-right text-gray-900 font-semibold">
                      {{ formatPrice(0) }}
                    </td>
                  </tr>
                  <tr class="bg-gray-100">
                    <td colspan="3" class="px-4 py-3 text-right text-gray-900 font-bold text-base">
                      Total:
                    </td>
                    <td class="px-4 py-3 text-right text-gray-900 font-bold text-base">
                      {{ formatPrice(typeof selectedOrder.total === 'number' ? selectedOrder.total : Number(selectedOrder.total || 0)) }}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          <!-- Actions -->
          <div class="bg-gray-50 rounded-lg p-4">
            <h3 class="text-base font-bold text-gray-900 mb-4">Actions</h3>
            <div class="flex flex-wrap gap-3">
              <button
                v-if="selectedOrder.invoice"
                @click="viewInvoice"
                class="px-4 py-2 text-sm font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition"
              >
                Voir la facture
              </button>
              <button
                v-if="selectedOrder.invoice?.payment?.status !== 'COMPLETED' && selectedOrder.status !== 'CANCELLED'"
                @click="validatePayment"
                class="px-4 py-2 text-sm font-semibold text-green-600 bg-green-50 hover:bg-green-100 rounded-lg transition"
              >
                Valider paiement
              </button>
              <button
                v-if="selectedOrder.invoice?.payment?.status !== 'COMPLETED' && selectedOrder.status !== 'CANCELLED'"
                @click="cancelOrder"
                class="px-4 py-2 text-sm font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition"
              >
                Annuler la commande
              </button>
              <button
                v-if="canStartShipping"
                @click="startShipping"
                :disabled="updatingStatus"
                class="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {{ updatingStatus ? 'Mise à jour...' : 'Démarrer la livraison' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Affecter livreur -->
    <div
      v-if="showAssignModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="showAssignModal = false"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div class="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 class="text-xl font-bold text-gray-900">Affecter un livreur</h2>
          <button
            @click="showAssignModal = false"
            class="text-gray-400 hover:text-gray-600 transition"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="p-6">
          <div v-if="loadingDeliveryPersons" class="text-center py-4 text-gray-500">
            Chargement des livreurs...
          </div>
          <div v-else-if="availableDeliveryPersons.length === 0" class="text-center py-4 text-gray-500">
            Aucun livreur disponible
          </div>
          <div v-else>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Sélectionner un livreur
            </label>
            <select
              v-model="selectedDeliveryPersonId"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
            >
              <option value="">-- Sélectionner --</option>
              <option
                v-for="person in availableDeliveryPersons"
                :key="person.id"
                :value="person.id"
              >
                {{ person.firstName }} {{ person.lastName }} - {{ person.phone }}
              </option>
            </select>
            <div v-if="assignError" class="mt-2 text-sm text-red-600">{{ assignError }}</div>
            <div v-if="assignSuccess" class="mt-2 text-sm text-green-600">{{ assignSuccess }}</div>
          </div>
        </div>

        <div class="px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3">
          <button
            @click="showAssignModal = false"
            class="px-4 py-2 rounded-lg text-sm font-semibold text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 transition"
          >
            Annuler
          </button>
          <button
            @click="assignDeliveryPerson"
            :disabled="!selectedDeliveryPersonId || assigning"
            class="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-black hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ assigning ? 'Affectation...' : 'Affecter' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Modal Facture -->
    <div
      v-if="showInvoiceModal && selectedInvoice"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="closeInvoiceModal"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <!-- Header du modal -->
        <div class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 class="text-xl font-bold text-gray-900">Facture #{{ selectedInvoice.invoice.invoiceNumber }}</h2>
          <button
            @click="closeInvoiceModal"
            class="text-gray-400 hover:text-gray-600 transition"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Contenu de la facture -->
        <div class="p-6 space-y-6">
          <!-- Informations de la facture -->
          <div class="grid grid-cols-2 gap-6">
            <div>
              <h3 class="text-sm font-semibold text-gray-700 mb-2">Informations de la facture</h3>
              <p class="text-sm text-gray-600">Numéro: {{ selectedInvoice.invoice.invoiceNumber }}</p>
              <p class="text-sm text-gray-600">Date: {{ formatDate(selectedInvoice.invoice.createdAt) }}</p>
              <p class="text-sm text-gray-600">Commande #{{ selectedInvoice.order.id }}</p>
            </div>
            <div>
              <h3 class="text-sm font-semibold text-gray-700 mb-2">Client</h3>
              <p class="text-sm text-gray-600">{{ selectedInvoice.customer.firstName }} {{ selectedInvoice.customer.lastName }}</p>
              <p class="text-sm text-gray-600" v-if="selectedInvoice.customer.email">{{ selectedInvoice.customer.email }}</p>
              <p class="text-sm text-gray-600" v-if="selectedInvoice.customer.phone">{{ selectedInvoice.customer.phone }}</p>
            </div>
          </div>

          <!-- Adresse de livraison -->
          <div v-if="selectedInvoice.shippingAddress">
            <h3 class="text-sm font-semibold text-gray-700 mb-2">Adresse de livraison</h3>
            <p class="text-sm text-gray-600">{{ selectedInvoice.shippingAddress.firstName }} {{ selectedInvoice.shippingAddress.lastName }}</p>
            <p class="text-sm text-gray-600">{{ selectedInvoice.shippingAddress.address }}</p>
            <p class="text-sm text-gray-600">{{ selectedInvoice.shippingAddress.city }}, {{ selectedInvoice.shippingAddress.postalCode }}</p>
            <p class="text-sm text-gray-600">{{ selectedInvoice.shippingAddress.country }}</p>
            <p v-if="selectedInvoice.shippingAddress.phone" class="text-sm text-gray-600 mt-1">
              Téléphone: {{ selectedInvoice.shippingAddress.phone }}
            </p>
            <p v-if="selectedInvoice.shippingAddress.deliveryZone" class="text-sm text-gray-600 mt-1">
              Zone de livraison: <span class="font-semibold">{{ selectedInvoice.shippingAddress.deliveryZone.name }}</span>
              <span v-if="selectedInvoice.shippingAddress.deliveryZone.price">
                ({{ typeof selectedInvoice.shippingAddress.deliveryZone.price === 'number' ? selectedInvoice.shippingAddress.deliveryZone.price.toFixed(2) : Number(selectedInvoice.shippingAddress.deliveryZone.price).toFixed(2) }} CFA)
              </span>
            </p>
          </div>

          <!-- Informations de livraison (Livreur) -->
          <div v-if="selectedInvoice.order?.deliveryPerson" class="border-t border-gray-300 pt-4">
            <h3 class="text-sm font-semibold text-gray-700 mb-2">Livraison</h3>
            <div class="text-sm text-gray-600 space-y-1">
              <p class="font-semibold">{{ selectedInvoice.order.deliveryPerson.firstName }} {{ selectedInvoice.order.deliveryPerson.lastName }}</p>
              <p>Téléphone: {{ selectedInvoice.order.deliveryPerson.phone }}</p>
              <p v-if="selectedInvoice.order.deliveryPerson.email">Email: {{ selectedInvoice.order.deliveryPerson.email }}</p>
              <p v-if="selectedInvoice.order.deliveryPerson.vehicleType" class="mt-2">
                Véhicule: {{ selectedInvoice.order.deliveryPerson.vehicleType }}
                <span v-if="selectedInvoice.order.deliveryPerson.licensePlate"> ({{ selectedInvoice.order.deliveryPerson.licensePlate }})</span>
              </p>
            </div>
          </div>
          <div v-else-if="selectedInvoice.order" class="border-t border-gray-300 pt-4">
            <h3 class="text-sm font-semibold text-gray-700 mb-2">Livraison</h3>
            <p class="text-sm text-gray-500 italic">Aucun livreur affecté</p>
          </div>

          <!-- Produits -->
          <div>
            <h3 class="text-sm font-semibold text-gray-700 mb-3">Détail des produits</h3>
            <table class="min-w-full text-sm">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-4 py-2 text-left text-gray-700">Produit</th>
                  <th class="px-4 py-2 text-center text-gray-700">Quantité</th>
                  <th class="px-4 py-2 text-right text-gray-700">Prix unitaire</th>
                  <th class="px-4 py-2 text-right text-gray-700">Total</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in selectedInvoice.items" :key="item.id" class="border-t border-gray-200">
                  <td class="px-4 py-2 text-gray-700">{{ item.product?.name || 'Produit' }}</td>
                  <td class="px-4 py-2 text-center text-gray-700">{{ item.quantity }}</td>
                  <td class="px-4 py-2 text-right text-gray-700">{{ Number(item.price).toFixed(0) }} FCFA</td>
                  <td class="px-4 py-2 text-right text-gray-700">{{ (Number(item.price) * item.quantity).toFixed(0) }} FCFA</td>
                </tr>
                <tr class="border-t-2 border-gray-300 bg-gray-50">
                  <td class="px-4 py-2 text-gray-700 font-semibold">Livraison</td>
                  <td class="px-4 py-2 text-center text-gray-700">-</td>
                  <td class="px-4 py-2 text-right text-gray-700">-</td>
                  <td class="px-4 py-2 text-right text-gray-700 font-semibold">{{ Number(selectedInvoice.invoice.shipping || selectedInvoice.shippingAddress?.deliveryZone?.price || 0).toFixed(0) }} FCFA</td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Totaux -->
          <div class="border-t border-gray-300 pt-4">
            <div class="flex justify-end space-x-4">
              <div class="text-right space-y-2">
                <div class="text-sm text-gray-600">
                  <span class="mr-4">Sous-total produits:</span>
                  <span class="font-semibold">{{ Number(selectedInvoice.invoice.subtotal || 0).toFixed(0) }} FCFA</span>
                </div>
                <div
                  v-if="selectedInvoice.invoice.discount && Number(selectedInvoice.invoice.discount) > 0"
                  class="text-sm text-gray-600"
                >
                  <span class="mr-4">
                    Remise
                    <span v-if="selectedOrder.orderPromoCode?.code">
                      ({{ selectedOrder.orderPromoCode.code }})
                    </span>
                    :
                  </span>
                  <span class="font-semibold">
                    -{{ Number(selectedInvoice.invoice.discount).toFixed(0) }} FCFA
                  </span>
                </div>
                <div class="text-sm text-gray-600">
                  <span class="mr-4">Livraison:</span>
                  <span class="font-semibold">{{ Number(selectedInvoice.invoice.shipping || selectedInvoice.shippingAddress?.deliveryZone?.price || 0).toFixed(0) }} FCFA</span>
                </div>
                <div class="text-base font-bold text-gray-900 pt-2 border-t border-gray-300">
                  <span class="mr-4">Total:</span>
                  <span>{{ Number(selectedInvoice.invoice.total || 0).toFixed(0) }} FCFA</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Informations de paiement -->
          <div v-if="selectedInvoice.payment" class="border-t border-gray-300 pt-4">
            <h3 class="text-sm font-semibold text-gray-700 mb-2">Informations de paiement</h3>
            <p class="text-sm text-gray-600">Statut: {{ getPaymentStatusLabel(selectedInvoice.payment.status) }}</p>
            <p class="text-sm text-gray-600">Méthode: {{ getPaymentMethodLabel(selectedInvoice.payment.method) }}</p>
            <p class="text-sm text-gray-600" v-if="selectedInvoice.payment.paidAt">
              Date de paiement: {{ formatDate(selectedInvoice.payment.paidAt) }}
            </p>
          </div>
        </div>

        <!-- Footer du modal -->
        <div class="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4 flex items-center justify-end gap-3">
          <button
            @click="closeInvoiceModal"
            class="px-4 py-2 rounded-lg text-sm font-semibold text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 transition"
          >
            Fermer
          </button>
          <button
            @click="downloadInvoicePDF"
            :disabled="downloadingPDF"
            class="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-black hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="!downloadingPDF">Télécharger PDF</span>
            <span v-else class="flex items-center">
              <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Génération...
            </span>
          </button>
        </div>
      </div>
    </div>

    <!-- Modal Créer une transaction -->
    <div
      v-if="showCreateTransactionModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="showCreateTransactionModal = false"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div class="p-6 border-b border-gray-200">
          <h2 class="text-xl font-bold text-gray-900">Créer une transaction</h2>
        </div>
        <div class="p-6 space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Type de transaction *</label>
            <select
              v-model="transactionForm.type"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
            >
              <option value="">Sélectionner</option>
              <option value="CASH_IN">Entrée de fonds</option>
              <option value="CASH_OUT">Sortie de fonds</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Montant (CFA) *</label>
            <input
              v-model.number="transactionForm.amount"
              type="number"
              min="0.01"
              step="0.01"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
              placeholder="0.00"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea
              v-model="transactionForm.description"
              rows="3"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
              placeholder="Description de la transaction (optionnel)"
            ></textarea>
          </div>
          <div v-if="transactionError" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {{ transactionError }}
          </div>
          <div class="flex gap-3 justify-end">
            <button
              @click="showCreateTransactionModal = false"
              class="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
            >
              Annuler
            </button>
            <button
              @click="createTransaction"
              :disabled="creatingTransaction || !transactionForm.type || !transactionForm.amount"
              class="px-4 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition disabled:opacity-50"
            >
              {{ creatingTransaction ? 'Création...' : 'Créer' }}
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
                {{ createdOrder.user?.firstName }} {{ createdOrder.user?.lastName }}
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
          </div>

          <!-- Boutons -->
          <div class="flex gap-3 justify-end mt-6 pt-4 border-t border-gray-200">
            <button
              @click="closeReceiptModal"
              class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
            >
              Fermer
            </button>
            <button
              @click="printReceipt"
              class="px-4 py-2 bg-[#DA9E19] text-white rounded-lg font-semibold hover:bg-[#c88e15] transition"
            >
              Imprimer
            </button>
          </div>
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
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'caisse',
  middleware: 'manager-caisse-auth'
})

const authStore = useAuthStore()
const { apiCall, apiBase } = useApi()

const loading = ref(false)
const loadingHistory = ref(false)
const todayCashRegister = ref<any>(null)
const history = ref<any[]>([])
const error = ref('')

const showOpenModal = ref(false)
const showCloseModal = ref(false)
const showCreateOrderModal = ref(false)
const showCreateTransactionModal = ref(false)
const showOrdersModal = ref(false)
const showReceiptModal = ref(false)
const createdOrder = ref<any>(null)
const orders = ref<any[]>([])
const loadingOrders = ref(false)
const orderSearchQuery = ref('')
const showOrderDetailModal = ref(false)
const selectedOrder = ref<any>(null)
const loadingOrderDetail = ref(false)
const showInvoiceModal = ref(false)
const selectedInvoice = ref<any>(null)
const downloadingPDF = ref(false)
const showAssignModal = ref(false)
const availableDeliveryPersons = ref<any[]>([])
const loadingDeliveryPersons = ref(false)
const selectedDeliveryPersonId = ref<number | ''>('')
const assigning = ref(false)
const assignError = ref('')
const assignSuccess = ref('')
const updatingStatus = ref(false)
const deletingOrder = ref(false)
const closeActualBalance = ref<number>(0)
const opening = ref(false)
const closing = ref(false)
const creatingOrder = ref(false)
const creatingTransaction = ref(false)
const transactionError = ref('')

// Variables pour la création de commande (identique à l'admin)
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

const transactionForm = ref({
  type: '',
  amount: 0,
  description: ''
})

const formatPrice = (price: number) => {
  if (!price && price !== 0) return '0 FCFA'
  const numPrice = typeof price === 'number' ? price : Number(price || 0)
  if (isNaN(numPrice)) return '0 FCFA'
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XOF',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(numPrice).replace('XOF', 'FCFA')
}

const formatDate = (date: Date | string) => {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

const formatDateTime = (date: Date | string) => {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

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

const getTransactionTypeLabel = (type: string) => {
  const labels: Record<string, string> = {
    'OPENING': 'Ouverture de caisse',
    'CASH_SALE': 'Vente en espèces',
    'CASH_RETURN': 'Retour/remboursement',
    'CASH_IN': 'Entrée de fonds',
    'CASH_OUT': 'Sortie de fonds',
    'CLOSING': 'Fermeture de caisse',
    'RECONCILIATION': 'Réconciliation'
  }
  return labels[type] || type
}

const loadTodayCashRegister = async () => {
  loading.value = true
  error.value = ''
  try {
    todayCashRegister.value = await apiCall('/cash-registers/today')
  } catch (err: any) {
    error.value = err.message || 'Erreur lors du chargement de la caisse'
    todayCashRegister.value = null
  } finally {
    loading.value = false
  }
}

const loadHistory = async () => {
  loadingHistory.value = true
  try {
    const result = await apiCall('/cash-registers/history')
    history.value = Array.isArray(result) ? result : []
  } catch (err: any) {
    console.error("Erreur lors du chargement de l'historique:", err)
    // En cas d'erreur, initialiser à un tableau vide
    history.value = []
  } finally {
    loadingHistory.value = false
  }
}

const openCashRegister = async () => {
  opening.value = true
  error.value = ''
  try {
    await apiCall('/cash-registers/open', {
      method: 'POST',
      body: JSON.stringify({})
    })
    showOpenModal.value = false
    await loadTodayCashRegister()
    await loadHistory()
  } catch (err: any) {
    error.value = err.message || "Erreur lors de l'ouverture de la caisse"
  } finally {
    opening.value = false
  }
}

const closeCashRegister = async () => {
  if (!todayCashRegister.value) return

  closing.value = true
  error.value = ''
  try {
    // Ne pas envoyer actualBalance, le backend calculera automatiquement le solde de fermeture
    await apiCall(`/cash-registers/${todayCashRegister.value.id}/close`, {
      method: 'POST',
      body: JSON.stringify({})
    })
    showCloseModal.value = false
    closeActualBalance.value = 0
    await loadTodayCashRegister()
    await loadHistory()
  } catch (err: any) {
    error.value = err.message || 'Erreur lors de la fermeture de la caisse'
  } finally {
    closing.value = false
  }
}

const loadProducts = async () => {
  loadingProducts.value = true
  try {
    // Utiliser l'endpoint public pour obtenir tous les produits
    const response = await fetch(`${apiBase}/api/products/public/catalogue`)
    if (response.ok) {
      const data = await response.json()
      products.value = data
    }
  } catch (err) {
    console.error('Erreur lors du chargement des produits:', err)
  } finally {
    loadingProducts.value = false
  }
}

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
        const defaultAddress = addresses.find((addr: any) => addr.isDefault) || addresses[0]
        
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

  // Les promotions viennent de product.promotions[i].promotion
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

const orderTotal = computed(() => {
  return orderSubtotal.value + deliveryFee.value
})

// Codes promo de commande
const orderPromoCodes = ref<any[]>([])
// Code promo sélectionné pour la commande manuelle
const promoCode = ref('')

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
  } catch (err) {
    console.error('Erreur de chargement des codes promo', err)
  }
}

const canCreateOrder = computed(() => {
  return selectedCustomer.value &&
    selectedProducts.value.length > 0 &&
    paymentMethod.value &&
    (!requiresDelivery.value || (shippingAddress.value.address && shippingAddress.value.city && shippingAddress.value.deliveryZoneId))
})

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

// Fonctions pour le modal des commandes
const loadOrders = async () => {
  loadingOrders.value = true
  try {
    const response = await fetch(`${apiBase}/api/orders`, {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })
    if (response.ok) {
      const data = await response.json()
      orders.value = data || []
      console.log('Commandes chargées:', orders.value.length)
    } else {
      const errorData = await response.json().catch(() => ({ message: 'Erreur inconnue' }))
      console.error('Erreur de chargement des commandes:', response.status, errorData)
      error.value = errorData.message || 'Erreur lors du chargement des commandes'
    }
  } catch (err) {
    console.error('Erreur de chargement des commandes', err)
    error.value = 'Erreur lors du chargement des commandes'
  } finally {
    loadingOrders.value = false
  }
}

const filteredOrders = computed(() => {
  if (!orderSearchQuery.value.trim()) {
    return orders.value
  }
  const query = orderSearchQuery.value.toLowerCase().trim()
  return orders.value.filter((order: any) => {
    const id = String(order.id).toLowerCase()
    const firstName = (order.user?.firstName || '').toLowerCase()
    const lastName = (order.user?.lastName || '').toLowerCase()
    const phone = (order.user?.phone || '').toLowerCase()
    const fullName = `${firstName} ${lastName}`.toLowerCase()
    
    return id.includes(query) || 
           firstName.includes(query) || 
           lastName.includes(query) || 
           phone.includes(query) || 
           fullName.includes(query) ||
           phone.includes(query)
  })
})

const viewOrder = async (order: any) => {
  loadingOrderDetail.value = true
  try {
    const response = await fetch(`${apiBase}/api/orders/${order.id}`, {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })
    if (response.ok) {
      const data = await response.json()
      selectedOrder.value = data
      console.log('Commande chargée:', data)
      console.log('Items:', data.items)
      showOrderDetailModal.value = true
    } else {
      const errorData = await response.json().catch(() => ({ message: 'Erreur inconnue' }))
      console.error('Erreur de chargement de la commande:', response.status, errorData)
      alert(errorData.message || `Erreur lors du chargement de la commande (${response.status})`)
    }
  } catch (err) {
    console.error('Erreur chargement commande', err)
    alert('Erreur lors du chargement de la commande. Vérifiez votre connexion.')
  } finally {
    loadingOrderDetail.value = false
  }
}

const closeOrderDetailModal = () => {
  showOrderDetailModal.value = false
  selectedOrder.value = null
  // Recharger les commandes pour mettre à jour les statuts
  loadOrders()
}

const canAssignDeliveryPerson = computed(() => {
  if (!selectedOrder.value) return false
  const isPaid = selectedOrder.value.invoice?.payment?.status === 'COMPLETED'
  const isNotFinished = selectedOrder.value.status !== 'DELIVERED' && selectedOrder.value.status !== 'CANCELLED'
  return isPaid && isNotFinished
})

const canStartShipping = computed(() => {
  if (!selectedOrder.value) return false
  const isPaid = selectedOrder.value.invoice?.payment?.status === 'COMPLETED'
  const canShip = selectedOrder.value.status !== 'SHIPPED' && 
                  selectedOrder.value.status !== 'DELIVERED' && 
                  selectedOrder.value.status !== 'CANCELLED'
  return isPaid && canShip
})

const loadAvailableDeliveryPersons = async () => {
  loadingDeliveryPersons.value = true
  try {
    const response = await fetch(`${apiBase}/api/delivery-persons/active`, {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })
    if (response.ok) {
      availableDeliveryPersons.value = await response.json()
    }
  } catch (err) {
    console.error('Erreur de chargement des livreurs', err)
  } finally {
    loadingDeliveryPersons.value = false
  }
}

const assignDeliveryPerson = async () => {
  if (!selectedDeliveryPersonId.value || !selectedOrder.value) return

  assigning.value = true
  assignError.value = ''
  assignSuccess.value = ''

  try {
    const response = await fetch(
      `${apiBase}/api/delivery-persons/${selectedDeliveryPersonId.value}/assign-order/${selectedOrder.value.id}`,
      {
        method: 'PUT',
        headers: {
          Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
        },
      }
    )

    if (response.ok) {
      assignSuccess.value = 'Livreur affecté avec succès'
      await viewOrder({ id: selectedOrder.value.id })
      setTimeout(() => {
        showAssignModal.value = false
        selectedDeliveryPersonId.value = ''
        assignSuccess.value = ''
      }, 1500)
    } else {
      const error = await response.json().catch(() => ({ message: 'Erreur lors de l\'affectation' }))
      assignError.value = error.message || 'Erreur lors de l\'affectation'
    }
  } catch (err) {
    console.error('Erreur affectation livreur', err)
    assignError.value = 'Erreur lors de l\'affectation'
  } finally {
    assigning.value = false
  }
}

const cancelOrder = async () => {
  if (!selectedOrder.value) return
  if (!confirm(`Êtes-vous sûr de vouloir annuler la commande #${selectedOrder.value.id} ?`)) {
    return
  }

  loadingOrderDetail.value = true
  try {
    const response = await fetch(`${apiBase}/api/orders/${selectedOrder.value.id}/cancel`, {
      method: 'POST',
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (response.ok) {
      alert('Commande annulée avec succès')
      await viewOrder({ id: selectedOrder.value.id })
    } else {
      const error = await response.json().catch(() => ({ message: 'Erreur' }))
      alert(error.message || 'Erreur lors de l\'annulation')
    }
  } catch (err) {
    console.error('Erreur annulation commande', err)
    alert('Erreur lors de l\'annulation')
  } finally {
    loadingOrderDetail.value = false
  }
}

const validatePayment = async () => {
  if (!selectedOrder.value) return
  if (!confirm(`Valider le paiement de la commande #${selectedOrder.value.id} ?`)) {
    return
  }

  loadingOrderDetail.value = true
  try {
    const response = await fetch(`${apiBase}/api/orders/${selectedOrder.value.id}/validate-payment`, {
      method: 'POST',
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (response.ok) {
      alert('Paiement validé avec succès')
      await viewOrder({ id: selectedOrder.value.id })
    } else {
      const error = await response.json().catch(() => ({ message: 'Erreur' }))
      alert(error.message || 'Erreur lors de la validation')
    }
  } catch (err) {
    console.error('Erreur validation paiement', err)
    alert('Erreur lors de la validation')
  } finally {
    loadingOrderDetail.value = false
  }
}

const startShipping = async () => {
  if (!selectedOrder.value) return
  if (!confirm(`Démarrer la livraison de la commande #${selectedOrder.value.id} ?`)) {
    return
  }

  updatingStatus.value = true
  try {
    const response = await fetch(`${apiBase}/api/orders/${selectedOrder.value.id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
      body: JSON.stringify({
        status: 'SHIPPED',
      }),
    })

    if (response.ok) {
      alert('Livraison démarrée avec succès')
      await viewOrder({ id: selectedOrder.value.id })
    } else {
      const error = await response.json().catch(() => ({ message: 'Erreur' }))
      alert(error.message || 'Erreur lors du démarrage de la livraison')
    }
  } catch (err) {
    console.error('Erreur démarrage livraison', err)
    alert('Erreur lors du démarrage de la livraison')
  } finally {
    updatingStatus.value = false
  }
}

const viewInvoice = async () => {
  if (!selectedOrder.value?.invoice) {
    alert('Aucune facture trouvée pour cette commande')
    return
  }

  loadingOrderDetail.value = true
  try {
    const response = await fetch(`${apiBase}/api/invoices/${selectedOrder.value.id}`, {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (response.ok) {
      const data = await response.json()
      selectedInvoice.value = data
      showInvoiceModal.value = true
    } else {
      const errorData = await response.json().catch(() => ({ message: 'Erreur inconnue' }))
      console.error('Erreur de chargement de la facture:', response.status, errorData)
      alert(errorData.message || `Erreur lors du chargement de la facture (${response.status})`)
    }
  } catch (err) {
    console.error('Erreur chargement facture', err)
    alert('Erreur lors du chargement de la facture. Vérifiez votre connexion.')
  } finally {
    loadingOrderDetail.value = false
  }
}


const closeInvoiceModal = () => {
  showInvoiceModal.value = false
  selectedInvoice.value = null
}

const downloadInvoicePDF = async () => {
  if (!selectedInvoice.value) return

  downloadingPDF.value = true
  try {
    const response = await fetch(`${apiBase}/api/invoices/${selectedInvoice.value.order.id}/pdf`, {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (response.ok) {
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `facture-${selectedInvoice.value.invoice.invoiceNumber}.pdf`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } else {
      alert('Erreur lors de la génération du PDF')
    }
  } catch (err) {
    console.error('Erreur téléchargement PDF', err)
    alert('Erreur lors de la génération du PDF')
  } finally {
    downloadingPDF.value = false
  }
}

const getStatusLabel = (status: string) => {
  const labels: Record<string, string> = {
    PENDING: 'En attente',
    CONFIRMED: 'Confirmée',
    PROCESSING: 'En cours',
    SHIPPED: 'Expédiée',
    DELIVERED: 'Livrée',
    CANCELLED: 'Annulée',
  }
  return labels[status] || status
}

const getStatusClass = (status: string) => {
  const classes: Record<string, string> = {
    PENDING: 'bg-yellow-100 text-yellow-700',
    CONFIRMED: 'bg-blue-100 text-blue-700',
    PROCESSING: 'bg-purple-100 text-purple-700',
    SHIPPED: 'bg-indigo-100 text-indigo-700',
    DELIVERED: 'bg-green-100 text-green-700',
    CANCELLED: 'bg-red-100 text-red-700',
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

const closeReceiptModal = () => {
  showReceiptModal.value = false
  createdOrder.value = null
}

const formatReceiptDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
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
            size: 80mm auto;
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
            padding: 3mm;
            margin: 0;
            font-size: 8px;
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
          .section {
            margin-bottom: 2mm;
            padding-bottom: 2mm;
            border-bottom: 0.5px solid #ccc;
          }
          .item {
            display: flex;
            justify-content: space-between;
            margin-bottom: 2mm;
            font-size: 7px;
          }
          .total {
            font-weight: bold;
            font-size: 9px;
            margin-top: 2mm;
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
          <p><strong>Client:</strong></p>
          <p>${createdOrder.value?.user?.firstName} ${createdOrder.value?.user?.lastName}</p>
          ${createdOrder.value?.user?.phone ? `<p>${createdOrder.value.user.phone}</p>` : ''}
        </div>
        <div class="section">
          <p><strong>Articles:</strong></p>
          ${createdOrder.value?.items?.map((item: any) => `
            <div class="item">
              <div>
                <div>${item.product?.name || 'Produit'}</div>
                <div>Qté: ${item.quantity} × ${formatPrice(Number(item.price))}</div>
              </div>
              <div>${formatPrice(Number(item.price) * item.quantity)}</div>
            </div>
          `).join('')}
        </div>
        <div>
          <div class="item">
            <span>Sous-total:</span>
            <span>${formatPrice(orderSubtotalFromReceipt.value)}</span>
          </div>
          ${createdOrder.value?.invoice?.discount && Number(createdOrder.value.invoice.discount) > 0 ? `
            <div class="item">
              <span>
                Remise${
                  createdOrder.value?.orderPromoCode?.code
                    ? ' (' + createdOrder.value.orderPromoCode.code + ')'
                    : ''
                }:
              </span>
              <span>-${formatPrice(Number(createdOrder.value.invoice.discount))}</span>
            </div>
          ` : ''}
          ${createdOrder.value?.invoice?.shipping > 0 ? `
            <div class="item">
              <span>Livraison:</span>
              <span>${formatPrice(Number(createdOrder.value.invoice.shipping))}</span>
            </div>
          ` : ''}
          <div class="item total">
            <span>Total:</span>
            <span>${formatPrice(Number(createdOrder.value?.invoice?.total || createdOrder.value?.total))}</span>
          </div>
        </div>
        <div class="section">
          <p><strong>Mode de paiement:</strong></p>
          <p>${getPaymentMethodLabel(createdOrder.value?.invoice?.payment?.method)}</p>
          <p>Statut: ${getPaymentStatusLabel(createdOrder.value?.invoice?.payment?.status)}</p>
        </div>
        ${createdOrder.value?.shippingAddress ? `
          <div class="section">
            <p><strong>Adresse de livraison:</strong></p>
            <p>
              ${createdOrder.value.shippingAddress.address}<br>
              ${createdOrder.value.shippingAddress.city}, ${createdOrder.value.shippingAddress.postalCode}<br>
              ${createdOrder.value.shippingAddress.country}
            </p>
          </div>
        ` : ''}
      </body>
    </html>
  `
  
  printWindow.document.write(receiptHTML)
  printWindow.document.close()
  printWindow.print()
}

const closeCreateOrderModal = () => {
  showCreateOrderModal.value = false
  customerPhone.value = ''
  selectedCustomer.value = null
  editingCustomer.value = false
  showCreateCustomerForm.value = false
  newCustomer.value = { firstName: '', lastName: '', phone: '', email: '' }
  editCustomer.value = { firstName: '', lastName: '', phone: '', email: '' }
  products.value = []
  productSearchQuery.value = ''
  selectedProducts.value = []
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
      await loadTodayCashRegister()
      await loadOrders()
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

const createTransaction = async () => {
  if (!transactionForm.value.type || !transactionForm.value.amount || transactionForm.value.amount <= 0) {
    transactionError.value = 'Veuillez remplir tous les champs obligatoires'
    return
  }

  if (!todayCashRegister.value) return

  creatingTransaction.value = true
  transactionError.value = ''

  try {
    // Pour les sorties de fonds, le montant doit être négatif
    const amount = transactionForm.value.type === 'CASH_OUT' 
      ? -Math.abs(transactionForm.value.amount)
      : Math.abs(transactionForm.value.amount)

    await apiCall(`/cash-registers/${todayCashRegister.value.id}/transactions`, {
      method: 'POST',
      body: JSON.stringify({
        type: transactionForm.value.type,
        amount: amount,
        description: transactionForm.value.description || undefined
      })
    })

    showCreateTransactionModal.value = false
    transactionForm.value = {
      type: '',
      amount: 0,
      description: ''
    }
    await loadTodayCashRegister()
  } catch (err: any) {
    transactionError.value = err.message || 'Erreur lors de la création de la transaction'
  } finally {
    creatingTransaction.value = false
  }
}

onMounted(async () => {
  await Promise.all([
    loadTodayCashRegister(),
    loadHistory(),
    loadProducts(),
    loadOrderPromoCodes()
  ])
})
</script>
