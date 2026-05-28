import { defineStore } from 'pinia'

// Fonction utilitaire pour calculer le prix promotionnel
const calculatePromoPrice = (product: any): { originalPrice: number; promoPrice: number; promotion: any | null } => {
  const originalPrice = typeof product.price === 'string' ? parseFloat(product.price) : product.price
  
  if (!product.promotions || product.promotions.length === 0) {
    return { originalPrice, promoPrice: originalPrice, promotion: null }
  }
  
  const now = new Date()
  const activePromo = product.promotions.find((p: any) => {
    const startDate = new Date(p.promotion.startDate)
    const endDate = new Date(p.promotion.endDate)
    return now >= startDate && now <= endDate && p.promotion.isActive
  })
  
  if (!activePromo) {
    return { originalPrice, promoPrice: originalPrice, promotion: null }
  }
  
  const promo = activePromo.promotion
  let promoPrice = originalPrice
  
  if (promo.type === 'PERCENTAGE') {
    promoPrice = originalPrice * (1 - promo.value / 100)
  } else if (promo.type === 'FIXED') {
    promoPrice = Math.max(0, originalPrice - promo.value)
  }
  
  return { originalPrice, promoPrice, promotion: promo }
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as any[],
    initialized: false,
  }),

  getters: {
    cartCount: (state) => {
      return state.items.reduce((total, item) => total + (item.quantity || 1), 0)
    },
    cartItems: (state) => state.items,
    cartTotalHT: (state) => {
      return state.items.reduce((total, item) => {
        // Utiliser le prix promotionnel s'il existe, sinon le prix normal
        const itemPrice = item.promoPrice !== undefined ? item.promoPrice : item.price
        return total + (itemPrice * item.quantity)
      }, 0)
    },
    cartTotalTTC: (state) => {
      // Total TTC = Total HT (pas de TVA)
      return state.items.reduce((total, item) => {
        // Utiliser le prix promotionnel s'il existe, sinon le prix normal
        const itemPrice = item.promoPrice !== undefined ? item.promoPrice : item.price
        return total + (itemPrice * item.quantity)
      }, 0)
    },
  },

  actions: {
    loadCart() {
      if (process.client && !this.initialized) {
        const stored = localStorage.getItem('cart')
        if (stored) {
          try {
            const items = JSON.parse(stored)
            // Recalculer les promotions pour chaque produit au chargement
            this.items = items.map((item: any) => {
              if (item.product) {
                const { originalPrice, promoPrice, promotion } = calculatePromoPrice(item.product)
                return {
                  ...item,
                  originalPrice: originalPrice,
                  promoPrice: promoPrice,
                  promotion: promotion,
                  // S'assurer que les customisations choisies sont disponibles à la racine de l'item
                  selectedCustomizations:
                    item.selectedCustomizations ||
                    item.product?.selectedCustomizations ||
                    undefined,
                  price: originalPrice, // Garder le prix original pour compatibilité
                }
              }
              return item
            })
          } catch (e) {
            this.items = []
          }
        }
        this.initialized = true
      }
    },

    saveCart() {
      if (process.client) {
        localStorage.setItem('cart', JSON.stringify(this.items))
      }
    },

    addToCart(product: any, quantity: number = 1) {
      const existingItemIndex = this.items.findIndex(item => item.productId === product.id)
      const selectedCustomizations =
        product && product.selectedCustomizations && typeof product.selectedCustomizations === 'object'
          ? product.selectedCustomizations
          : undefined
      
      // Calculer le prix promotionnel
      const { originalPrice, promoPrice, promotion } = calculatePromoPrice(product)
      
      if (existingItemIndex >= 0) {
        // Produit déjà dans le panier, augmenter la quantité
        this.items[existingItemIndex].quantity += quantity
        // Mettre à jour les prix promotionnels au cas où la promotion a changé
        this.items[existingItemIndex].originalPrice = originalPrice
        this.items[existingItemIndex].promoPrice = promoPrice
        this.items[existingItemIndex].promotion = promotion
      } else {
        // Nouveau produit
        this.items.push({
          productId: product.id,
          product: product,
          selectedCustomizations,
          quantity: quantity,
          price: originalPrice, // Prix original
          originalPrice: originalPrice,
          promoPrice: promoPrice, // Prix promotionnel
          promotion: promotion, // Informations de la promotion
          name: product.name,
          image: product.images?.[0]?.url || product.images?.[0] || product.image
        })
      }
      
      this.saveCart()
      return true
    },

    removeFromCart(productId: number) {
      this.items = this.items.filter(item => item.productId !== productId)
      this.saveCart()
    },

    updateQuantity(productId: number, quantity: number) {
      const item = this.items.find(item => item.productId === productId)
      if (item) {
        if (quantity <= 0) {
          this.removeFromCart(productId)
        } else {
          item.quantity = quantity
          this.saveCart()
        }
      }
    },

    clearCart() {
      this.items = []
      this.saveCart()
      if (process.client) {
        sessionStorage.removeItem('cart-share-token')
      }
    },

    /**
     * Charge le panier depuis un partage (remplace le contenu actuel)
     * @param items - Les items du panier partagé
     * @param shareToken - Optionnel, pour le passer lors du checkout
     */
    loadFromShare(items: any[], shareToken?: string) {
      if (!items || !Array.isArray(items) || items.length === 0) return

      const mapped = items.map((item: any) => ({
        productId: item.productId,
        product: item.product || null,
        quantity: Number(item.quantity) || 1,
        price: Number(item.price ?? item.originalPrice ?? item.promoPrice) || 0,
        originalPrice: Number(item.originalPrice ?? item.price) || 0,
        promoPrice: Number(item.promoPrice ?? item.price) || 0,
        promotion: item.promotion || null,
        selectedCustomizations: item.selectedCustomizations || undefined,
        name: item.name || '',
        image: item.image || item.product?.images?.[0]?.url || item.product?.images?.[0] || null,
      }))
      this.items = mapped
      this.initialized = false // permet à loadCart() de relire depuis localStorage sur la page panier
      this.saveCart()
      if (process.client && shareToken) {
        sessionStorage.setItem('cart-share-token', shareToken)
      }
    },
  },
})

