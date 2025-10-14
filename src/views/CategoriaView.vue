<template>
  <div class="container">
    <h1 class="category-title">Categoría: {{ categoryName }}</h1>
    <div v-if="categoryProducts.length > 0" class="product-grid">
      <ProductCard v-for="product in categoryProducts" :key="product.id" :product="product" />
    </div>
    <div v-else class="no-products">
      <p>No se encontraron productos en esta categoría.</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/stores/appStore'
import ProductCard from '@/components/ProductCard.vue'

const route = useRoute()
const store = useAppStore()

const categoryName = computed(() => {
  const name = route.params.name || ''
  // Capitalize first letter
  return name.charAt(0).toUpperCase() + name.slice(1)
})

const categoryProducts = computed(() => {
  const categoryParam = (route.params.name || '').toLowerCase();
  return store.products.filter(p => p.category.toLowerCase() === categoryParam)
})
</script>

<style scoped>
.container {
  padding-top: 20px;
  padding-bottom: 40px;
}
.category-title {
  text-align: left;
  font-size: 2.2rem;
  margin-bottom: 30px;
  border-bottom: 2px solid var(--secondary-color);
  padding-bottom: 10px;
}

.no-products {
  text-align: center;
  padding: 60px 0;
  font-size: 1.2rem;
  color: #777;
}
</style>