<template>
  <div class="container">
    <div v-if="product" class="product-detail-container">
      <div class="product-detail-image">
        <img :src="product.img" :alt="product.name">
      </div>
      <div class="product-detail-info">
        <h1>{{ product.name }}</h1>
        <p class="product-code">Código: {{ product.code }}</p>
        <div class="product-price">$ {{ product.price.toFixed(2) }}</div>
        <p class="product-description">{{ product.description }}</p>
        <div class="product-controls">
          <button @click="quantity > 1 ? quantity-- : null">-</button>
          <span class="quantity">{{ quantity }}</span>
          <button @click="quantity++">+</button>
        </div>
        <button class="buy-button" @click="handleAddToCart">Añadir al carrito</button>
      </div>
    </div>
    <div v-else class="product-not-found">
      <h2>Producto no encontrado</h2>
      <p>El producto que buscas no existe o no está disponible.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/stores/appStore'

const route = useRoute()
const store = useAppStore()
const quantity = ref(1)

// Use a computed property to reactively find the product
const product = computed(() => {
  return store.products.find(p => p.id === route.params.id)
})

const handleAddToCart = () => {
  if (product.value) {
    store.addToCart(product.value.id, quantity.value)
    alert(`${product.value.name} ha sido añadido al carrito.`)
  }
}
</script>

<style scoped>
.container {
  padding-top: 20px;
  padding-bottom: 40px;
}
.product-detail-container {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 50px;
  margin-top: 40px;
}
.product-detail-image img {
  width: 100%;
  border: 1px solid var(--border-color);
  border-radius: 8px;
}
.product-detail-info h1 {
  font-size: 2.5rem;
  margin-bottom: 10px;
  font-weight: 700;
}
.product-detail-info .product-code {
  color: #777;
  margin-bottom: 20px;
  font-size: 0.9rem;
}
.product-detail-info .product-price {
  font-size: 2.2rem;
  font-weight: bold;
  color: var(--primary-color);
  margin-bottom: 20px;
}
.product-detail-info .product-description {
  margin-bottom: 30px;
  line-height: 1.7;
}
.product-detail-info .product-controls {
  margin-bottom: 25px;
  display: flex;
  align-items: center;
}
.product-controls button {
    width: 35px;
    height: 35px;
    border: 1px solid var(--border-color);
    background: var(--secondary-color);
    cursor: pointer;
    font-size: 1.2rem;
    border-radius: 4px;
}
.product-controls .quantity {
    width: 50px;
    text-align: center;
    font-weight: bold;
    font-size: 1.2rem;
}
.buy-button {
    padding: 15px 25px;
    background-color: var(--accent-color);
    color: var(--white-color);
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-weight: bold;
    font-size: 1.1rem;
    transition: background-color 0.3s;
}
.buy-button:hover {
    background-color: #2980b9;
}
.product-not-found {
  text-align: center;
  padding: 80px 0;
}
@media (max-width: 992px) {
  .product-detail-container {
    grid-template-columns: 1fr;
    gap: 30px;
  }
  .product-detail-info h1 {
    font-size: 2rem;
  }
  .product-detail-info .product-price {
    font-size: 1.8rem;
  }
}
</style>