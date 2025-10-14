import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import ProductoView from '../views/ProductoView.vue'
import CategoriaView from '../views/CategoriaView.vue'
import FavoritosView from '../views/FavoritosView.vue'
import CarritoView from '../views/CarritoView.vue'
import CheckoutView from '../views/CheckoutView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView
    },
    {
      path: '/registro',
      name: 'registro',
      // Placeholder for registration page
      component: { template: '<div class="container"><h2>Página de Registro (En construcción)</h2></div>' }
    },
    {
      path: '/favoritos',
      name: 'favoritos',
      component: FavoritosView
    },
    {
      path: '/carrito',
      name: 'carrito',
      component: CarritoView
    },
    {
      path: '/checkout',
      name: 'checkout',
      component: CheckoutView
    },
    {
      path: '/categoria/:name',
      name: 'categoria',
      component: CategoriaView,
      props: true
    },
    {
      path: '/producto/:id',
      name: 'product',
      component: ProductoView,
      props: true
    }
  ]
})

export default router