<template>
  <div class="p-8 space-y-8">
    <!-- Header -->
    <div>
      <div class="bg-black rounded-2xl shadow-xl p-6 mb-2">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-lg font-bold text-white mb-1">
              <span v-if="loading">Chargement...</span>
              <span v-else-if="user">{{ user.firstName }} {{ user.lastName }}</span>
              <span v-else>Utilisateur #{{ userId }}</span>
            </h1>
            <p class="text-white text-opacity-80 text-xs">
              <span v-if="user">{{ user.role === 'MANAGER' ? 'Gestionnaire' : 'Administrateur' }}</span>
              <span v-else>Détails de l'utilisateur</span>
            </p>
          </div>
          <div class="flex gap-3">
            <button
              v-if="user?.role === 'MANAGER' && !hasTodayCashRegister"
              @click="showCreateCashRegisterModal = true"
              class="px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition"
            >
              Créer une caisse
            </button>
            <button
              v-if="user?.role === 'MANAGER' && hasTodayCashRegister && !hasOpeningBalance"
              @click="showSetOpeningBalanceModal = true"
              class="px-4 py-2 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 rounded-lg transition"
            >
              Renseigner le solde initial
            </button>
            <button
              @click="showEditModal = true"
              class="px-4 py-2 text-sm font-semibold text-white bg-[#DA9E19] hover:bg-[#c88e15] rounded-lg transition"
            >
              Modifier
            </button>
            <button
              @click="showDeleteModal = true"
              class="px-4 py-2 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg transition"
            >
              Supprimer
            </button>
            <NuxtLink
              to="/admin/utilisateurs"
              class="px-4 py-2 text-sm font-semibold text-white bg-gray-700 hover:bg-gray-600 rounded-lg transition"
            >
              ← Retour
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>

    <div v-if="loading" class="text-center py-12 text-gray-500">
      Chargement...
    </div>

    <div v-else-if="!user" class="text-center py-12 text-gray-400">
      Utilisateur introuvable
    </div>

    <div v-else class="space-y-6">
      <!-- Informations générales -->
      <div class="bg-white rounded-2xl shadow-lg p-6">
        <h2 class="text-base font-bold text-gray-900 mb-4">Informations générales</h2>
        <div class="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p class="text-gray-500 mb-1">Prénom</p>
            <p class="text-gray-900 font-semibold">{{ user.firstName }}</p>
          </div>
          <div>
            <p class="text-gray-500 mb-1">Nom</p>
            <p class="text-gray-900 font-semibold">{{ user.lastName }}</p>
          </div>
          <div>
            <p class="text-gray-500 mb-1">Email</p>
            <p class="text-gray-900">{{ user.email }}</p>
          </div>
          <div>
            <p class="text-gray-500 mb-1">Téléphone</p>
            <p class="text-gray-900">{{ user.phone || '-' }}</p>
          </div>
          <div>
            <p class="text-gray-500 mb-1">Rôle</p>
            <span
              class="inline-block px-3 py-1 rounded text-xs font-semibold"
              :class="user.role === 'MANAGER' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'"
            >
              {{ user.role === 'MANAGER' ? 'Gestionnaire' : user.role === 'SUPER_ADMIN' ? 'Super Administrateur' : 'Administrateur' }}
            </span>
          </div>
          <div>
            <p class="text-gray-500 mb-1">Date de création</p>
            <p class="text-gray-900">{{ formatDate(user.createdAt) }}</p>
          </div>
        </div>
      </div>

      <!-- Transactions de la caisse du jour (uniquement pour les managers avec une caisse ouverte) -->
      <div v-if="user.role === 'MANAGER' && user.todayCashRegister && user.todayCashRegister.status === 'OPEN' && user.todayCashRegister.transactions && user.todayCashRegister.transactions.length > 0" class="bg-white rounded-2xl shadow-lg p-6">
        <h2 class="text-base font-bold text-gray-900 mb-4">Transactions de la caisse du jour</h2>
        <div class="overflow-x-auto">
          <table class="min-w-full text-left text-xs">
            <thead class="bg-gray-50 text-gray-500">
              <tr>
                <th class="px-4 py-3 font-medium">Type</th>
                <th class="px-4 py-3 font-medium">Montant</th>
                <th class="px-4 py-3 font-medium">Description</th>
                <th class="px-4 py-3 font-medium">Date/Heure</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="transaction in user.todayCashRegister.transactions"
                :key="transaction.id"
                class="border-t border-gray-100 hover:bg-gray-50"
              >
                <td class="px-4 py-3">
                  <span class="px-2 py-1 rounded text-[10px] font-semibold bg-blue-100 text-blue-800">
                    {{ getTransactionTypeLabel(transaction.type) }}
                  </span>
                </td>
                <td class="px-4 py-3 text-gray-900 font-semibold">
                  {{ formatPrice(Number(transaction.amount)) }} CFA
                </td>
                <td class="px-4 py-3 text-gray-700">
                  {{ transaction.description || '-' }}
                </td>
                <td class="px-4 py-3 text-gray-600">
                  {{ formatDateTime(transaction.createdAt) }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Historique des caisses (uniquement pour les managers) -->
      <div v-if="user.role === 'MANAGER'" class="bg-white rounded-2xl shadow-lg p-6">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-base font-bold text-gray-900">Historique des caisses</h2>
          <button
            @click="showReconciliationModal = true"
            class="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition text-sm"
          >
            Réconciliation
          </button>
        </div>
        <div v-if="!user.cashRegisters || user.cashRegisters.length === 0" class="text-center py-8 text-gray-400 text-sm">
          Aucune caisse pour le moment
        </div>
        <div v-else class="space-y-4">
          <div
            v-for="cashRegister in user.cashRegisters"
            :key="cashRegister.id"
            class="border border-gray-200 rounded-lg overflow-hidden"
          >
            <!-- Ligne principale de la caisse -->
            <div class="bg-gray-50 p-4">
              <div class="grid grid-cols-7 gap-4 items-center text-xs">
                <div>
                  <p class="text-gray-500 mb-1">Date</p>
                  <p class="text-gray-900 font-semibold">{{ formatDate(cashRegister.date) }}</p>
                </div>
                <div>
                  <p class="text-gray-500 mb-1">État</p>
                  <span
                    class="inline-block px-2 py-1 rounded text-[10px] font-semibold"
                    :class="cashRegister.status === 'OPEN' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'"
                  >
                    {{ cashRegister.status === 'OPEN' ? 'OUVERTE' : 'FERMÉE' }}
                  </span>
                </div>
                <div>
                  <p class="text-gray-500 mb-1">Heure d'ouverture</p>
                  <p class="text-gray-900">{{ formatDateTime(cashRegister.openTime) }}</p>
                </div>
                <div>
                  <p class="text-gray-500 mb-1">Heure de fermeture</p>
                  <p class="text-gray-900">{{ formatDateTime(cashRegister.closeTime) }}</p>
                </div>
                <div>
                  <p class="text-gray-500 mb-1">Solde d'ouverture</p>
                  <p class="text-gray-900 font-semibold">{{ formatPrice(Number(cashRegister.openingBalance || 0)) }} CFA</p>
                </div>
                <div>
                  <p class="text-gray-500 mb-1">Solde réel</p>
                  <p class="text-gray-900 font-semibold">
                    {{ cashRegister.actualBalance ? formatPrice(Number(cashRegister.actualBalance)) + ' CFA' : '-' }}
                  </p>
                </div>
                <div>
                  <p class="text-gray-500 mb-1">Écart</p>
                  <p
                    v-if="cashRegister.difference !== null && cashRegister.difference !== undefined"
                    :class="Number(cashRegister.difference) >= 0 ? 'text-green-600' : 'text-red-600'"
                    class="font-semibold"
                  >
                    {{ formatPrice(Number(cashRegister.difference)) }} CFA
                  </p>
                  <p v-else class="text-gray-500">-</p>
                </div>
              </div>
            </div>

            <!-- Section transactions (si disponible) -->
            <div v-if="cashRegister.transactions && cashRegister.transactions.length > 0" class="bg-white p-4 border-t border-gray-200">
              <h3 class="text-sm font-semibold text-gray-900 mb-3">Transactions ({{ cashRegister.transactions.length }})</h3>
              <div class="overflow-x-auto">
                <table class="min-w-full text-left text-xs">
                  <thead class="bg-gray-50 text-gray-500">
                    <tr>
                      <th class="px-3 py-2 font-medium">Type</th>
                      <th class="px-3 py-2 font-medium">Montant</th>
                      <th class="px-3 py-2 font-medium">Description</th>
                      <th class="px-3 py-2 font-medium">Date/Heure</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr
                      v-for="transaction in cashRegister.transactions"
                      :key="transaction.id"
                      class="border-t border-gray-100 hover:bg-gray-50"
                    >
                      <td class="px-3 py-2">
                        <span class="px-2 py-1 rounded text-[10px] font-semibold bg-blue-100 text-blue-800">
                          {{ getTransactionTypeLabel(transaction.type) }}
                        </span>
                      </td>
                      <td class="px-3 py-2 text-gray-900 font-semibold">
                        {{ formatPrice(Number(transaction.amount)) }} CFA
                      </td>
                      <td class="px-3 py-2 text-gray-700">
                        {{ transaction.description || '-' }}
                      </td>
                      <td class="px-3 py-2 text-gray-600">
                        {{ formatDateTime(transaction.createdAt) }}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div v-else class="bg-white p-4 border-t border-gray-200 text-center text-xs text-gray-500">
              Aucune transaction
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Modifier -->
    <div
      v-if="showEditModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="showEditModal = false"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div class="p-6 border-b border-gray-200">
          <h2 class="text-xl font-bold text-gray-900">Modifier l'utilisateur</h2>
        </div>
        <div class="p-6 space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Prénom *
            </label>
            <input
              v-model="editForm.firstName"
              type="text"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Nom *
            </label>
            <input
              v-model="editForm.lastName"
              type="text"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Email *
            </label>
            <input
              v-model="editForm.email"
              type="email"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Téléphone
            </label>
            <input
              v-model="editForm.phone"
              type="tel"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
            />
          </div>
          <div v-if="editError" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {{ editError }}
          </div>
          <div class="flex gap-3 justify-end">
            <button
              @click="showEditModal = false"
              class="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
            >
              Annuler
            </button>
            <button
              @click="updateUser"
              :disabled="updating || !editForm.firstName || !editForm.lastName || !editForm.email"
              class="px-4 py-2 bg-[#DA9E19] text-white rounded-lg font-semibold hover:bg-[#c88e15] transition disabled:opacity-50"
            >
              {{ updating ? 'Enregistrement...' : 'Enregistrer' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Supprimer -->
    <div
      v-if="showDeleteModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="showDeleteModal = false"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div class="p-6 border-b border-gray-200">
          <h2 class="text-xl font-bold text-gray-900">Supprimer l'utilisateur</h2>
        </div>
        <div class="p-6">
          <p class="text-gray-700 mb-6">
            Êtes-vous sûr de vouloir supprimer l'utilisateur <strong>{{ user?.firstName }} {{ user?.lastName }}</strong> ?
            Cette action est irréversible.
          </p>
          <div v-if="deleteError" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-4">
            {{ deleteError }}
          </div>
          <div class="flex gap-3 justify-end">
            <button
              @click="showDeleteModal = false"
              class="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
            >
              Annuler
            </button>
            <button
              @click="deleteUser"
              :disabled="deleting"
              class="px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition disabled:opacity-50"
            >
              {{ deleting ? 'Suppression...' : 'Supprimer' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Créer une caisse -->
    <div
      v-if="showCreateCashRegisterModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="showCreateCashRegisterModal = false"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div class="p-6 border-b border-gray-200">
          <h2 class="text-xl font-bold text-gray-900">Créer une caisse</h2>
        </div>
        <div class="p-6 space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Solde d'ouverture (CFA)
            </label>
            <input
              v-model.number="cashRegisterOpeningBalance"
              type="number"
              min="0"
              step="0.01"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
              placeholder="0.00 (utilisera le dernier solde si 0)"
            />
            <p class="text-xs text-gray-500 mt-1">
              Laissez 0 pour utiliser automatiquement le dernier solde de caisse fermée
            </p>
          </div>
          <div v-if="cashRegisterError" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {{ cashRegisterError }}
          </div>
          <div class="flex gap-3 justify-end">
            <button
              @click="showCreateCashRegisterModal = false"
              class="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
            >
              Annuler
            </button>
            <button
              @click="createCashRegister"
              :disabled="creatingCashRegister || cashRegisterOpeningBalance < 0"
              class="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
            >
              {{ creatingCashRegister ? 'Création...' : 'Créer' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Renseigner le solde initial -->
    <div
      v-if="showSetOpeningBalanceModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="showSetOpeningBalanceModal = false"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div class="p-6 border-b border-gray-200">
          <h2 class="text-xl font-bold text-gray-900">Renseigner le solde initial</h2>
        </div>
        <div class="p-6 space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Solde d'ouverture (CFA) *
            </label>
            <input
              v-model.number="cashRegisterOpeningBalance"
              type="number"
              min="0"
              step="0.01"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
              placeholder="0.00"
            />
          </div>
          <div v-if="setBalanceError" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {{ setBalanceError }}
          </div>
          <div class="flex gap-3 justify-end">
            <button
              @click="showSetOpeningBalanceModal = false"
              class="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
            >
              Annuler
            </button>
            <button
              @click="setOpeningBalance"
              :disabled="settingOpeningBalance || !cashRegisterOpeningBalance || cashRegisterOpeningBalance <= 0"
              class="px-4 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition disabled:opacity-50"
            >
              {{ settingOpeningBalance ? 'Enregistrement...' : 'Enregistrer' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Sélection Période Réconciliation -->
    <div
      v-if="showReconciliationModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="showReconciliationModal = false"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div class="p-6 border-b border-gray-200">
          <h2 class="text-xl font-bold text-gray-900">Réconciliation de caisse</h2>
        </div>
        <div class="p-6 space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Date de début (optionnel)
            </label>
            <input
              v-model="reconciliationStartDate"
              type="date"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Date de fin (optionnel)
            </label>
            <input
              v-model="reconciliationEndDate"
              type="date"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
            />
          </div>
          <p class="text-xs text-gray-500">
            Laissez vide pour toutes les périodes
          </p>
          <div class="flex gap-3 justify-end">
            <button
              @click="showReconciliationModal = false"
              class="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
            >
              Annuler
            </button>
            <button
              @click="loadReconciliation"
              :disabled="loadingReconciliation"
              class="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
            >
              {{ loadingReconciliation ? 'Chargement...' : 'Afficher' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Affichage Réconciliation -->
    <div
      v-if="showReconciliationDisplayModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto"
      @click.self="showReconciliationDisplayModal = false"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-4xl w-full my-8">
        <div class="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 class="text-xl font-bold text-gray-900">Réconciliation de caisse</h2>
          <button
            @click="showReconciliationDisplayModal = false"
            class="text-gray-400 hover:text-gray-600 transition"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div class="p-6 max-h-[70vh] overflow-y-auto">
          <div v-if="reconciliationData" class="space-y-6">
            <!-- Informations utilisateur -->
            <div>
              <h3 class="text-lg font-bold text-gray-900 mb-2">
                {{ reconciliationData.user.firstName }} {{ reconciliationData.user.lastName }}
              </h3>
              <p class="text-gray-600 text-sm">{{ reconciliationData.user.email }}</p>
              <p v-if="reconciliationData.period.startDate || reconciliationData.period.endDate" class="text-gray-600 text-sm mt-1">
                Période: {{ reconciliationData.period.startDate ? formatDate(reconciliationData.period.startDate) : 'Début' }} - 
                {{ reconciliationData.period.endDate ? formatDate(reconciliationData.period.endDate) : 'Fin' }}
              </p>
            </div>

            <!-- Totaux -->
            <div class="bg-gray-50 rounded-lg p-4">
              <h4 class="font-bold text-gray-900 mb-3">Totaux</h4>
              <div class="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span class="text-gray-600">Total entrées de fonds:</span>
                  <span class="font-semibold ml-2">{{ formatPrice(Number(reconciliationData.totals.cashIn)) }} CFA</span>
                </div>
                <div>
                  <span class="text-gray-600">Total sorties de fonds:</span>
                  <span class="font-semibold ml-2">{{ formatPrice(Number(reconciliationData.totals.cashOut)) }} CFA</span>
                </div>
                <div>
                  <span class="text-gray-600">Total ventes en espèces:</span>
                  <span class="font-semibold ml-2">{{ formatPrice(Number(reconciliationData.totals.cashSales)) }} CFA</span>
                </div>
              </div>
            </div>

            <!-- Détails par caisse -->
            <div class="space-y-4">
              <h4 class="font-bold text-gray-900">Détails par caisse</h4>
              <div
                v-for="cr in reconciliationData.cashRegisters"
                :key="cr.id"
                class="border border-gray-200 rounded-lg p-4"
              >
                <div class="flex items-center justify-between mb-3">
                  <h5 class="font-semibold text-gray-900">Caisse du {{ formatDate(cr.date) }}</h5>
                  <span class="px-2 py-1 rounded text-xs font-semibold bg-gray-100 text-gray-800">
                    {{ cr.status }}
                  </span>
                </div>
                <div class="grid grid-cols-2 gap-2 text-sm mb-3">
                  <div>
                    <span class="text-gray-600">Solde attendu:</span>
                    <span class="font-semibold">
                      {{ formatPrice(Number(cr.expectedBalance || 0)) }} CFA
                    </span>
                  </div>
                  <div>
                    <span class="text-gray-600">Différence:</span> 
                    <span
                      class="font-semibold"
                      :class="Number(cr.difference || 0) >= 0 ? 'text-green-600' : 'text-red-600'"
                    >
                      {{ formatPrice(Number(cr.difference || 0)) }} CFA
                    </span>
                  </div>
                </div>
                <!-- Transactions -->
                <div v-if="cr.transactions && cr.transactions.length > 0" class="mt-3 pt-3 border-t border-gray-200">
                  <p class="text-xs font-semibold text-gray-700 mb-2">Transactions:</p>
                  <div class="space-y-1 text-xs">
                    <div
                      v-for="tx in cr.transactions"
                      :key="tx.id"
                      class="flex justify-between text-gray-600"
                    >
                      <span>{{ formatDateTime(tx.createdAt) }} - {{ getTransactionTypeLabel(tx.type) }}</span>
                      <span class="font-semibold">{{ Number(tx.amount) >= 0 ? '+' : '' }}{{ formatPrice(Number(tx.amount)) }} CFA</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4 flex items-center justify-end gap-3">
          <button
            @click="showReconciliationDisplayModal = false"
            class="px-4 py-2 rounded-lg text-sm font-semibold text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 transition"
          >
            Fermer
          </button>
          <button
            @click="downloadReconciliationPDF"
            :disabled="downloadingPDF"
            class="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-black hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="!downloadingPDF">Télécharger PDF</span>
            <span v-else>Téléchargement...</span>
          </button>
          <button
            @click="printReconciliation"
            class="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition"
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

const route = useRoute()

const userId = computed(() => {
  const id = route.params.id
  if (typeof id === 'string') {
    return parseInt(id) || 0
  } else if (Array.isArray(id) && id.length > 0 && id[0]) {
    return parseInt(id[0]) || 0
  }
  return 0
})

type User = {
  id: number
  email: string
  firstName: string
  lastName: string
  phone?: string
  role: string
  createdAt: string
  updatedAt?: string
  cashRegisters?: Array<{
    id: number
    date: string
    status: string
    openingBalance: number | string
    expectedBalance: number | string
    actualBalance?: number | string
    closingBalance?: number | string
    difference?: number | string
    openTime?: string
    closeTime?: string
    transactions?: Array<{
      id: number
      type: string
      amount: number | string
      description?: string
      createdAt: string
    }>
  }>
  todayCashRegister?: {
    id: number
    date: string
    status: string
    openingBalance: number | string
    expectedBalance?: number | string
    actualBalance?: number | string
    closingBalance?: number | string
    difference?: number | string
    openTime?: string
    closeTime?: string
    transactions?: Array<{
      id: number
      type: string
      amount: number | string
      description?: string
      createdAt: string
    }>
  } | null
}

const { apiBase } = useApi()
const authStore = useAuthStore()
const router = useRouter()

const loading = ref(false)
const user = ref<User | null>(null)

const showEditModal = ref(false)
const updating = ref(false)
const editError = ref('')
const editForm = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: ''
})

const showDeleteModal = ref(false)
const deleting = ref(false)
const deleteError = ref('')

const showCreateCashRegisterModal = ref(false)
const showSetOpeningBalanceModal = ref(false)
const showReconciliationModal = ref(false)
const showReconciliationDisplayModal = ref(false)
const creatingCashRegister = ref(false)
const settingOpeningBalance = ref(false)
const loadingReconciliation = ref(false)
const downloadingPDF = ref(false)
const cashRegisterOpeningBalance = ref<number>(0)
const cashRegisterError = ref('')
const setBalanceError = ref('')
const reconciliationStartDate = ref('')
const reconciliationEndDate = ref('')
const reconciliationData = ref<any>(null)

// Computed pour vérifier si une caisse existe aujourd'hui
const hasTodayCashRegister = computed(() => {
  if (!user.value || !user.value.todayCashRegister) return false
  const todayCashRegister = user.value.todayCashRegister
  // Vérifier que todayCashRegister est un objet valide avec un id
  return todayCashRegister && typeof todayCashRegister === 'object' && todayCashRegister.id !== undefined && todayCashRegister.id !== null
})

// Computed pour vérifier si le solde d'ouverture est renseigné
const hasOpeningBalance = computed(() => {
  if (!user.value?.todayCashRegister) return false
  const balance = Number(user.value.todayCashRegister.openingBalance || 0)
  return balance > 0
})

const formatDate = (dateString: string | undefined) => {
  if (!dateString) return '-'
  const date = new Date(dateString)
  return date.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('fr-FR').format(price)
}

const loadUser = async () => {
  loading.value = true
  try {
    if (!userId.value) {
      loading.value = false
      return
    }
    const response = await fetch(`${apiBase}/api/users/${userId.value}`, {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })
    if (response.ok) {
      const data = await response.json()
      user.value = data
      if (user.value) {
        editForm.value = {
          firstName: user.value.firstName,
          lastName: user.value.lastName,
          email: user.value.email,
          phone: user.value.phone || ''
        }
      }
    } else {
      console.error('Erreur de chargement de l\'utilisateur')
    }
  } catch (err) {
    console.error('Erreur de chargement de l\'utilisateur', err)
  } finally {
    loading.value = false
  }
}

const updateUser = async () => {
  updating.value = true
  editError.value = ''

  try {
    const response = await fetch(`${apiBase}/api/users/${userId.value}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
      body: JSON.stringify(editForm.value),
    })

    if (response.ok) {
      user.value = await response.json()
      showEditModal.value = false
    } else {
      const error = await response.json().catch(() => ({ message: 'Erreur' }))
      editError.value = error.message || "Erreur lors de la mise à jour de l'utilisateur"
    }
  } catch (err) {
    console.error('Erreur mise à jour utilisateur', err)
    editError.value = "Erreur lors de la mise à jour de l'utilisateur"
  } finally {
    updating.value = false
  }
}

const deleteUser = async () => {
  deleting.value = true
  deleteError.value = ''

  try {
    const response = await fetch(`${apiBase}/api/users/${userId.value}`, {
      method: 'DELETE',
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (response.ok) {
      router.push('/admin/utilisateurs')
    } else {
      const error = await response.json().catch(() => ({ message: 'Erreur' }))
      deleteError.value = error.message || "Erreur lors de la suppression de l'utilisateur"
    }
  } catch (err) {
    console.error('Erreur suppression utilisateur', err)
    deleteError.value = "Erreur lors de la suppression de l'utilisateur"
  } finally {
    deleting.value = false
  }
}

const createCashRegister = async () => {
  if (cashRegisterOpeningBalance.value < 0) {
    cashRegisterError.value = 'Le solde d\'ouverture doit être positif ou zéro (0 utilisera le dernier solde)'
    return
  }

  creatingCashRegister.value = true
  cashRegisterError.value = ''
  try {
    const response = await fetch(`${apiBase}/api/users/${userId.value}/cash-register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
      body: JSON.stringify({
        openingBalance: cashRegisterOpeningBalance.value || 0
      }),
    })

    if (response.ok) {
      await loadUser()
      showCreateCashRegisterModal.value = false
      cashRegisterOpeningBalance.value = 0
    } else {
      const error = await response.json().catch(() => ({ message: 'Erreur' }))
      cashRegisterError.value = error.message || 'Erreur lors de la création de la caisse'
    }
  } catch (err) {
    console.error('Erreur création caisse', err)
    cashRegisterError.value = 'Erreur lors de la création de la caisse'
  } finally {
    creatingCashRegister.value = false
  }
}

const setOpeningBalance = async () => {
  if (!cashRegisterOpeningBalance.value || cashRegisterOpeningBalance.value <= 0) {
    setBalanceError.value = 'Veuillez entrer un solde d\'ouverture valide'
    return
  }

  if (!user.value?.todayCashRegister) {
    setBalanceError.value = 'Aucune caisse trouvée'
    return
  }

  settingOpeningBalance.value = true
  setBalanceError.value = ''
  try {
    const response = await fetch(`${apiBase}/api/users/${userId.value}/cash-register/${user.value.todayCashRegister.id}/opening-balance`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
      body: JSON.stringify({
        openingBalance: cashRegisterOpeningBalance.value
      }),
    })

    if (response.ok) {
      await loadUser()
      showSetOpeningBalanceModal.value = false
      cashRegisterOpeningBalance.value = 0
    } else {
      const error = await response.json().catch(() => ({ message: 'Erreur' }))
      setBalanceError.value = error.message || 'Erreur lors de la mise à jour du solde'
    }
  } catch (err) {
    console.error('Erreur mise à jour solde', err)
    setBalanceError.value = 'Erreur lors de la mise à jour du solde'
  } finally {
    settingOpeningBalance.value = false
  }
}

// Recharger l'utilisateur quand l'ID change
watch(() => route.params.id, () => {
  if (userId.value) {
    loadUser()
  }
}, { immediate: true })

const getTransactionTypeLabel = (type: string) => {
  const labels: Record<string, string> = {
    OPENING: 'Ouverture',
    CLOSING: 'Fermeture',
    CASH_SALE: 'Vente espèces',
    CASH_RETURN: 'Retour',
    CASH_IN: 'Entrée de fonds',
    CASH_OUT: 'Sortie de fonds',
    RECONCILIATION: 'Réconciliation',
  }
  return labels[type] || type
}

const formatDateTime = (dateString: string | undefined) => {
  if (!dateString) return '-'
  const date = new Date(dateString)
  return date.toLocaleString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const loadReconciliation = async () => {
  if (!userId.value) return

  loadingReconciliation.value = true
  try {
    let url = `${apiBase}/api/cash-registers/reconciliation/${userId.value}`
    const params = new URLSearchParams()
    if (reconciliationStartDate.value) {
      params.append('startDate', reconciliationStartDate.value)
    }
    if (reconciliationEndDate.value) {
      params.append('endDate', reconciliationEndDate.value)
    }
    if (params.toString()) {
      url += '?' + params.toString()
    }

    const response = await fetch(url, {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (response.ok) {
      reconciliationData.value = await response.json()
      showReconciliationModal.value = false
      showReconciliationDisplayModal.value = true
    } else {
      const error = await response.json().catch(() => ({ message: 'Erreur' }))
      alert(error.message || 'Erreur lors du chargement de la réconciliation')
    }
  } catch (err) {
    console.error('Erreur chargement réconciliation', err)
    alert('Erreur lors du chargement de la réconciliation')
  } finally {
    loadingReconciliation.value = false
  }
}

const downloadReconciliationPDF = async () => {
  if (!userId.value) return

  downloadingPDF.value = true
  try {
    let url = `${apiBase}/api/cash-registers/reconciliation/${userId.value}/pdf`
    const params = new URLSearchParams()
    if (reconciliationStartDate.value) {
      params.append('startDate', reconciliationStartDate.value)
    }
    if (reconciliationEndDate.value) {
      params.append('endDate', reconciliationEndDate.value)
    }
    if (params.toString()) {
      url += '?' + params.toString()
    }

    const response = await fetch(url, {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (response.ok) {
      const blob = await response.blob()
      const urlObj = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = urlObj
      a.download = `reconciliation-${userId.value}-${reconciliationStartDate.value || 'all'}-${reconciliationEndDate.value || 'all'}.pdf`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(urlObj)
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

const printReconciliation = () => {
  window.print()
}

onMounted(() => {
  if (userId.value) {
    loadUser()
  }
})
</script>
