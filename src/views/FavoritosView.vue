<template>
  <div class="container">
    <section class="favorites-page">
      <h2>Mis Favoritos</h2>
      <div v-if="favoriteProducts.length > 0" class="product-grid">
        <ProductCard v-for="product in favoriteProducts" :key="product.id" :product="product" />
      </div>
      <div v-else class="no-favorites">
        <p>No tienes productos guardados en tus favoritos.</p>
        <router-link to="/" class="btn-primary">Descubrir productos</router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAppStore } from '@/stores/appStore'
import ProductCard from '@/components/ProductCard.vue'

const store = useAppStore()

const favoriteProducts = computed(() => {
  return store.products.filter(p => store.favorites.includes(p.id))
})
</script>

<style scoped>
.container {
  padding-top: 20px;
  padding-bottom: 40px;
}
.favorites-page h2 {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 30px;
}

.no-favorites {
  text-align: center;
  padding: 60px 20px;
  border: 2px dashed var(--border-color);
  border-radius: 8px;
  background-color: #f9f9f9;
}
.no-favorites p {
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
  transition: background-color 0.3s;
}
.btn-primary:hover {
  background-color: #2980b9;
}
</style>