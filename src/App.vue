<template>
  <div id="app">
    <header class="main-header">
      <div class="header-top">
        <div class="container">
          <a href="#">Sucursales</a>
          <a href="#">Mayoreo</a>
          <a href="#">Facturación</a>
          <a href="#">Empresas</a>
        </div>
      </div>
      <div class="header-main">
        <div class="container">
          <div class="header-logo">
            <router-link to="/"><img :src="logoUrl" alt="Logo" style="height: 40px; vertical-align: middle;"></router-link>
          </div>
          <div class="header-search">
            <input type="text" placeholder="Buscar productos...">
            <button><i class="fas fa-search"></i></button>
          </div>
          <div class="header-icons">
            <router-link to="/login" aria-label="Mi cuenta"><i class="fas fa-user"></i></router-link>
            <router-link to="/favoritos" aria-label="Mis favoritos" class="favorites-icon">
              <i class="fas fa-heart"></i>
              <span class="count">{{ store.favoritesCount }}</span>
            </router-link>
            <router-link to="/carrito" aria-label="Carrito de compras" class="cart-icon">
              <i class="fas fa-shopping-cart"></i>
              <span class="count">{{ store.cartCount }}</span>
            </router-link>
          </div>
        </div>
      </div>
      <nav class="main-nav">
        <div class="container">
          <a href="#">Departamentos</a>
          <a href="#">Ofertas</a>
        </div>
      </nav>
    </header>

    <main>
      <RouterView />
    </main>

    <footer class="main-footer">
        <div class="container">
            <div class="footer-main">
                <div class="footer-links">
                    <h4>Sobre Nosotros</h4>
                    <a href="#">Nuestra Historia</a>
                    <a href="#">Misión y Visión</a>
                </div>
                <div class="footer-links">
                    <h4>Atención al Cliente</h4>
                    <a href="#">Preguntas Frecuentes</a>
                    <a href="#">Envíos y Devoluciones</a>
                    <a href="#">Contacto</a>
                </div>
                <div class="footer-newsletter">
                    <h4>Suscríbete</h4>
                    <p>Recibe ofertas y novedades en tu correo.</p>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2025 Papeleria Zona Desconocida.</p>
            </div>
        </div>
    </footer>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import { useAppStore } from '@/stores/appStore'

const store = useAppStore()
const logoUrl = '/assets/icons/logo.png' // Workaround for Vite asset issue

onMounted(() => {
  store.loadCart()
  store.loadFavorites()
})
</script>

<style>
/* Global Styles from styles.css */
:root {
    --primary-color: #2c3e50; /* Dark Charcoal for text */
    --secondary-color: #ecf0f1; /* Light Gray for backgrounds */
    --accent-color: #3498db;    /* Professional Blue */
    --text-color: #34495e;      /* Slightly lighter text */
    --border-color: #bdc3c7;    /* Muted Silver */
    --white-color: #ffffff;
    --discount-color: #27ae60;  /* Green for discounts */
    --heart-color: #e74c3c;     /* Red for favorites */
}

*, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    background-color: var(--white-color);
    color: var(--text-color);
    line-height: 1.6;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}

a {
    text-decoration: none;
    color: var(--primary-color);
}

main {
    padding-top: 20px;
    padding-bottom: 40px;
}

section {
    margin-bottom: 40px;
}

h2 {
    text-align: center;
    margin-bottom: 30px;
    font-size: 2rem;
    font-weight: 600;
}

/* Header */
.main-header {
    position: sticky;
    top: 0;
    z-index: 1000;
    background-color: var(--white-color);
    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    width: 100%;
}

.header-top {
    background-color: var(--secondary-color);
    font-size: 0.8rem;
    padding: 5px 0;
}

.header-top .container {
    display: flex;
    justify-content: flex-end;
    gap: 20px;
}

.header-main {
    padding: 15px 0;
    border-bottom: 1px solid var(--border-color);
}

.header-main .container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
}

.header-logo a {
    font-size: 1.8rem;
    font-weight: bold;
    color: var(--primary-color);
}

.header-search {
    flex-grow: 1;
    display: flex;
    max-width: 500px;
}

.header-search input {
    width: 100%;
    padding: 10px;
    border: 1px solid var(--border-color);
    border-right: none;
    border-radius: 5px 0 0 5px;
    outline: none;
}

.header-search button {
    padding: 10px 15px;
    border: 1px solid var(--accent-color);
    background-color: var(--accent-color);
    color: var(--white-color);
    cursor: pointer;
    border-radius: 0 5px 5px 0;
}

.header-icons {
    display: flex;
    align-items: center;
    gap: 25px;
}

.header-icons a {
    font-size: 1.4rem;
    color: var(--primary-color);
    position: relative;
}

.header-icons .count {
    position: absolute;
    top: -8px;
    right: -12px;
    background-color: var(--accent-color);
    color: var(--white-color);
    font-size: 0.7rem;
    font-weight: bold;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
}

.main-nav {
    background-color: var(--white-color);
    border-bottom: 1px solid var(--border-color);
}

.main-nav .container {
    display: flex;
    gap: 30px;
}

.main-nav a {
    padding: 15px 0;
    font-weight: 600;
    text-transform: uppercase;
    font-size: 0.9rem;
}

/* Footer */
.main-footer {
    background-color: var(--primary-color);
    color: var(--secondary-color);
    padding: 40px 0 20px;
}

.footer-main {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 30px;
    padding-bottom: 30px;
    border-bottom: 1px solid #444;
}

.footer-links h4, .footer-newsletter h4 {
    margin-bottom: 15px;
    text-transform: uppercase;
    font-size: 1rem;
}

.footer-links a {
    display: block;
    margin-bottom: 8px;
    color: var(--secondary-color);
    font-size: 0.9rem;
}

.footer-bottom {
    padding-top: 20px;
    text-align: center;
    font-size: 0.9rem;
}

/* General Grid */
.product-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 20px;
}

/* --- Responsive --- */
@media (max-width: 768px) {
    .header-main .container {
        flex-wrap: wrap;
        justify-content: center;
    }
    .header-search {
        order: 3;
        width: 100%;
        max-width: 100%;
        margin-top: 10px;
    }
    .main-nav .container {
        justify-content: center;
    }
    .footer-main {
        grid-template-columns: 1fr;
        text-align: center;
    }
    .footer-bottom {
        flex-direction: column;
        gap: 15px;
    }
}

@media (max-width: 576px) {
    h2 {
        font-size: 1.8rem;
    }
    .header-top {
        display: none;
    }
    .header-icons {
        gap: 20px;
    }
    .header-icons a {
        font-size: 1.3rem;
    }
    .product-grid {
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    }
}
</style>