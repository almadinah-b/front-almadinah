<template>
  <div class="p-8 space-y-8">
    <!-- Header -->
    <div>
      <div class="bg-black rounded-2xl shadow-xl p-6 mb-2 flex items-center justify-between">
        <div>
          <h1 class="text-lg font-bold text-white mb-1">Utilisateurs</h1>
          <p class="text-white text-opacity-80 text-xs">
            Gérez les administrateurs et gestionnaires
          </p>
        </div>
        <button
          @click="showCreateModal = true"
          class="px-4 py-2 bg-[#DA9E19] text-white rounded-lg font-semibold hover:bg-[#c88e15] transition"
        >
          Créer un utilisateur
        </button>
      </div>
    </div>

    <!-- Onglets -->
    <div class="bg-white rounded-2xl shadow-lg">
      <div class="border-b border-gray-100 flex items-center px-4 pt-4">
        <button
          @click="activeTab = 'admins'"
          class="px-4 py-2 text-sm font-semibold transition"
          :class="activeTab === 'admins' ? 'text-[#DA9E19] border-b-2 border-[#DA9E19]' : 'text-gray-500 hover:text-gray-700'"
        >
          Administrateurs ({{ admins.length }})
        </button>
        <button
          @click="activeTab = 'managers'"
          class="px-4 py-2 text-sm font-semibold transition"
          :class="activeTab === 'managers' ? 'text-[#DA9E19] border-b-2 border-[#DA9E19]' : 'text-gray-500 hover:text-gray-700'"
        >
          Gestionnaires ({{ managers.length }})
        </button>
      </div>

      <!-- Contenu Admins -->
      <div v-if="activeTab === 'admins'" class="p-4">
        <div v-if="loadingAdmins" class="text-center py-8 text-gray-500 text-xs">
          Chargement...
        </div>
        <div v-else-if="admins.length === 0" class="text-center py-8 text-gray-400 text-xs">
          Aucun administrateur
        </div>
        <div v-else class="overflow-x-auto">
          <table class="min-w-full text-left text-xs">
            <thead class="bg-gray-50 text-gray-500">
              <tr>
                <th class="px-4 py-3 font-medium">Nom</th>
                <th class="px-4 py-3 font-medium">Email</th>
                <th class="px-4 py-3 font-medium">Téléphone</th>
                <th class="px-4 py-3 font-medium">Date de création</th>
                <th class="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="admin in admins"
                :key="admin.id"
                class="border-t border-gray-100 hover:bg-gray-50"
              >
                <td class="px-4 py-3 text-gray-900 font-semibold">
                  {{ admin.firstName }} {{ admin.lastName }}
                </td>
                <td class="px-4 py-3 text-gray-700">{{ admin.email }}</td>
                <td class="px-4 py-3 text-gray-700">{{ admin.phone || '-' }}</td>
                <td class="px-4 py-3 text-gray-700">{{ formatDate(admin.createdAt) }}</td>
                <td class="px-4 py-3 text-right">
                  <NuxtLink
                    :to="`/admin/utilisateurs/${admin.id}`"
                    class="inline-block px-3 py-1.5 rounded-lg text-xs font-semibold text-blue-600 hover:bg-blue-50 transition"
                  >
                    Voir
                  </NuxtLink>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Contenu Managers -->
      <div v-if="activeTab === 'managers'" class="p-4">
        <div v-if="loadingManagers" class="text-center py-8 text-gray-500 text-xs">
          Chargement...
        </div>
        <div v-else-if="managers.length === 0" class="text-center py-8 text-gray-400 text-xs">
          Aucun gestionnaire
        </div>
        <div v-else class="overflow-x-auto">
          <table class="min-w-full text-left text-xs">
            <thead class="bg-gray-50 text-gray-500">
              <tr>
                <th class="px-4 py-3 font-medium">Nom</th>
                <th class="px-4 py-3 font-medium">Email</th>
                <th class="px-4 py-3 font-medium">Téléphone</th>
                <th class="px-4 py-3 font-medium">État de la caisse</th>
                <th class="px-4 py-3 font-medium">Solde</th>
                <th class="px-4 py-3 font-medium">Date de création</th>
                <th class="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="manager in managers"
                :key="manager.id"
                class="border-t border-gray-100 hover:bg-gray-50"
              >
                <td class="px-4 py-3 text-gray-900 font-semibold">
                  {{ manager.firstName }} {{ manager.lastName }}
                </td>
                <td class="px-4 py-3 text-gray-700">{{ manager.email }}</td>
                <td class="px-4 py-3 text-gray-700">{{ manager.phone || '-' }}</td>
                <td class="px-4 py-3">
                  <span
                    v-if="manager.todayCashRegister"
                    class="px-2 py-1 rounded text-[10px] font-semibold"
                    :class="manager.todayCashRegister.status === 'OPEN' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'"
                  >
                    {{ manager.todayCashRegister.status === 'OPEN' ? 'OUVERTE' : 'FERMÉE' }}
                  </span>
                  <span v-else class="text-gray-400 text-xs">Aucune caisse</span>
                </td>
                <td class="px-4 py-3 text-gray-700 text-xs">
                  <span v-if="manager.todayCashRegister">
                    {{ formatPrice(Number(manager.todayCashRegister.expectedBalance || manager.todayCashRegister.openingBalance || 0)) }} CFA
                  </span>
                  <span v-else>-</span>
                </td>
                <td class="px-4 py-3 text-gray-700">{{ formatDate(manager.createdAt) }}</td>
                <td class="px-4 py-3 text-right">
                  <NuxtLink
                    :to="`/admin/utilisateurs/${manager.id}`"
                    class="inline-block px-3 py-1.5 rounded-lg text-xs font-semibold text-blue-600 hover:bg-blue-50 transition"
                  >
                    Voir
                  </NuxtLink>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Modal Créer utilisateur -->
    <div
      v-if="showCreateModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="showCreateModal = false"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div class="p-6 border-b border-gray-200">
          <h2 class="text-xl font-bold text-gray-900">Créer un utilisateur</h2>
        </div>
        <div class="p-6 space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Rôle *
            </label>
            <select
              v-model="newUser.role"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
            >
              <option value="ADMIN">Administrateur</option>
              <option value="SUPER_ADMIN">Super Administrateur</option>
              <option value="MANAGER">Gestionnaire</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Prénom *
            </label>
            <input
              v-model="newUser.firstName"
              type="text"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
              placeholder="Prénom"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Nom *
            </label>
            <input
              v-model="newUser.lastName"
              type="text"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
              placeholder="Nom"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Email *
            </label>
            <input
              v-model="newUser.email"
              type="email"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
              placeholder="email@example.com"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Téléphone (optionnel)
            </label>
            <input
              v-model="newUser.phone"
              type="tel"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DA9E19] focus:border-transparent"
              placeholder="+225 77 123 45 67"
            />
          </div>
          <div v-if="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {{ error }}
          </div>
          <div v-if="createdUser" class="bg-green-50 border border-green-200 p-4 rounded-lg">
            <p class="text-sm font-semibold text-green-800 mb-2">Utilisateur créé avec succès !</p>
            <p class="text-xs text-green-700 mb-2">Un email et un message WhatsApp ont été envoyés avec les identifiants.</p>
            <div class="bg-white p-3 rounded border border-green-200 mt-2">
              <p class="text-xs font-mono text-gray-800 break-all">
                <strong>Mot de passe généré:</strong> {{ createdUser.generatedPassword }}
              </p>
            </div>
            <p class="text-xs text-green-600 mt-2 italic">Notez ce mot de passe avant de fermer cette fenêtre.</p>
          </div>
          <div class="flex gap-3 justify-end">
            <button
              @click="closeCreateModal"
              class="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
            >
              {{ createdUser ? 'Fermer' : 'Annuler' }}
            </button>
            <button
              v-if="!createdUser"
              @click="createUser"
              :disabled="creating || !newUser.firstName || !newUser.lastName || !newUser.email || !newUser.role"
              class="px-4 py-2 bg-[#DA9E19] text-white rounded-lg font-semibold hover:bg-[#c88e15] transition disabled:opacity-50"
            >
              {{ creating ? 'Création...' : 'Créer' }}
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
  middleware: 'admin-auth'
})

const { apiBase } = useApi()
const authStore = useAuthStore()

const activeTab = ref('admins')
const loadingAdmins = ref(false)
const loadingManagers = ref(false)
const admins = ref<any[]>([])
const managers = ref<any[]>([])
const error = ref('')

const showCreateModal = ref(false)
const creating = ref(false)
const createdUser = ref<any>(null)
const newUser = ref({
  role: 'ADMIN' as 'ADMIN' | 'MANAGER' | 'SUPER_ADMIN',
  firstName: '',
  lastName: '',
  email: '',
  phone: ''
})

const formatDate = (date: Date | string) => {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('fr-FR').format(price)
}

const loadAdmins = async () => {
  loadingAdmins.value = true
  try {
    const response = await fetch(`${apiBase}/api/users/admins`, {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })
    if (response.ok) {
      admins.value = await response.json()
    } else {
      console.error('Erreur de chargement des admins')
    }
  } catch (err) {
    console.error('Erreur lors du chargement des admins:', err)
    error.value = 'Erreur lors du chargement'
  } finally {
    loadingAdmins.value = false
  }
}

const loadManagers = async () => {
  loadingManagers.value = true
  try {
    const response = await fetch(`${apiBase}/api/users/managers`, {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })
    if (response.ok) {
      managers.value = await response.json()
    } else {
      console.error('Erreur de chargement des managers')
    }
  } catch (err) {
    console.error('Erreur lors du chargement des managers:', err)
    error.value = 'Erreur lors du chargement'
  } finally {
    loadingManagers.value = false
  }
}

const createUser = async () => {
  if (!newUser.value.firstName || !newUser.value.lastName || !newUser.value.email || !newUser.value.role) {
    error.value = 'Veuillez remplir tous les champs obligatoires'
    return
  }

  creating.value = true
  error.value = ''
  createdUser.value = null

  try {
    const response = await fetch(`${apiBase}/api/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
      body: JSON.stringify({
        firstName: newUser.value.firstName,
        lastName: newUser.value.lastName,
        email: newUser.value.email,
        phone: newUser.value.phone || undefined,
        role: newUser.value.role
      })
    })

    if (response.ok) {
      createdUser.value = await response.json()
      await Promise.all([loadAdmins(), loadManagers()])
    } else {
      const errData = await response.json().catch(() => ({ message: 'Erreur' }))
      error.value = errData.message || "Erreur lors de la création de l'utilisateur"
    }
  } catch (err: any) {
    error.value = err.message || "Erreur lors de la création de l'utilisateur"
  } finally {
    creating.value = false
  }
}

const closeCreateModal = () => {
  showCreateModal.value = false
  createdUser.value = null
  newUser.value = {
    role: 'ADMIN',
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  }
  error.value = ''
}

watch(activeTab, () => {
  if (activeTab.value === 'admins' && admins.value.length === 0) {
    loadAdmins()
  } else if (activeTab.value === 'managers' && managers.value.length === 0) {
    loadManagers()
  }
})

onMounted(() => {
  loadAdmins()
  loadManagers()
})
</script>
