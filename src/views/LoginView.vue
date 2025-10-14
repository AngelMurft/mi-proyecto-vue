<template>
  <div class="login-container">
    <div class="login-box">
      <h2>Iniciar Sesión</h2>
      <form @submit.prevent="handleLogin">
        <div class="input-group">
          <label for="email">Correo Electrónico</label>
          <input type="email" id="email" v-model="email" required>
        </div>
        <div class="input-group">
          <label for="password">Contraseña</label>
          <input type="password" id="password" v-model="password" required>
        </div>
        <button type="submit" class="btn-login">Iniciar Sesión</button>
      </form>
      <div class="login-footer">
        <p>¿No tienes una cuenta? <router-link to="/registro">Regístrate</router-link></p>
        <a href="#">¿Olvidaste tu contraseña?</a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const router = useRouter()

const handleLogin = () => {
  // Basic login logic simulation
  if (email.value && password.value) {
    alert('¡Inicio de sesión exitoso (simulado)!')
    router.push('/')
  } else {
    alert('Por favor, ingresa correo y contraseña.')
  }
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 60px 20px;
  background-color: #f9f9f9;
}
.login-box {
  width: 100%;
  max-width: 420px;
  padding: 40px;
  background-color: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 6px 20px rgba(0,0,0,0.08);
}
h2 {
  text-align: center;
  margin-bottom: 30px;
  font-weight: 700;
  color: var(--primary-color);
}
.input-group {
  margin-bottom: 20px;
}
.input-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #555;
}
.input-group input {
  width: 100%;
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.3s;
}
.input-group input:focus {
  outline: none;
  border-color: var(--accent-color);
}
.btn-login {
  width: 100%;
  padding: 12px;
  background-color: var(--accent-color);
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s;
}
.btn-login:hover {
  background-color: #2980b9;
}
.login-footer {
  margin-top: 25px;
  text-align: center;
  font-size: 0.9rem;
}
.login-footer p {
  margin-bottom: 10px;
}
.login-footer a {
  color: var(--accent-color);
  text-decoration: underline;
}
</style>