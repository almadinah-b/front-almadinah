<template>
  <div class="p-8 space-y-8">
    <!-- Header -->
    <div>
      <div class="bg-black rounded-2xl shadow-xl p-6 mb-2">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-lg font-bold text-white mb-1">Commande #{{ orderId }}</h1>
            <p class="text-white text-opacity-80 text-xs">
              Détails de la commande
            </p>
          </div>
          <NuxtLink
            to="/admin/commandes"
            class="px-4 py-2 text-sm font-semibold text-white bg-gray-700 hover:bg-gray-600 rounded-lg transition"
          >
            ← Retour
          </NuxtLink>
        </div>
      </div>
    </div>

    <div v-if="loading" class="text-center py-12 text-gray-500">
      Chargement...
    </div>

    <div v-else-if="!order" class="text-center py-12 text-gray-400">
      Commande introuvable
    </div>

    <div v-else class="space-y-6">
      <!-- Informations générales -->
      <div class="bg-white rounded-2xl shadow-lg p-6">
        <h2 class="text-base font-bold text-gray-900 mb-4">Informations générales</h2>
        <div class="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p class="text-gray-500 mb-1">Statut</p>
            <span
              class="inline-block px-3 py-1 rounded text-xs font-semibold"
              :class="getStatusClass(order.status)"
            >
              {{ getStatusLabel(order.status) }}
            </span>
          </div>
          <div>
            <p class="text-gray-500 mb-1">Date</p>
            <p class="text-gray-900">{{ formatDate(order.createdAt) }}</p>
          </div>
          <div>
            <p class="text-gray-500 mb-1">Total</p>
            <p class="text-gray-900 font-semibold">
              {{ typeof order.total === 'number' ? order.total.toFixed(2) : Number(order.total).toFixed(2) }} CFA
            </p>
          </div>
          <div>
            <p class="text-gray-500 mb-1">Paiement</p>
            <span
              class="inline-block px-3 py-1 rounded text-xs font-semibold"
              :class="getPaymentStatusClass(order.invoice?.payment?.status)"
            >
              {{ getPaymentStatusLabel(order.invoice?.payment?.status) }}
            </span>
          </div>
          <div v-if="order.shippingAddress?.deliveryZone?.price">
            <p class="text-gray-500 mb-1">Prix de livraison</p>
            <p class="text-gray-900 font-semibold">
              {{ typeof order.shippingAddress.deliveryZone.price === 'number' ? order.shippingAddress.deliveryZone.price.toFixed(2) : Number(order.shippingAddress.deliveryZone.price).toFixed(2) }} CFA
            </p>
          </div>
        </div>
      </div>

      <!-- Client -->
      <div class="bg-white rounded-2xl shadow-lg p-6">
        <h2 class="text-base font-bold text-gray-900 mb-4">Client</h2>
        <div class="text-sm space-y-2">
          <p class="text-gray-900">
            <span class="font-semibold">{{ getCustomerName(order.user) }}</span>
          </p>
          <p class="text-gray-600" v-if="order.user?.email">{{ order.user.email }}</p>
        </div>
      </div>

      <!-- Adresse et Livraison -->
      <div v-if="order.shippingAddress || order.deliveryPerson" class="bg-white rounded-2xl shadow-lg p-6">
        <h2 class="text-base font-bold text-gray-900 mb-4">Adresse de livraison</h2>
        <div v-if="order.shippingAddress" class="text-sm space-y-1 text-gray-700 mb-4">
          <p>{{ order.shippingAddress.firstName }} {{ order.shippingAddress.lastName }}</p>
          <p>{{ order.shippingAddress.address }}</p>
          <p>{{ order.shippingAddress.city }}, {{ order.shippingAddress.postalCode }}</p>
          <p>{{ order.shippingAddress.country }}</p>
          <p v-if="order.shippingAddress.phone" class="mt-2">Téléphone: {{ order.shippingAddress.phone }}</p>
          <p v-if="order.shippingAddress.deliveryZone" class="mt-2">
            Zone de livraison: <span class="font-semibold">{{ order.shippingAddress.deliveryZone.name }}</span>
            ({{ typeof order.shippingAddress.deliveryZone.price === 'number' ? order.shippingAddress.deliveryZone.price.toFixed(2) : Number(order.shippingAddress.deliveryZone.price).toFixed(2) }} CFA)
          </p>
        </div>
        
        <!-- Informations de livraison (Livreur) -->
        <div v-if="order.deliveryPerson" class="border-t border-gray-200 pt-4 mt-4">
          <h3 class="text-sm font-semibold text-gray-900 mb-2">Livraison</h3>
          <div class="text-sm space-y-1 text-gray-700">
            <p class="font-semibold">{{ order.deliveryPerson.firstName }} {{ order.deliveryPerson.lastName }}</p>
            <p>Téléphone: {{ order.deliveryPerson.phone }}</p>
            <p v-if="order.deliveryPerson.email">Email: {{ order.deliveryPerson.email }}</p>
            <p v-if="order.deliveryPerson.vehicleType" class="mt-2">
              Véhicule: {{ order.deliveryPerson.vehicleType }}
              <span v-if="order.deliveryPerson.licensePlate"> ({{ order.deliveryPerson.licensePlate }})</span>
            </p>
          </div>
        </div>
        <div v-else class="border-t border-gray-200 pt-4 mt-4">
          <h3 class="text-sm font-semibold text-gray-900 mb-2">Livraison</h3>
          <p class="text-sm text-gray-500 italic">Aucun livreur affecté</p>
        </div>
      </div>

      <!-- Actions livreur (si adresse existe, afficher le bouton dans une section séparée) -->
      <div v-if="order.shippingAddress && canAssignDeliveryPerson" class="bg-white rounded-2xl shadow-lg p-6">
        <div class="flex items-center justify-between">
          <h2 class="text-base font-bold text-gray-900">Gestion livreur</h2>
          <button
            @click="showAssignModal = true"
            class="px-4 py-2 text-xs font-semibold text-white bg-black hover:bg-gray-800 rounded-lg transition"
          >
            {{ order.deliveryPerson ? 'Changer le livreur' : 'Affecter un livreur' }}
          </button>
        </div>
      </div>
      <!-- Livreur (Section séparée si pas d'adresse) -->
      <div v-else-if="!order.shippingAddress" class="bg-white rounded-2xl shadow-lg p-6">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-base font-bold text-gray-900">Livreur</h2>
          <button
            v-if="canAssignDeliveryPerson"
            @click="showAssignModal = true"
            class="px-4 py-2 text-xs font-semibold text-white bg-black hover:bg-gray-800 rounded-lg transition"
          >
            {{ order.deliveryPerson ? 'Changer le livreur' : 'Affecter un livreur' }}
          </button>
        </div>
        <div v-if="order.deliveryPerson" class="text-sm space-y-1 text-gray-700">
          <p class="font-semibold">{{ order.deliveryPerson.firstName }} {{ order.deliveryPerson.lastName }}</p>
          <p>{{ order.deliveryPerson.phone }}</p>
          <p v-if="order.deliveryPerson.email">{{ order.deliveryPerson.email }}</p>
          <p v-if="order.deliveryPerson.vehicleType" class="mt-2">
            Véhicule: {{ order.deliveryPerson.vehicleType }}
            <span v-if="order.deliveryPerson.licensePlate"> ({{ order.deliveryPerson.licensePlate }})</span>
          </p>
        </div>
        <p v-else class="text-sm text-gray-500 italic">Aucun livreur affecté</p>
      </div>

      <!-- Produits -->
      <div class="bg-white rounded-2xl shadow-lg p-6">
        <h2 class="text-base font-bold text-gray-900 mb-4">Produits</h2>
        <div class="overflow-x-auto">
          <table class="min-w-full text-sm">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-4 py-3 text-left text-gray-700 font-medium">Produit</th>
                <th class="px-4 py-3 text-center text-gray-700 font-medium">Quantité</th>
                <th class="px-4 py-3 text-right text-gray-700 font-medium">Prix unitaire</th>
                <th class="px-4 py-3 text-right text-gray-700 font-medium">Total</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in order.items" :key="item.id" class="border-t border-gray-200">
                <td class="px-4 py-3 text-gray-900">{{ item.product?.name || 'Produit' }}</td>
                <td class="px-4 py-3 text-center text-gray-700">{{ item.quantity }}</td>
                <td class="px-4 py-3 text-right text-gray-700">
                  {{ typeof item.price === 'number' ? item.price.toFixed(2) : Number(item.price).toFixed(2) }} CFA
                </td>
                <td class="px-4 py-3 text-right text-gray-900 font-semibold">
                  {{ (typeof item.price === 'number' ? item.price : Number(item.price)) * item.quantity }} CFA
                </td>
              </tr>
            </tbody>
            <tfoot class="bg-gray-50">
              <tr class="border-t-2 border-gray-300">
                <td colspan="3" class="px-4 py-3 text-right text-gray-700 font-semibold">
                  Sous-total produits:
                </td>
                <td class="px-4 py-3 text-right text-gray-900 font-semibold">
                  {{ (order.items?.reduce((sum: number, item: any) => sum + ((typeof item.price === 'number' ? item.price : Number(item.price)) * item.quantity), 0) || 0).toFixed(2) }} CFA
                </td>
              </tr>
              <tr v-if="order.shippingAddress?.deliveryZone?.price">
                <td colspan="3" class="px-4 py-3 text-right text-gray-700 font-semibold">
                  Livraison:
                </td>
                <td class="px-4 py-3 text-right text-gray-900 font-semibold">
                  {{ typeof order.shippingAddress.deliveryZone.price === 'number' ? order.shippingAddress.deliveryZone.price.toFixed(2) : Number(order.shippingAddress.deliveryZone.price).toFixed(2) }} CFA
                </td>
              </tr>
              <tr v-else>
                <td colspan="3" class="px-4 py-3 text-right text-gray-700 font-semibold">
                  Livraison:
                </td>
                <td class="px-4 py-3 text-right text-gray-900 font-semibold">
                  0 CFA
                </td>
              </tr>
              <tr v-if="order.invoice?.discount && Number(order.invoice.discount) > 0">
                <td colspan="3" class="px-4 py-3 text-right text-gray-700 font-semibold">
                  Remise
                  <span v-if="order.orderPromoCode?.code">
                    ({{ order.orderPromoCode.code }})
                  </span>
                  :
                </td>
                <td class="px-4 py-3 text-right text-gray-900 font-semibold">
                  -{{ Number(order.invoice.discount).toFixed(2) }} CFA
                </td>
              </tr>
              <tr class="bg-gray-100">
                <td colspan="3" class="px-4 py-3 text-right text-gray-900 font-bold text-base">
                  Total:
                </td>
                <td class="px-4 py-3 text-right text-gray-900 font-bold text-base">
                  {{ typeof order.total === 'number' ? order.total.toFixed(2) : Number(order.total).toFixed(2) }} CFA
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <!-- Actions -->
      <div class="bg-white rounded-2xl shadow-lg p-6">
        <h2 class="text-base font-bold text-gray-900 mb-4">Actions</h2>
        <div class="flex flex-wrap gap-3">
          <button
            v-if="order.invoice"
            @click="viewInvoice"
            class="px-4 py-2 text-sm font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition"
          >
            Voir la facture
          </button>
          <button
            v-if="order.invoice?.payment?.status !== 'COMPLETED' && order.status !== 'CANCELLED'"
            @click="validatePayment"
            class="px-4 py-2 text-sm font-semibold text-green-600 bg-green-50 hover:bg-green-100 rounded-lg transition"
          >
            Valider paiement
          </button>
          <button
            v-if="order.invoice?.payment?.status !== 'COMPLETED' && order.status !== 'CANCELLED'"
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
          <button
            v-if="authStore.isSuperAdmin && order.status === 'CANCELLED'"
            @click="deleteOrder"
            :disabled="deletingOrder"
            class="px-4 py-2 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ deletingOrder ? 'Suppression...' : 'Supprimer la commande' }}
          </button>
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
                {{ person.firstName }} {{ person.lastName }}
                <span v-if="person.phone"> - {{ person.phone }}</span>
              </option>
            </select>

            <div v-if="assignError" class="mt-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {{ assignError }}
            </div>
            <div v-if="assignSuccess" class="mt-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
              {{ assignSuccess }}
            </div>

            <div class="flex items-center justify-end space-x-3 mt-6">
              <button
                @click="showAssignModal = false"
                class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
              >
                Annuler
              </button>
              <button
                @click="assignDeliveryPerson"
                :disabled="!selectedDeliveryPersonId || assigning"
                class="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {{ assigning ? 'Affectation...' : 'Affecter' }}
              </button>
            </div>
          </div>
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
              <p class="text-sm text-gray-600">{{ getCustomerName(selectedInvoice.customer) }}</p>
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
                <div class="text-sm text-gray-600">
                  <span class="mr-4">Livraison:</span>
                  <span class="font-semibold">{{ Number(selectedInvoice.invoice.shipping || selectedInvoice.shippingAddress?.deliveryZone?.price || 0).toFixed(0) }} FCFA</span>
                </div>
                <div class="text-base font-bold text-gray-900 pt-2 border-t border-gray-300">
                  <span class="mr-4">Total:</span>
                  <span>{{ (Number(selectedInvoice.invoice.subtotal || 0) + Number(selectedInvoice.invoice.shipping || selectedInvoice.shippingAddress?.deliveryZone?.price || 0)).toFixed(0) }} FCFA</span>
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
  </div>
</template>

<script setup lang="ts">
// @ts-ignore - definePageMeta is auto-imported by Nuxt
definePageMeta({
  layout: 'admin',
  middleware: 'admin-auth',
})

const route = useRoute()

const orderId = computed(() => {
  const id = route.params.id
  if (typeof id === 'string') {
    return parseInt(id) || 0
  } else if (Array.isArray(id) && id.length > 0 && id[0]) {
    return parseInt(id[0]) || 0
  }
  return 0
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
  }
  items?: Array<{
    id: number
    productId: number
    quantity: number
    price: number
    product?: {
      id: number
      name: string
    }
  }>
  shippingAddress?: {
    firstName: string
    lastName: string
    address: string
    city: string
    postalCode: string
    country: string
    phone?: string
    deliveryZone?: {
      name: string
      price: number
    }
  }
  deliveryPerson?: {
    id: number
    firstName: string
    lastName: string
    phone: string
    email?: string
    vehicleType?: string
    licensePlate?: string
  }
  invoice?: {
    id: number
    payment?: {
      status: string
      method?: string
      paidAt?: string
    }
  }
}

type DeliveryPerson = {
  id: number
  firstName: string
  lastName: string
  phone: string
  email?: string
  status: string
}

const { apiBase } = useApi()
const authStore = useAuthStore()

const loading = ref(false)
const order = ref<Order | null>(null)
const showAssignModal = ref(false)
const availableDeliveryPersons = ref<DeliveryPerson[]>([])
const loadingDeliveryPersons = ref(false)
const selectedDeliveryPersonId = ref<number | ''>('')
const assigning = ref(false)
const assignError = ref('')
const assignSuccess = ref('')
const showInvoiceModal = ref(false)
const selectedInvoice = ref<any>(null)
const downloadingPDF = ref(false)
const updatingStatus = ref(false)
const deletingOrder = ref(false)

const canAssignDeliveryPerson = computed(() => {
  if (!order.value) return false
  const isPaid = order.value.invoice?.payment?.status === 'COMPLETED'
  const isNotFinished = order.value.status !== 'DELIVERED' && order.value.status !== 'CANCELLED'
  return isPaid && isNotFinished
})

const canStartShipping = computed(() => {
  if (!order.value) return false
  const isPaid = order.value.invoice?.payment?.status === 'COMPLETED'
  const canShip = order.value.status !== 'SHIPPED' && 
                  order.value.status !== 'DELIVERED' && 
                  order.value.status !== 'CANCELLED'
  return isPaid && canShip
})

const formatDate = (dateString: string | undefined) => {
  if (!dateString) return '-'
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

const getPaymentMethodLabel = (method?: string) => {
  if (!method) return 'Non spécifié'
  const labels: Record<string, string> = {
    CREDIT_CARD: 'Carte de crédit',
    DEBIT_CARD: 'Carte de débit',
    PAYPAL: 'PayPal',
    BANK_TRANSFER: 'Virement bancaire',
    CASH: 'Espèces',
    OTHER: 'Autre',
    MTN_CI: 'MTN Côte d\'Ivoire',
    MOOV_CI: 'MOOV Côte d\'Ivoire',
    ORANGE_MONEY_CI: 'Orange Money Côte d\'Ivoire',
    WAVE_CI: 'Wave Côte d\'Ivoire',
    WAVE_SN: 'Wave Sénégal',
    ORANGE_MONEY_SN: 'Orange Money Sénégal',
  }
  return labels[method] || method
}

const loadOrder = async () => {
  loading.value = true
  try {
    if (!orderId.value) {
      loading.value = false
      return
    }
    const response = await fetch(`${apiBase}/api/orders/${orderId.value}`, {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })
    if (response.ok) {
      order.value = await response.json()
    } else {
      console.error('Erreur de chargement de la commande')
    }
  } catch (err) {
    console.error('Erreur de chargement de la commande', err)
  } finally {
    loading.value = false
  }
}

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
  if (!selectedDeliveryPersonId.value) return

  assigning.value = true
  assignError.value = ''
  assignSuccess.value = ''

  try {
    if (!orderId.value) return
    const response = await fetch(
      `${apiBase}/api/delivery-persons/${selectedDeliveryPersonId.value}/assign-order/${orderId.value}`,
      {
        method: 'PUT',
        headers: {
          Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
        },
      }
    )

    if (response.ok) {
      assignSuccess.value = 'Livreur affecté avec succès'
      await loadOrder()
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
  if (!order.value) return
  if (!confirm(`Êtes-vous sûr de vouloir annuler la commande #${order.value.id} ?`)) {
    return
  }

  loading.value = true
  try {
    const response = await fetch(`${apiBase}/api/orders/${order.value.id}/cancel`, {
      method: 'POST',
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (response.ok) {
      alert('Commande annulée avec succès')
      await loadOrder()
    } else {
      const error = await response.json().catch(() => ({ message: 'Erreur' }))
      alert(error.message || 'Erreur lors de l\'annulation')
    }
  } catch (err) {
    console.error('Erreur annulation commande', err)
    alert('Erreur lors de l\'annulation')
  } finally {
    loading.value = false
  }
}

const validatePayment = async () => {
  if (!order.value) return
  if (!confirm(`Valider le paiement de la commande #${order.value.id} ?`)) {
    return
  }

  loading.value = true
  try {
    const response = await fetch(`${apiBase}/api/orders/${order.value.id}/validate-payment`, {
      method: 'POST',
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (response.ok) {
      alert('Paiement validé avec succès')
      await loadOrder()
    } else {
      const error = await response.json().catch(() => ({ message: 'Erreur' }))
      alert(error.message || 'Erreur lors de la validation')
    }
  } catch (err) {
    console.error('Erreur validation paiement', err)
    alert('Erreur lors de la validation')
  } finally {
    loading.value = false
  }
}

const startShipping = async () => {
  if (!order.value) return
  if (!confirm(`Démarrer la livraison de la commande #${order.value.id} ?`)) {
    return
  }

  updatingStatus.value = true
  try {
    const response = await fetch(`${apiBase}/api/orders/${order.value.id}`, {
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
      await loadOrder()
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

const deleteOrder = async () => {
  if (!order.value) return

  if (!confirm('Êtes-vous sûr de vouloir supprimer cette commande ? Cette action est irréversible.')) {
    return
  }

  deletingOrder.value = true
  try {
    const response = await fetch(`${apiBase}/api/orders/${order.value.id}`, {
      method: 'DELETE',
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (response.ok) {
      alert('Commande supprimée avec succès')
      navigateTo('/admin/commandes')
    } else {
      const error = await response.json().catch(() => ({ message: 'Erreur' }))
      alert(error.message || 'Erreur lors de la suppression de la commande')
    }
  } catch (err) {
    console.error('Erreur suppression commande', err)
    alert('Erreur lors de la suppression de la commande')
  } finally {
    deletingOrder.value = false
  }
}

const viewInvoice = async () => {
  if (!order.value?.invoice) {
    alert('Aucune facture trouvée pour cette commande')
    return
  }

  loading.value = true
  try {
    const response = await fetch(`${apiBase}/api/invoices/${order.value.id}`, {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (response.ok) {
      selectedInvoice.value = await response.json()
      showInvoiceModal.value = true
    } else {
      alert('Erreur lors du chargement de la facture')
    }
  } catch (err) {
    console.error('Erreur chargement facture', err)
    alert('Erreur lors du chargement de la facture')
  } finally {
    loading.value = false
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

watch(showAssignModal, (newVal) => {
  if (newVal) {
    loadAvailableDeliveryPersons()
    selectedDeliveryPersonId.value = order.value?.deliveryPerson?.id || ''
  }
})

// Recharger la commande quand l'ID change
watch(() => route.params.id, () => {
  if (orderId.value) {
    loadOrder()
  }
}, { immediate: true })

// Fonction helper pour obtenir le nom du client
const getCustomerName = (user: any) => {
  if (!user) return ''
  const customerType = user.customerType?.toUpperCase?.() || user.customerType
  if (customerType === 'COMPANY' && (user.companyName || user.company_name)) {
    return user.companyName || user.company_name || ''
  }
  const name = `${user.firstName || ''} ${user.lastName || ''}`.trim()
  return name || user.email || 'Client'
}

onMounted(() => {
  if (orderId.value) {
    loadOrder()
  }
})
</script>
