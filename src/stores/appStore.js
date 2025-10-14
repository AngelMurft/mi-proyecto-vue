
import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', {
  state: () => ({
    slides: [
        { img: '/assets/Banner1.png', title: 'Grandes Ofertas', description: 'Todo para tu oficina.', link: '#' },
        { img: '/assets/Banner2.png', title: 'Nuevos Productos', description: 'Lo último en tecnología y papelería.', link: '#' },
    ],
    categories: [
        { name: 'Electrónicos', icon: '/assets/icons/electronicos.png' },
        { name: 'Oficina', icon: '/assets/icons/oficina.png' },
        { name: 'Papelería', icon: '/assets/icons/papeleria.png' },
    ],
    products: [
        { id: 'P1001', name: 'Caja Mapita 12 Piezas', price: 39.60, img: '/assets/products/caja mapita 12 piezas 39.60.webp', category: 'Papelería', code: 'SKU-001', description: 'Caja con 12 lápices de colores de madera, ideales para uso escolar y artístico.' },
        { id: 'P1002', name: 'Corrector en Cinta', price: 22.00, img: '/assets/products/corrector 22.webp', category: 'Papelería', code: 'SKU-002', description: 'Corrector en cinta de fácil aplicación, no requiere tiempo de secado.' },
        { id: 'P1003', name: 'Folder Cartulina (25 pzs)', price: 59.10, img: '/assets/products/folder cartulina tamaño carta con 25 59.10.webp', category: 'Papelería', code: 'SKU-003', description: 'Paquete de 25 folders de cartulina en tamaño carta, colores surtidos.' },
        { id: 'P1004', name: 'Grapas de Repuesto Estándar', price: 15.00, img: '/assets/products/grapas.webp', category: 'Oficina', code: 'SKU-004', description: 'Caja con 5000 grapas estándar para engrapadoras de oficina.' },
        { id: 'P1005', name: 'Lapicero Pinto Fino Azul (12 pzs)', price: 57.20, img: '/assets/products/lapicero pinto fino azul caja 12 piezas 57.20.webp', category: 'Papelería', code: 'SKU-005', description: 'Caja con 12 lapiceros de punto fino y tinta color azul, escritura suave.' },
        { id: 'P1006', name: 'Lapicero Pinto Fino Negro (12 pzs)', price: 57.20, img: '/assets/products/lapicero pinto fino negro caja 12 piezas 57.20.webp', category: 'Papelería', code: 'SKU-006', description: 'Caja con 12 lapiceros de punto fino y tinta color negro, escritura suave.' },
        { id: 'P1007', name: 'Laptop DELL Inspiron 3515', price: 9400.00, img: '/assets/products/Laptop DELL Inspiron 3515 AMD Ryzen 5 3450U de 15.6 Windows 11 9400.webp', category: 'Electrónicos', code: 'SKU-007', description: 'Laptop de 15.6 pulgadas con procesador AMD Ryzen 5, 8GB de RAM y 256GB SSD.' },
        { id: 'P1008', name: 'Libreta Espiral Estrella (100 hojas)', price: 17.80, img: '/assets/products/libreta espiral 100 hojas estrella 17.80.webp', category: 'Papelería', code: 'SKU-008', description: 'Libreta profesional de 100 hojas de raya con espiral metálico.' },
        { id: 'P1009', name: 'Marcador Permanente Sharpie', price: 23.40, img: '/assets/products/marcador permanente sharpie 23.40.webp', category: 'Papelería', code: 'SKU-009', description: 'Marcador permanente de punto fino, ideal para marcar sobre diversas superficies.' },
        { id: 'P1010', name: 'Memoria 64GB Kingston', price: 86.27, img: '/assets/products/memoria 64gb kingston 86.27.webp', category: 'Electrónicos', code: 'SKU-010', description: 'Memoria USB 3.2 de 64GB de almacenamiento, marca Kingston.' },
        { id: 'P1011', name: 'Notas Adhesivas 5cm (400 hojas)', price: 25.50, img: '/assets/products/notas adesivas 5cm 400hojas 25.5.webp', category: 'Oficina', code: 'SKU-011', description: 'Paquete de notas adhesivas tipo post-it de 5x5 cm con 400 hojas.' },
        { id: 'P1012', name: 'Paquete Papel Tamaño Carta (500 hojas)', price: 94.20, img: '/assets/products/paquete tamaño carta 94.20.webp', category: 'Papelería', code: 'SKU-012', description: 'Paquete de 500 hojas de papel bond de alta blancura, tamaño carta.' },
        { id: 'P1013', name: 'Ratón Inalámbrico Techzone', price: 118.77, img: '/assets/products/raton inalambrico techzone 118.77.webp', category: 'Electrónicos', code: 'SKU-013', description: 'Mouse óptico inalámbrico con receptor USB, diseño ergonómico.' },
        { id: 'P1014', name: 'Silla Gamer Ergonómica Dragón', price: 2800.00, img: '/assets/products/Silla Gamer Ergonómica Negro Reclinable hasta 150 kg Dragon NE- 462N 2800.jpeg', category: 'Oficina', code: 'SKU-014', description: 'Silla ergonómica para gaming u oficina, reclinable y con soporte lumbar.' },
        { id: 'P1015', name: 'Teclado y Mouse Inalámbrico Nextep', price: 347.00, img: '/assets/products/Teclado y Mouse Inalámbrico USB Negro Nextep NE-415 347.jpeg', category: 'Electrónicos', code: 'SKU-015', description: 'Combo de teclado y mouse inalámbrico con conexión USB.' },
    ],
    brands: [
        { name: 'Marca A', logo: 'https://via.placeholder.com/150x60/cccccc/000?text=BIC' },
        { name: 'Marca B', logo: 'https://via.placeholder.com/150x60/cccccc/000?text=Scribe' },
        { name: 'Marca C', logo: 'https://via.placeholder.com/150x60/cccccc/000?text=HP' },
        { name: 'Marca D', logo: 'https://via.placeholder.com/150x60/cccccc/000?text=DELL' },
        { name: 'Marca E', logo: 'https://via.placeholder.com/150x60/cccccc/000?text=Kingston' },
        { name: 'Marca F', logo: 'https://via.placeholder.com/150x60/cccccc/000?text=Sharpie' },
    ],
    cart: [],
    favorites: [],
    topProductsTab: 'top-ventas'
  }),
  getters: {
    cartCount: (state) => state.cart.reduce((sum, item) => sum + item.quantity, 0),
    favoritesCount: (state) => state.favorites.length,
    featuredProducts: (state) => state.products.slice(0, 8),
    topSalesProducts: (state) => state.products.slice(8, 12),
    newArrivalsProducts: (state) => state.products.slice(12, 15),
    popularProducts: (state) => state.products.slice(5, 9),
    isFavorite: (state) => (productId) => state.favorites.includes(productId),
  },
  actions: {
    loadCart() {
      if (typeof localStorage !== 'undefined') {
        this.cart = JSON.parse(localStorage.getItem('cart')) || [];
      }
    },
    loadFavorites() {
      if (typeof localStorage !== 'undefined') {
        this.favorites = JSON.parse(localStorage.getItem('favorites')) || [];
      }
    },
    saveCart() {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('cart', JSON.stringify(this.cart));
      }
    },
    saveFavorites() {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('favorites', JSON.stringify(this.favorites));
      }
    },
    addToCart(productId, quantity = 1) {
        const existingItem = this.cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.cart.push({ id: productId, quantity });
        }
        this.saveCart();
    },
    toggleFavorite(productId) {
        const favIndex = this.favorites.indexOf(productId);
        if (favIndex > -1) {
            this.favorites.splice(favIndex, 1);
        } else {
            this.favorites.push(productId);
        }
        this.saveFavorites();
    },
    setTopProductsTab(tabName) {
        this.topProductsTab = tabName;
    }
  }
})
