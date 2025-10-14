<template>
  <div class="container">
    <h2 class="page-title">Finalizar Compra</h2>
    <div v-if="store.cart.length > 0" class="checkout-container">
      <div class="checkout-form">
        <form @submit.prevent="submitOrder">
          <h3>Datos de Envío</h3>
          <div class="form-group">
            <label for="name">Nombre Completo</label>
            <input type="text" id="name" v-model="form.name" required>
          </div>
          <div class="form-group">
            <label for="address">Dirección</label>
            <input type="text" id="address" v-model="form.address" required>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="city">Ciudad</label>
              <input type="text" id="city" v-model="form.city" required>
            </div>
            <div class="form-group">
              <label for="postal-code">Código Postal</label>
              <input type="text" id="postal-code" v-model="form.postalCode" required>
            </div>
          </div>

          <h3 class="form-section-title">Datos Bancarios</h3>
          <div class="form-group">
            <label for="card-number">Número de Tarjeta</label>
            <input type="text" id="card-number" placeholder="0000 0000 0000 0000" v-model="form.cardNumber" required>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="expiry-date">Fecha de Vencimiento</label>
              <input type="text" id="expiry-date" placeholder="MM/AA" v-model="form.expiryDate" required>
            </div>
            <div class="form-group">
              <label for="cvv">CVV</label>
              <input type="text" id="cvv" placeholder="123" v-model="form.cvv" required>
            </div>
          </div>

          <button type="submit" class="submit-btn">Pagar y Realizar Pedido</button>
        </form>
      </div>
      <div class="order-summary">
        <h3>Resumen del Pedido</h3>
        <div class="summary-items-container">
          <div v-for="item in cartItems" :key="item.id" class="summary-item">
            <span>{{ item.name }} (x{{ item.quantity }})</span>
            <strong>$ {{ (item.price * item.quantity).toFixed(2) }}</strong>
          </div>
        </div>
        <div class="summary-total">
          <div class="summary-item"><span>Subtotal:</span><span>$ {{ subtotal.toFixed(2) }}</span></div>
          <div class="summary-item"><span>Envío:</span><span>{{ shippingCost > 0 ? '$ ' + shippingCost.toFixed(2) : 'GRATIS' }}</span></div>
          <div class="summary-item total"><span>Total:</span><span>$ {{ finalTotal.toFixed(2) }}</span></div>
        </div>
      </div>
    </div>
    <div v-else class="empty-checkout">
        <p>No hay nada que pagar. Tu carrito está vacío.</p>
        <router-link to="/" class="btn-primary">Volver a la tienda</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAppStore } from '@/stores/appStore'
import { useRouter } from 'vue-router'

const store = useAppStore()
const router = useRouter()

const form = ref({
  name: '',
  address: '',
  city: '',
  postalCode: '',
  cardNumber: '',
  expiryDate: '',
  cvv: ''
})

const shippingThreshold = 500
const shippingRate = 80

const cartItems = computed(() => store.cart.map(cartItem => {
    const product = store.products.find(p => p.id === cartItem.id)
    return { ...product, ...cartItem }
  }).filter(item => item.name))

const subtotal = computed(() => cartItems.value.reduce((sum, item) => sum + (item.price * item.quantity), 0))
const shippingCost = computed(() => (subtotal.value > 0 && subtotal.value <= shippingThreshold) ? shippingRate : 0)
const finalTotal = computed(() => subtotal.value + shippingCost.value)

onMounted(() => {
  if (store.cart.length === 0) {
    // Redirect to cart page if cart is empty, which will then show the empty message
    router.push('/carrito')
  }
})

const submitOrder = () => {
  console.log('Enviando pedido:', form.value)
  alert('¡Gracias por tu compra! Tu pedido ha sido realizado con éxito.')
  store.cart = []
  store.saveCart()
  router.push('/')
}
</script>

<style scoped>
.container { padding-top: 20px; padding-bottom: 40px; }
.page-title { font-size: 2.5rem; margin-bottom: 30px; }
.checkout-container { display: grid; grid-template-columns: 2fr 1fr; gap: 40px; }
.checkout-form { border: 1px solid var(--border-color); padding: 30px; border-radius: 8px; }
.checkout-form h3 { margin-bottom: 20px; border-bottom: 1px solid var(--border-color); padding-bottom: 10px; }
.form-section-title { margin-top: 30px; }
.form-group { margin-bottom: 20px; }
.form-group label { display: block; margin-bottom: 8px; font-weight: 600; }
.form-group input { width: 100%; padding: 12px; border: 1px solid var(--border-color); border-radius: 5px; font-size: 1rem; }
.form-row { display: flex; gap: 15px; }
.form-row .form-group { flex: 1; }
.submit-btn { width: 100%; margin-top: 20px; padding: 15px; background-color: #27ae60; color: white; border: none; font-size: 1.2rem; font-weight: bold; cursor: pointer; border-radius: 5px; }

.order-summary { border: 1px solid var(--border-color); padding: 30px; border-radius: 8px; background-color: #f9f9f9; align-self: flex-start; position: sticky; top: 140px; }
.order-summary h3 { margin-bottom: 20px; }
.summary-item { display: flex; justify-content: space-between; margin-bottom: 12px; font-size: 1rem; }
.summary-total { margin-top: 20px; padding-top: 15px; border-top: 2px solid var(--primary-color); }
.summary-total .total { font-size: 1.4rem; font-weight: bold; }

.empty-checkout { text-align: center; padding: 60px 0; }
.empty-checkout p { font-size: 1.2rem; margin-bottom: 20px; }

@media (max-width: 992px) { 
  .checkout-container { grid-template-columns: 1fr; } 
  .order-summary { grid-row: 1; margin-bottom: 30px; } 
}
</style>