<template>
  <div class="product-card">
    <router-link :to="'/product/' + product.id">
      <img :src="product.img" :alt="product.name" class="product-image">
    </router-link>
    <button class="favorite-button" :class="{ active: store.isFavorite(product.id) }" @click="store.toggleFavorite(product.id)">
      <i class="fas fa-heart"></i>
    </button>
    <div class="product-info">
      <router-link :to="'/product/' + product.id">
        <h3 class="product-name">{{ product.name }}</h3>
      </router-link>
      <p class="product-code">{{ product.code }}</p>
      <div class="product-price">$ {{ product.price.toFixed(2) }}</div>
      <div class="product-controls">
        <button @click="quantity > 1 ? quantity-- : null">-</button>
        <span class="quantity">{{ quantity }}</span>
        <button @click="quantity++">+</button>
      </div>
      <button class="buy-button" @click="handleAddToCart">Comprar</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAppStore } from '@/stores/appStore'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const store = useAppStore()
const quantity = ref(1)

const handleAddToCart = () => {
  store.addToCart(props.product.id, quantity.value)
  alert(`${props.product.name} añadido al carrito!`)
}
</script>

<style scoped>
.product-card {
    border: 1px solid #bdc3c7;
    border-radius: 5px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    position: relative;
    transition: box-shadow 0.3s;
}

.product-card:hover {
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

a {
    text-decoration: none;
    color: inherit;
}

.product-image {
    width: 100%;
    height: 200px;
    object-fit: cover;
}

.product-info {
    padding: 15px;
    flex-grow: 1;
    display: flex;
    flex-direction: column;
}

.product-name {
    font-size: 1rem;
    font-weight: 600;
    margin-bottom: 5px;
}

.product-code {
    font-size: 0.8rem;
    color: #777;
    margin-bottom: 10px;
}

.product-price {
    font-size: 1.2rem;
    font-weight: bold;
    color: #2c3e50;
    margin-bottom: 10px;
}

.product-controls {
    display: flex;
    align-items: center;
    margin-bottom: 15px;
}

.product-controls button {
    width: 30px;
    height: 30px;
    border: 1px solid #bdc3c7;
    background: #ecf0f1;
    cursor: pointer;
    border-radius: 4px;
}

.product-controls .quantity {
    width: 40px;
    text-align: center;
    font-weight: bold;
}

.buy-button {
    width: 100%;
    padding: 10px;
    background-color: #3498db;
    color: #ffffff;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-weight: bold;
    margin-top: auto;
    transition: background-color 0.3s;
}

.buy-button:hover {
    background-color: #2980b9;
}

.favorite-button {
    position: absolute;
    top: 10px;
    right: 10px;
    background: none;
    border: none;
    font-size: 1.5rem;
    color: #ccc;
    cursor: pointer;
    transition: color 0.3s;
}

.favorite-button.active {
    color: #e74c3c;
}
</style>