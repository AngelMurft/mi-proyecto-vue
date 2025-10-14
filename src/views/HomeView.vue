<template>
  <div>
    <section class="main-carousel">
      <div class="carousel-container">
        <div v-for="slide in store.slides" :key="slide.title" class="carousel-slide">
          <img :src="slide.img" :alt="slide.title">
        </div>
      </div>
    </section>

    <section class="categories-grid">
      <div class="container">
        <h2>Categorías</h2>
        <div class="grid">
          <router-link v-for="category in store.categories" :key="category.name" :to="'/categoria/' + category.name.toLowerCase()" class="category-card">
            <img :src="category.icon" :alt="category.name" class="category-icon">
            <span>{{ category.name }}</span>
          </router-link>
        </div>
      </div>
    </section>

    <section class="featured-products">
      <div class="container">
        <h2>Los más buscados</h2>
        <div class="product-grid">
          <ProductCard v-for="product in store.featuredProducts" :key="product.id" :product="product" />
        </div>
      </div>
    </section>

    <section class="top-products">
      <div class="container">
        <h2>TOP de productos</h2>
        <div class="tabs">
          <button class="tab-link" :class="{ active: store.topProductsTab === 'top-ventas' }" @click="store.setTopProductsTab('top-ventas')">Top Ventas</button>
          <button class="tab-link" :class="{ active: store.topProductsTab === 'nuevos' }" @click="store.setTopProductsTab('nuevos')">Nuevos</button>
          <button class="tab-link" :class="{ active: store.topProductsTab === 'populares' }" @click="store.setTopProductsTab('populares')">Populares</button>
        </div>
        <div v-if="store.topProductsTab === 'top-ventas'" class="tab-content active">
          <div class="product-grid">
            <ProductCard v-for="product in store.topSalesProducts" :key="product.id" :product="product" />
          </div>
        </div>
        <div v-if="store.topProductsTab === 'nuevos'" class="tab-content active">
          <div class="product-grid">
            <ProductCard v-for="product in store.newArrivalsProducts" :key="product.id" :product="product" />
          </div>
        </div>
        <div v-if="store.topProductsTab === 'populares'" class="tab-content active">
          <div class="product-grid">
            <ProductCard v-for="product in store.popularProducts" :key="product.id" :product="product" />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useAppStore } from '@/stores/appStore'
import ProductCard from '@/components/ProductCard.vue'

const store = useAppStore()
</script>

<style scoped>
/* Carousel */
.main-carousel {
    position: relative;
    overflow: hidden;
    margin-bottom: 40px;
}

.carousel-container {
    display: flex;
    animation: slide 20s infinite;
    
}

.carousel-slide {
    min-width: 100%;
    position: relative;
}

.carousel-slide img {
    width: 100%;
    height: auto;
    display: block;
}

@keyframes slide {
    0% { transform: translateX(0%); }
    48% { transform: translateX(0%); }
    50% { transform: translateX(-100%); }
    98% { transform: translateX(-100%); }
    100% { transform: translateX(-200%); } /* Assuming more slides could be added */
}

/* Categories */
.categories-grid .grid {
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
}

.category-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    padding: 15px;
    border: 1px solid var(--border-color);
    border-radius: 5px;
    text-align: center;
    transition: box-shadow 0.3s, transform 0.3s;
}

.category-card:hover {
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    transform: translateY(-5px);
}

.category-card img.category-icon {
    width: 60px;
    height: 60px;
    object-fit: contain;
}

/* Tabs */
.tabs {
    display: flex;
    justify-content: center;
    margin-bottom: 20px;
    gap: 10px;
}

.tab-link {
    padding: 10px 20px;
    border: 1px solid var(--border-color);
    background: none;
    cursor: pointer;
    border-radius: 5px;
    font-size: 1rem;
    transition: background-color 0.3s, color 0.3s;
}

.tab-link.active {
    background-color: var(--accent-color);
    color: var(--white-color);
    border-color: var(--accent-color);
}

.tab-content {
    display: none;
}

.tab-content.active {
    display: block;
}
</style>