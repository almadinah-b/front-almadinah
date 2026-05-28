<template>
  <div class="p-8 space-y-8">
    <!-- Header -->
    <div>
      <div class="bg-black rounded-2xl shadow-xl p-6 mb-2">
        <h1 class="text-lg font-bold text-white mb-1">Livraison</h1>
        <p class="text-white text-opacity-80 text-xs">
          Gérez les livreurs et les zones de livraison
        </p>
      </div>
    </div>

    <!-- Tabbar -->
    <div class="bg-white rounded-2xl shadow-lg">
      <div class="border-b border-gray-200">
        <div class="flex">
          <button
            @click="activeTab = 'delivery-persons'"
            class="px-6 py-4 text-sm font-semibold transition-colors relative"
            :class="activeTab === 'delivery-persons' 
              ? 'text-black border-b-2 border-black' 
              : 'text-gray-500 hover:text-gray-700'"
          >
            Livreurs
          </button>
          <button
            @click="activeTab = 'delivery-zones'"
            class="px-6 py-4 text-sm font-semibold transition-colors relative"
            :class="activeTab === 'delivery-zones' 
              ? 'text-black border-b-2 border-black' 
              : 'text-gray-500 hover:text-gray-700'"
          >
            Zones de livraison
          </button>
        </div>
      </div>

      <!-- Contenu Onglet Livreurs -->
      <div v-if="activeTab === 'delivery-persons'" class="p-4">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-base font-bold text-gray-900">Liste des livreurs</h2>
          <button
            class="px-4 py-2 rounded-xl text-xs font-semibold text-black shadow-md hover:shadow-lg transition"
            style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
            @click="openPersonForm()"
          >
            <span class="flex items-center">
              <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v12m6-6H6" />
              </svg>
              Nouveau livreur
            </span>
          </button>
        </div>

        <!-- Liste des livreurs -->
        <div class="bg-white rounded-2xl shadow-lg">
          <div class="p-4 space-y-4 text-xs">
            <div v-if="loading" class="text-center py-8 text-gray-500">
              Chargement...
            </div>
            <div v-else-if="deliveryPersons.length === 0" class="text-center py-8 text-gray-400">
              Aucun livreur enregistré.
            </div>
            <div v-else class="overflow-x-auto">
          <table class="min-w-full text-left">
            <thead class="bg-gray-50 text-gray-500">
              <tr>
                <th class="px-4 py-3 font-medium">Nom</th>
                <th class="px-4 py-3 font-medium">Téléphone</th>
                <th class="px-4 py-3 font-medium">Email</th>
                <th class="px-4 py-3 font-medium">Statut</th>
                <th class="px-4 py-3 font-medium">Véhicule</th>
                <th class="px-4 py-3 font-medium">Commandes</th>
                <th class="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="person in deliveryPersons"
                :key="person.id"
                class="border-t border-gray-100 hover:bg-gray-50"
              >
                <td class="px-4 py-3 text-gray-900 font-semibold">
                  {{ person.firstName }} {{ person.lastName }}
                </td>
                <td class="px-4 py-3 text-gray-700">{{ person.phone }}</td>
                <td class="px-4 py-3 text-gray-700">{{ person.email || '-' }}</td>
                <td class="px-4 py-3">
                  <span
                    class="px-2 py-1 rounded text-[10px] font-semibold"
                    :class="getStatusClass(person.status)"
                  >
                    {{ getStatusLabel(person.status) }}
                  </span>
                </td>
                <td class="px-4 py-3 text-gray-700">
                  {{ person.vehicleType || '-' }}
                  <span v-if="person.licensePlate" class="text-gray-500">
                    ({{ person.licensePlate }})
                  </span>
                </td>
                <td class="px-4 py-3 text-gray-700">
                  {{ person._count?.orders || 0 }}
                </td>
                <td class="px-4 py-3 text-right">
                  <div class="flex items-center justify-end space-x-2">
                    <button
                      @click="editPerson(person)"
                      class="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                      title="Modifier"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button
                      @click="deletePerson(person)"
                      class="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                      title="Supprimer"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
            </div>
          </div>
        </div>
      </div>

      <!-- Contenu Onglet Zones de livraison -->
      <div v-if="isDeliveryZonesTab" class="p-4">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-base font-bold text-gray-900">Liste des zones de livraison</h2>
          <button
            class="px-4 py-2 rounded-xl text-xs font-semibold text-black shadow-md hover:shadow-lg transition"
            style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
            @click="openZoneForm()"
          >
            <span class="flex items-center">
              <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v12m6-6H6" />
              </svg>
              Nouvelle zone
            </span>
          </button>
        </div>

        <!-- Liste des zones -->
        <div class="bg-white rounded-2xl shadow-lg">
          <div class="p-4 space-y-4 text-xs">
            <div v-if="loadingZones" class="text-center py-8 text-gray-500">
              Chargement...
            </div>
            <div v-else-if="deliveryZones.length === 0" class="text-center py-8 text-gray-400">
              Aucune zone de livraison enregistrée.
            </div>
            <div v-else class="overflow-x-auto">
              <table class="min-w-full text-left">
            <thead class="bg-gray-50 text-gray-500">
              <tr>
                <th class="px-4 py-3 font-medium">Nom</th>
                <th class="px-4 py-3 font-medium">Description</th>
                <th class="px-4 py-3 font-medium">Prix</th>
                <th class="px-4 py-3 font-medium">Statut</th>
                <th class="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="zone in deliveryZones"
                :key="zone.id"
                class="border-t border-gray-100 hover:bg-gray-50"
              >
                <td class="px-4 py-3 text-gray-900 font-semibold">
                  {{ zone.name }}
                </td>
                <td class="px-4 py-3 text-gray-700">
                  {{ zone.description || '-' }}
                </td>
                <td class="px-4 py-3 text-gray-700">
                  {{ typeof zone.price === 'number' ? zone.price.toFixed(2) : Number(zone.price).toFixed(2) }} CFA
                </td>
                <td class="px-4 py-3">
                  <span
                    class="px-2 py-1 rounded text-[10px] font-semibold"
                    :class="zone.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'"
                  >
                    {{ zone.isActive ? 'Active' : 'Inactive' }}
                  </span>
                </td>
                <td class="px-4 py-3 text-right">
                  <div class="flex items-center justify-end space-x-2">
                    <button
                      @click="editZone(zone)"
                      class="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                      title="Modifier"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button
                      @click="deleteZone(zone)"
                      class="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                      title="Supprimer"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Formulaire Livreur -->
    <div
      v-if="showPersonForm"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="closePersonForm"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <!-- Header du modal -->
        <div class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 class="text-xl font-bold text-gray-900">
            {{ editingPerson ? 'Modifier le livreur' : 'Nouveau livreur' }}
          </h2>
          <button
            @click="closePersonForm"
            class="text-gray-400 hover:text-gray-600 transition"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Formulaire -->
        <form @submit.prevent="savePerson" class="p-6 space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <!-- Prénom -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Prénom *
              </label>
              <input
                v-model="form.firstName"
                type="text"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                placeholder="Prénom"
              />
            </div>

            <!-- Nom -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Nom *
              </label>
              <input
                v-model="form.lastName"
                type="text"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                placeholder="Nom"
              />
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <!-- Téléphone -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Téléphone *
              </label>
              <input
                v-model="form.phone"
                type="tel"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                placeholder="+225 XX XX XX XX XX"
              />
            </div>

            <!-- Email -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                v-model="form.email"
                type="email"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                placeholder="email@example.com"
              />
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <!-- Statut -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Statut *
              </label>
              <select
                v-model="form.status"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
              >
                <option value="ACTIVE">Actif</option>
                <option value="INACTIVE">Inactif</option>
                <option value="ON_DELIVERY">En livraison</option>
              </select>
            </div>

            <!-- Type de véhicule -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Type de véhicule
              </label>
              <input
                v-model="form.vehicleType"
                type="text"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                placeholder="Moto, Voiture, Vélo..."
              />
            </div>
          </div>

          <!-- Plaque d'immatriculation -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Plaque d'immatriculation
            </label>
            <input
              v-model="form.licensePlate"
              type="text"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
              placeholder="XX-XXX-XX"
            />
          </div>

          <!-- Notes -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Notes
            </label>
            <textarea
              v-model="form.notes"
              rows="3"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
              placeholder="Notes supplémentaires..."
            ></textarea>
          </div>

          <!-- Messages d'erreur/succès -->
          <div v-if="errorMessage" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {{ errorMessage }}
          </div>
          <div v-if="successMessage" class="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
            {{ successMessage }}
          </div>

          <!-- Boutons -->
          <div class="flex items-center justify-end space-x-3 pt-4">
            <button
              type="button"
              @click="closePersonForm"
              class="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
            >
              Annuler
            </button>
            <button
              type="submit"
              :disabled="saving"
              class="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              <svg v-if="saving" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {{ saving ? 'Enregistrement...' : 'Enregistrer' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Modal Formulaire Zone -->
    <div
      v-if="showZoneForm"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="closeZoneForm"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <!-- Header du modal -->
        <div class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 class="text-xl font-bold text-gray-900">
            {{ editingZone ? 'Modifier la zone' : 'Nouvelle zone de livraison' }}
          </h2>
          <button
            @click="closeZoneForm"
            class="text-gray-400 hover:text-gray-600 transition"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Formulaire -->
        <form @submit.prevent="saveZone" class="p-6 space-y-4">
          <!-- Nom -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Nom *
            </label>
            <input
              v-model="zoneForm.name"
              type="text"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
              placeholder="Ex: Abidjan Centre"
            />
          </div>

          <!-- Description -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              v-model="zoneForm.description"
              rows="3"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
              placeholder="Description de la zone..."
            ></textarea>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <!-- Prix -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Prix de livraison (CFA) *
              </label>
              <input
                v-model.number="zoneForm.price"
                type="number"
                step="0.01"
                min="0"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
                placeholder="0.00"
              />
            </div>

            <!-- Statut -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Statut *
              </label>
              <select
                v-model="zoneForm.isActive"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
              >
                <option :value="true">Active</option>
                <option :value="false">Inactive</option>
              </select>
            </div>
          </div>

          <!-- Messages d'erreur/succès -->
          <div v-if="zoneErrorMessage" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {{ zoneErrorMessage }}
          </div>
          <div v-if="zoneSuccessMessage" class="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
            {{ zoneSuccessMessage }}
          </div>

          <!-- Boutons -->
          <div class="flex items-center justify-end space-x-3 pt-4">
            <button
              type="button"
              @click="closeZoneForm"
              class="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
            >
              Annuler
            </button>
            <button
              type="submit"
              :disabled="savingZone"
              class="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              <svg v-if="savingZone" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {{ savingZone ? 'Enregistrement...' : 'Enregistrer' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// @ts-ignore - definePageMeta is auto-imported by Nuxt
definePageMeta({
  layout: 'admin',
  middleware: 'admin-auth'
})

// @ts-ignore - useAuthStore and useLoadingStore are auto-imported by Nuxt
const authStore = useAuthStore()
const loadingStore = useLoadingStore()

// @ts-ignore - useApi is auto-imported by Nuxt
const { apiBase } = useApi()

type DeliveryPerson = {
  id: number
  firstName: string
  lastName: string
  phone: string
  email?: string
  status: 'ACTIVE' | 'INACTIVE' | 'ON_DELIVERY'
  vehicleType?: string
  licensePlate?: string
  notes?: string
  _count?: {
    orders: number
  }
}

const activeTab = ref<'delivery-persons' | 'delivery-zones'>('delivery-persons')

const isDeliveryZonesTab = computed(() => activeTab.value === 'delivery-zones')

// Livreurs
const loading = ref(false)
const saving = ref(false)
const deliveryPersons = ref<DeliveryPerson[]>([])
const showPersonForm = ref(false)
const editingPerson = ref<DeliveryPerson | null>(null)
const errorMessage = ref('')
const successMessage = ref('')

// Zones de livraison
type DeliveryZone = {
  id: number
  name: string
  description?: string
  price: number
  isActive: boolean
}

const loadingZones = ref(false)
const savingZone = ref(false)
const deliveryZones = ref<DeliveryZone[]>([])
const showZoneForm = ref(false)
const editingZone = ref<DeliveryZone | null>(null)
const zoneErrorMessage = ref('')
const zoneSuccessMessage = ref('')

const zoneForm = reactive({
  name: '',
  description: '',
  price: 0,
  isActive: true,
})

const form = reactive({
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  status: 'ACTIVE' as 'ACTIVE' | 'INACTIVE' | 'ON_DELIVERY',
  vehicleType: '',
  licensePlate: '',
  notes: '',
})

// Charger les livreurs
const loadDeliveryPersons = async () => {
  loading.value = true
  try {
    const response = await fetch(`${apiBase}/api/delivery-persons`, {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (response.ok) {
      deliveryPersons.value = await response.json()
    } else {
      console.error('Erreur lors du chargement des livreurs')
    }
  } catch (error) {
    console.error('Erreur lors du chargement des livreurs:', error)
  } finally {
    loading.value = false
  }
}

// Ouvrir le formulaire livreur
const openPersonForm = () => {
  editingPerson.value = null
  resetForm()
  showPersonForm.value = true
}

// Modifier un livreur
const editPerson = (person: DeliveryPerson) => {
  editingPerson.value = person
  form.firstName = person.firstName
  form.lastName = person.lastName
  form.phone = person.phone
  form.email = person.email || ''
  form.status = person.status
  form.vehicleType = person.vehicleType || ''
  form.licensePlate = person.licensePlate || ''
  form.notes = person.notes || ''
  showPersonForm.value = true
}

// Réinitialiser le formulaire
const resetForm = () => {
  form.firstName = ''
  form.lastName = ''
  form.phone = ''
  form.email = ''
  form.status = 'ACTIVE'
  form.vehicleType = ''
  form.licensePlate = ''
  form.notes = ''
  errorMessage.value = ''
  successMessage.value = ''
}

// Fermer le formulaire livreur
const closePersonForm = () => {
  showPersonForm.value = false
  editingPerson.value = null
  resetForm()
}

// Enregistrer le livreur
const savePerson = async () => {
  saving.value = true
  errorMessage.value = ''
  successMessage.value = ''

  try {
    const url = editingPerson.value
      ? `${apiBase}/api/delivery-persons/${editingPerson.value.id}`
      : `${apiBase}/api/delivery-persons`

    const method = editingPerson.value ? 'PATCH' : 'POST'

    const body: any = {
      firstName: form.firstName,
      lastName: form.lastName,
      phone: form.phone,
      status: form.status,
    }

    if (form.email) body.email = form.email
    if (form.vehicleType) body.vehicleType = form.vehicleType
    if (form.licensePlate) body.licensePlate = form.licensePlate
    if (form.notes) body.notes = form.notes

    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
      body: JSON.stringify(body),
    })

    if (response.ok) {
      successMessage.value = editingPerson.value
        ? 'Livreur modifié avec succès'
        : 'Livreur créé avec succès'
      
      setTimeout(() => {
        closePersonForm()
        loadDeliveryPersons()
      }, 1000)
    } else {
      const error = await response.json()
      errorMessage.value = error.message || 'Une erreur est survenue'
    }
  } catch (error) {
    errorMessage.value = 'Une erreur est survenue lors de l\'enregistrement'
    console.error('Erreur:', error)
  } finally {
    saving.value = false
  }
}

// Supprimer un livreur
const deletePerson = async (person: DeliveryPerson) => {
  if (!confirm(`Êtes-vous sûr de vouloir supprimer ${person.firstName} ${person.lastName} ?`)) {
    return
  }

  loadingStore.show('Suppression...')
  try {
    const response = await fetch(`${apiBase}/api/delivery-persons/${person.id}`, {
      method: 'DELETE',
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (response.ok) {
      await loadDeliveryPersons()
    } else {
      const error = await response.json()
      alert(error.message || 'Erreur lors de la suppression')
    }
  } catch (error) {
    alert('Une erreur est survenue lors de la suppression')
    console.error('Erreur:', error)
  } finally {
    loadingStore.hide()
  }
}

// Obtenir la classe CSS pour le statut
const getStatusClass = (status: string) => {
  switch (status) {
    case 'ACTIVE':
      return 'bg-green-100 text-green-800'
    case 'INACTIVE':
      return 'bg-gray-100 text-gray-800'
    case 'ON_DELIVERY':
      return 'bg-blue-100 text-blue-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

// Obtenir le label du statut
const getStatusLabel = (status: string) => {
  switch (status) {
    case 'ACTIVE':
      return 'Actif'
    case 'INACTIVE':
      return 'Inactif'
    case 'ON_DELIVERY':
      return 'En livraison'
    default:
      return status
  }
}

// Zones de livraison
const loadDeliveryZones = async () => {
  loadingZones.value = true
  try {
    const response = await fetch(`${apiBase}/api/delivery-zones`, {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (response.ok) {
      deliveryZones.value = await response.json()
    } else {
      console.error('Erreur lors du chargement des zones')
    }
  } catch (error) {
    console.error('Erreur lors du chargement des zones:', error)
  } finally {
    loadingZones.value = false
  }
}

const openZoneForm = () => {
  editingZone.value = null
  resetZoneForm()
  showZoneForm.value = true
}

const editZone = (zone: DeliveryZone) => {
  editingZone.value = zone
  zoneForm.name = zone.name
  zoneForm.description = zone.description || ''
  zoneForm.price = typeof zone.price === 'number' ? zone.price : Number(zone.price)
  zoneForm.isActive = zone.isActive
  showZoneForm.value = true
}

const resetZoneForm = () => {
  zoneForm.name = ''
  zoneForm.description = ''
  zoneForm.price = 0
  zoneForm.isActive = true
  zoneErrorMessage.value = ''
  zoneSuccessMessage.value = ''
}

const closeZoneForm = () => {
  showZoneForm.value = false
  editingZone.value = null
  resetZoneForm()
}

const saveZone = async () => {
  savingZone.value = true
  zoneErrorMessage.value = ''
  zoneSuccessMessage.value = ''

  try {
    const url = editingZone.value
      ? `${apiBase}/api/delivery-zones/${editingZone.value.id}`
      : `${apiBase}/api/delivery-zones`

    const method = editingZone.value ? 'PATCH' : 'POST'

    const body: any = {
      name: zoneForm.name,
      price: zoneForm.price,
      isActive: zoneForm.isActive,
    }

    if (zoneForm.description) body.description = zoneForm.description

    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
      body: JSON.stringify(body),
    })

    if (response.ok) {
      zoneSuccessMessage.value = editingZone.value
        ? 'Zone modifiée avec succès'
        : 'Zone créée avec succès'
      
      setTimeout(() => {
        closeZoneForm()
        loadDeliveryZones()
      }, 1000)
    } else {
      const error = await response.json()
      zoneErrorMessage.value = error.message || 'Une erreur est survenue'
    }
  } catch (error) {
    zoneErrorMessage.value = 'Une erreur est survenue lors de l\'enregistrement'
    console.error('Erreur:', error)
  } finally {
    savingZone.value = false
  }
}

const deleteZone = async (zone: DeliveryZone) => {
  if (!confirm(`Êtes-vous sûr de vouloir supprimer la zone "${zone.name}" ?`)) {
    return
  }

  loadingStore.show('Suppression...')
  try {
    const response = await fetch(`${apiBase}/api/delivery-zones/${zone.id}`, {
      method: 'DELETE',
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (response.ok) {
      await loadDeliveryZones()
    } else {
      const error = await response.json()
      alert(error.message || 'Erreur lors de la suppression')
    }
  } catch (error) {
    alert('Une erreur est survenue lors de la suppression')
    console.error('Erreur:', error)
  } finally {
    loadingStore.hide()
  }
}

// Initialiser au montage
onMounted(() => {
  loadDeliveryPersons()
  loadDeliveryZones()
})
</script>

