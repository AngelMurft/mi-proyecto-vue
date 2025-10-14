<template>
  <div class="container">
    <section class="cart-page">
      <h2>Mi Carrito</h2>
      <div v-if="cartItems.length > 0" class="cart-layout">
        <div class="cart-items-list">
          <div v-for="item in cartItems" :key="item.id" class="cart-item">
            <img :src="item.img" :alt="item.name">
            <div class="item-info">
              <h4>{{ item.name }}</h4>
              <p class="item-price">$ {{ item.price.toFixed(2) }}</p>
            </div>
            <div class="item-controls">
              <button @click="updateQuantity(item.id, item.quantity - 1)">-</button>
              <span class="quantity">{{ item.quantity }}</span>
              <button @click="updateQuantity(item.id, item.quantity + 1)">+</button>
            </div>
            <p class="item-total">$ {{ (item.price * item.quantity).toFixed(2) }}</p>
            <button class="remove-item" @click="removeFromCart(item.id)" title="Eliminar producto">&times;</button>
          </div>
        </div>
        
        <div class="cart-summary">
          <div class="summary-box">
            <h3>Resumen de Compra</h3>
            <p>Subtotal: <strong>$ {{ subtotal.toFixed(2) }}</strong></p>
            <p>Envío: <strong>{{ shippingCost > 0 ? '$ ' + shippingCost.toFixed(2) : 'GRATIS' }}</strong></p>
            <h4 class="final-total">Total: <strong>$ {{ finalTotal.toFixed(2) }}</strong></h4>
            <router-link to="/checkout" class="checkout-button">Finalizar Compra</router-link>
          </div>
        </div>
      </div>
      <div v-else class="empty-cart">
        <p>Tu carrito está vacío.</p>
        <router-link to="/" class="btn-primary">¡Empieza a comprar!</router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAppStore } from '@/stores/appStore'

const store = useAppStore()

const shippingThreshold = 500 // Example threshold
const shippingRate = 80      // Example rate

const cartItems = computed(() => {
  return store.cart.map(cartItem => {
    const product = store.products.find(p => p.id === cartItem.id)
    return { ...product, ...cartItem }
  }).filter(item => item.name); // Filter out items that couldn't be found
})

const subtotal = computed(() => {
  return cartItems.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
})

const shippingCost = computed(() => {
  if (subtotal.value === 0) return 0;
  return subtotal.value > shippingThreshold ? 0 : shippingRate
})

const finalTotal = computed(() => {
  return subtotal.value + shippingCost.value
})

const updateQuantity = (productId, newQuantity) => {
  const item = store.cart.find(item => item.id === productId)
  if (item) {
    if (newQuantity <= 0) {
      removeFromCart(productId)
    } else {
      item.quantity = newQuantity
      store.saveCart() // Assumes saveCart action exists in store
    }
  }
}

const removeFromCart = (productId) => {
  const itemIndex = store.cart.findIndex(item => item.id === productId);
  if (itemIndex > -1) {
    store.cart.splice(itemIndex, 1);
    store.saveCart();
  }
}
</script>

<style scoped>
.container {
  padding-top: 20px;
  padding-bottom: 40px;
}
.cart-page h2 {
  font-size: 2.5rem;
  margin-bottom: 30px;
}
.cart-layout {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 30px;
}
.cart-item {
  display: grid;
  grid-template-columns: 80px 1fr auto auto auto;
  align-items: center;
  gap: 15px;
  border-bottom: 1px solid var(--border-color);
  padding: 15px 0;
}
.cart-item img {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
}
.item-info h4 {
  margin: 0;
  font-size: 1rem;
}
.item-price {
  color: #555;
  font-size: 0.9rem;
}
.item-controls {
  display: flex;
  align-items: center;
}
.item-controls button {
  width: 30px;
  height: 30px;
  cursor: pointer;
  border: 1px solid var(--border-color);
  background-color: var(--secondary-color);
}
.item-controls .quantity {
  padding: 0 12px;
  font-weight: bold;
}
.item-total {
  font-weight: bold;
  width: 100px;
  text-align: right;
}
.remove-item {
  background: none;
  border: none;
  font-size: 1.8rem;
  font-weight: bold;
  color: #e74c3c;
  cursor: pointer;
  line-height: 1;
}
.summary-box {
  border: 1px solid var(--border-color);
  padding: 25px;
  border-radius: 8px;
  position: sticky;
  top: 140px; /* Adjust based on header height */
}
.summary-box h3 {
  margin-bottom: 20px;
  font-size: 1.5rem;
}
.summary-box p, .summary-box h4 {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
  font-size: 1.1rem;
}
.summary-box .final-total {
  margin-top: 20px;
  border-top: 2px solid var(--primary-color);
  padding-top: 15px;
  font-size: 1.4rem;
}
.checkout-button {
  display: block;
  text-align: center;
  width: 100%;
  padding: 15px;
  background: #27ae60;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 1.2rem;
  cursor: pointer;
  margin-top: 20px;
  text-decoration: none;
  font-weight: bold;
}
.empty-cart {
  text-align: center;
  padding: 60px 20px;
  border: 2px dashed var(--border-color);
  border-radius: 8px;
  background-color: #f9f9f9;
}
.empty-cart p {
  font-size: 1.2rem;
  color: #777;
  margin-bottom: 20px;
}
.btn-primary {
  display: inline-block;
  padding: 12px 25px;
  background-color: var(--accent-color);
  color: white;
  border-radius: 5px;
  text-decoration: none;
  font-weight: bold;
}

@media (max-width: 992px) {
  .cart-layout {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 576px) {
  .cart-item {
    grid-template-columns: 60px 1fr auto;
    grid-template-rows: auto auto;
    gap: 10px 15px;
  }
  .cart-item img { grid-row: 1 / 3; }
  .item-info { grid-column: 2 / 4; }
  .item-controls { grid-row: 2; grid-column: 2; }
  .item-total { grid-row: 2; grid-column: 3; }
  .remove-item { grid-row: 1; grid-column: 4; }
}
</style>