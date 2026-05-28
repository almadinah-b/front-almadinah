import { useCartStore } from '~/stores/cart'

export const useCart = () => {
  const cartStore = useCartStore()
  
  // Initialiser le panier au montage si ce n'est pas déjà fait
  if (process.client) {
    cartStore.loadCart()
  }

  return {
    cartItems: computed(() => cartStore.cartItems),
    cartCount: computed(() => cartStore.cartCount),
    cartTotalHT: computed(() => cartStore.cartTotalHT),
    cartTotalTTC: computed(() => cartStore.cartTotalTTC),
    addToCart: cartStore.addToCart.bind(cartStore),
    removeFromCart: cartStore.removeFromCart.bind(cartStore),
    updateQuantity: cartStore.updateQuantity.bind(cartStore),
    clearCart: cartStore.clearCart.bind(cartStore),
    loadCart: cartStore.loadCart.bind(cartStore),
    loadFromShare: cartStore.loadFromShare.bind(cartStore),
  }
}

