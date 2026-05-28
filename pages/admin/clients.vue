<template>
  <div class="p-8 space-y-8">
    <!-- Header -->
    <div>
      <div
        class="bg-black rounded-2xl shadow-xl p-6 mb-2 flex items-center justify-between"
      >
        <div>
          <h1 class="text-lg font-bold text-white mb-1">Clients</h1>
          <p class="text-white text-opacity-80 text-xs">
            Gérez votre base de clients
          </p>
        </div>
        <button
          class="px-4 py-2 rounded-xl text-xs font-semibold text-black shadow-md hover:shadow-lg transition"
          style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
          @click="openNotificationForm()"
        >
          <span class="flex items-center">
            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            Créer une Notification
          </span>
        </button>
      </div>
    </div>

    <!-- Recherche -->
    <div class="bg-white rounded-2xl shadow-lg p-4">
      <div class="flex items-center gap-3">
        <div class="flex-1 relative">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Rechercher un client (nom, prénom, email)..."
            class="w-full rounded-xl border border-gray-200 px-4 py-2 pl-10 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
            @input="debouncedSearch"
          />
          <svg
            class="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>
    </div>

    <!-- Tableau des clients -->
    <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
      <div class="p-4">
        <div v-if="loading" class="text-center py-8 text-gray-500 text-xs">
          Chargement...
        </div>
        <div v-else-if="clients.length === 0" class="text-center py-8 text-gray-400 text-xs">
          {{ searchQuery ? 'Aucun client trouvé.' : 'Aucun client pour le moment.' }}
        </div>
        <div v-else class="overflow-x-auto">
          <table class="min-w-full text-left text-[11px]">
            <thead class="bg-gray-50 text-gray-500">
              <tr>
                <th class="px-4 py-3 font-medium">Nom</th>
                <th class="px-4 py-3 font-medium">Email</th>
                <th class="px-4 py-3 font-medium">Commandes</th>
                <th class="px-4 py-3 font-medium">Date d'inscription</th>
                <th class="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="client in clients"
                :key="client.id"
                class="border-t border-gray-100 hover:bg-gray-50"
              >
                <td class="px-4 py-3 text-gray-900 font-semibold">
                  {{ getCustomerName(client) }}
                </td>
                <td class="px-4 py-3 text-gray-700">{{ client.email }}</td>
                <td class="px-4 py-3 text-gray-700">
                  {{ client._count?.orders || 0 }}
                </td>
                <td class="px-4 py-3 text-gray-700">
                  {{ formatDate(client.createdAt) }}
                </td>
                <td class="px-4 py-3 text-right">
                  <div class="flex items-center justify-end gap-2">
                    <button
                      class="px-3 py-1.5 rounded-lg text-[11px] font-semibold text-blue-600 hover:bg-blue-50 transition"
                      @click="openNotificationForm(client)"
                      title="Envoyer une notification"
                    >
                      <span class="flex items-center">
                        <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                        </svg>
                        Notification
                      </span>
                    </button>
                    <a
                      v-if="client.phone"
                      :href="`https://wa.me/${getWhatsAppNumber(client)}`"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="p-2 rounded-lg bg-green-500 text-white hover:bg-green-600 transition"
                      title="Contacter par WhatsApp"
                    >
                      <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                      </svg>
                    </a>
                    <button
                      v-if="client.email"
                      @click="openEmailModal(client)"
                      class="p-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition"
                      title="Envoyer un email"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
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

    <!-- Modale de création de notification -->
    <div
      v-if="showNotificationModal"
      class="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-6 text-xs max-h-[90vh] overflow-y-auto">
        <div class="flex items-center justify-between mb-4 border-b border-gray-100 pb-3">
          <h3 class="text-base font-semibold text-gray-900">
            {{ selectedClient ? `Notification pour ${getCustomerName(selectedClient)}` : 'Notification globale' }}
          </h3>
          <button
            class="text-gray-400 hover:text-gray-600 text-sm"
            @click="closeNotificationForm"
          >
            ✕
          </button>
        </div>

        <form @submit.prevent="saveNotification" class="space-y-4">
          <div>
            <label class="block text-[11px] font-medium text-gray-700 mb-1">Titre *</label>
            <input
              v-model="notificationForm.title"
              type="text"
              required
              class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
            />
          </div>

          <div>
            <label class="block text-[11px] font-medium text-gray-700 mb-1">Message *</label>
            <textarea
              v-model="notificationForm.message"
              rows="4"
              required
              class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
            ></textarea>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] font-medium text-gray-700 mb-1">Type</label>
              <select
                v-model="notificationForm.type"
                class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] bg-white focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
              >
                <option value="INFO">Information</option>
                <option value="SUCCESS">Succès</option>
                <option value="WARNING">Avertissement</option>
                <option value="ERROR">Erreur</option>
                <option value="PROMOTION">Promotion</option>
              </select>
            </div>
            <div>
              <label class="block text-[11px] font-medium text-gray-700 mb-1">Lien (optionnel)</label>
              <input
                v-model="notificationForm.link"
                type="url"
                placeholder="https://..."
                class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
              />
            </div>
          </div>

          <div class="flex justify-end space-x-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              class="px-4 py-2 rounded-xl text-[11px] font-semibold text-gray-600 hover:bg-gray-100"
              @click="closeNotificationForm"
            >
              Annuler
            </button>
            <button
              type="submit"
              :disabled="savingNotification"
              class="px-4 py-2 rounded-xl text-[11px] font-semibold text-black disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
            >
              <svg v-if="savingNotification" class="animate-spin -ml-1 mr-2 h-3 w-3 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {{ savingNotification ? 'Envoi en cours...' : 'Envoyer' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Modale d'envoi d'email -->
    <div
      v-if="showEmailModal && selectedClient"
      class="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-6 text-xs max-h-[90vh] overflow-y-auto">
        <div class="flex items-center justify-between mb-4 border-b border-gray-100 pb-3">
          <h3 class="text-base font-semibold text-gray-900">
            Envoyer un email à {{ getCustomerName(selectedClient) }}
          </h3>
          <button
            class="text-gray-400 hover:text-gray-600 text-sm"
            @click="closeEmailModal"
          >
            ✕
          </button>
        </div>

        <form @submit.prevent="sendEmail" class="space-y-4">
          <div>
            <label class="block text-[11px] font-medium text-gray-700 mb-1">Destinataire</label>
            <input
              :value="selectedClient.email"
              type="email"
              disabled
              class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-gray-500 bg-gray-50 cursor-not-allowed"
            />
          </div>

          <div>
            <label class="block text-[11px] font-medium text-gray-700 mb-1">Objet *</label>
            <input
              v-model="emailForm.subject"
              type="text"
              required
              placeholder="Objet de l'email"
              class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
            />
          </div>

          <div>
            <label class="block text-[11px] font-medium text-gray-700 mb-1">Message *</label>
            <textarea
              v-model="emailForm.message"
              rows="8"
              required
              placeholder="Rédigez votre message..."
              class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-[#6E6F70] focus:outline-none focus:ring-2 focus:ring-[#8B5A3C] focus:border-transparent"
            ></textarea>
          </div>

          <div class="flex justify-end space-x-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              class="px-4 py-2 rounded-xl text-[11px] font-semibold text-gray-600 hover:bg-gray-100"
              @click="closeEmailModal"
            >
              Annuler
            </button>
            <button
              type="submit"
              :disabled="sendingEmail"
              class="px-4 py-2 rounded-xl text-[11px] font-semibold text-black disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              style="background: linear-gradient(135deg, #DA9E19 0%, #DBB536 33%, #FDF179 66%, #FFD245 100%);"
            >
              <svg v-if="sendingEmail" class="animate-spin -ml-1 mr-2 h-3 w-3 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {{ sendingEmail ? 'Envoi en cours...' : 'Envoyer l\'email' }}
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
  middleware: 'admin-auth',
})

type Client = {
  id: number
  email: string
  firstName: string
  lastName: string
  phone?: string
  createdAt: string
  _count?: {
    orders: number
  }
}

const loading = ref(false)
const savingNotification = ref(false)
const clients = ref<Client[]>([])
const searchQuery = ref('')
const showNotificationModal = ref(false)
const selectedClient = ref<Client | null>(null)
const showEmailModal = ref(false)
const sendingEmail = ref(false)
const emailForm = reactive({
  subject: '',
  message: '',
})

const { apiBase } = useApi()
const authStore = useAuthStore()

const notificationForm = reactive({
  title: '',
  message: '',
  type: 'INFO' as 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR' | 'PROMOTION',
  link: '',
})

let searchTimeout: NodeJS.Timeout | null = null

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

const getWhatsAppNumber = (client: Client) => {
  if (!client.phone) return ''
  // Format WhatsApp: supprimer les espaces, les +, et garder uniquement les chiffres
  let phone = client.phone.replace(/\s+/g, '').replace(/\+/g, '')
  // Si le numéro commence par 221 (Sénégal) ou 225 (Côte d'Ivoire), on le garde tel quel
  // Sinon, on essaie d'ajouter le préfixe 221 par défaut (Sénégal)
  if (phone.startsWith('221') || phone.startsWith('225')) {
    return phone
  }
  // Si le numéro commence par 77, 76, 78, 70 (format local Sénégal), on ajoute 221
  if (/^(77|76|78|70)/.test(phone)) {
    return `221${phone}`
  }
  return phone
}

const loadClients = async (search?: string) => {
  loading.value = true
  try {
    const url = new URL(`${apiBase}/api/users/customers`)
    if (search) {
      url.searchParams.append('search', search)
    }
    
    const response = await fetch(url.toString(), {
      headers: {
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
    })

    if (response.ok) {
      clients.value = await response.json()
    } else {
      console.error('Erreur de chargement des clients')
    }
  } catch (err) {
    console.error('Erreur de chargement des clients', err)
  } finally {
    loading.value = false
  }
}

const debouncedSearch = () => {
  if (searchTimeout) {
    clearTimeout(searchTimeout)
  }
  searchTimeout = setTimeout(() => {
    loadClients(searchQuery.value)
  }, 300)
}

const openNotificationForm = (client?: Client) => {
  selectedClient.value = client || null
  notificationForm.title = ''
  notificationForm.message = ''
  notificationForm.type = 'INFO'
  notificationForm.link = ''
  showNotificationModal.value = true
}

const closeNotificationForm = () => {
  showNotificationModal.value = false
  selectedClient.value = null
}

const saveNotification = async () => {
  savingNotification.value = true
  try {
    const response = await fetch(`${apiBase}/api/notifications`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
      body: JSON.stringify({
        userId: selectedClient.value?.id || undefined,
        title: notificationForm.title,
        message: notificationForm.message,
        type: notificationForm.type,
        link: notificationForm.link || undefined,
      }),
    })

    if (response.ok) {
      alert(selectedClient.value 
        ? 'Notification envoyée avec succès' 
        : 'Notification globale créée avec succès')
      closeNotificationForm()
    } else {
      const error = await response.json().catch(() => ({ message: 'Erreur' }))
      alert(error.message || 'Erreur lors de l\'envoi')
    }
  } catch (err) {
    console.error('Erreur envoi notification', err)
    alert('Erreur lors de l\'envoi')
  } finally {
    savingNotification.value = false
  }
}

const openEmailModal = (client: Client) => {
  selectedClient.value = client
  emailForm.subject = ''
  emailForm.message = ''
  showEmailModal.value = true
}

const closeEmailModal = () => {
  showEmailModal.value = false
  selectedClient.value = null
  emailForm.subject = ''
  emailForm.message = ''
}

const sendEmail = async () => {
  if (!selectedClient.value) return
  
  sendingEmail.value = true
  try {
    const response = await fetch(`${apiBase}/api/email/send`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: authStore.token ? `Bearer ${authStore.token}` : '',
      },
      body: JSON.stringify({
        to: selectedClient.value.email,
        subject: emailForm.subject,
        message: emailForm.message,
        customerName: getCustomerName(selectedClient.value),
      }),
    })

    if (response.ok) {
      const result = await response.json()
      if (result.success) {
        alert('Email envoyé avec succès')
        closeEmailModal()
      } else {
        alert(result.message || 'Erreur lors de l\'envoi de l\'email')
      }
    } else {
      const error = await response.json().catch(() => ({ message: 'Erreur lors de l\'envoi de l\'email' }))
      alert(error.message || 'Erreur lors de l\'envoi de l\'email')
    }
  } catch (err) {
    console.error('Erreur envoi email', err)
    alert('Erreur lors de l\'envoi de l\'email')
  } finally {
    sendingEmail.value = false
  }
}

// Fonction helper pour obtenir le nom du client
const getCustomerName = (client: any) => {
  if (!client) return ''
  const customerType = client.customerType?.toUpperCase?.() || client.customerType
  if (customerType === 'COMPANY' && (client.companyName || client.company_name)) {
    return client.companyName || client.company_name || ''
  }
  const name = `${client.firstName || ''} ${client.lastName || ''}`.trim()
  return name || client.email || 'Client'
}

onMounted(() => {
  loadClients()
})
</script>
