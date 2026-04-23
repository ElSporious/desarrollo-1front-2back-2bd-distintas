<template>
  <div class="usuarios-container">
    <h2>Gestión de Usuarios</h2>

    <form @submit.prevent="registrarUsuario" class="formulario">
      <div>
        <label>Nombre:</label>
        <input v-model="nuevoUsuario.nombre" type="text" required placeholder="Ej. Juan Perez" />
      </div>
      <div>
        <label>Email:</label>
        <input v-model="nuevoUsuario.email" type="email" required placeholder="juan@ejemplo.com" />
      </div>
      <button type="submit">Registrar Usuario</button>
    </form>

    <hr />

    <h3>Usuarios Registrados</h3>
    <ul v-if="usuarios.length > 0">
      <li v-for="usuario in usuarios" :key="usuario.id" class="usuario-item">
        <strong>{{ usuario.nombre }}</strong> <br />
        {{ usuario.email }}
      </li>
    </ul>
    <p v-else>No hay usuarios registrados</p>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios from 'axios'

// 1. Definimos la forma de los datos
interface Usuario {
  id?: number // Es opcional porque al crear uno nuevo aún no tiene ID
  nombre: string
  email: string
}

// 2. Estado reactivo
const usuarios = ref<Usuario[]>([])
const nuevoUsuario = ref<Usuario>({ nombre: '', email: '' })

// 3. Función para obtener los usuarios (GET a Express en el puerto 3000)
const cargarUsuarios = async () => {
  try {
    const respuesta = await axios.get<Usuario[]>('http://localhost:3000/api/usuarios')
    usuarios.value = respuesta.data
  } catch (error) {
    console.error('Error al cargar usuarios:', error)
  }
}

// 4. Función para enviar un nuevo usuario (POST a Express)
const registrarUsuario = async () => {
  try {
    await axios.post('http://localhost:3000/api/usuarios', nuevoUsuario.value)

    // Limpiar el formulario
    nuevoUsuario.value = { nombre: '', email: '' }

    // Volver a cargar la lista para ver el usuario recién agregado
    await cargarUsuarios()

    alert('¡Usuario registrado con éxito!')
  } catch (error) {
    console.error('Error al registrar usuario:', error)
    alert('Hubo un error al registrar. Revisa la consola.')
  }
}

// Cargar la lista al iniciar el componente
onMounted(() => {
  cargarUsuarios()
})
</script>

<style scoped>
.usuarios-container {
  font-family: Arial, sans-serif;
  max-width: 400px;
  margin: 20px auto;
  padding: 20px;
  border: 1px solid #17a2b8;
  border-radius: 8px;
}
.formulario div {
  margin-bottom: 10px;
}
.formulario input {
  width: 90%;
  padding: 8px;
  margin-top: 4px;
}
button {
  background-color: #17a2b8;
  color: white;
  border: none;
  padding: 10px 15px;
  cursor: pointer;
  border-radius: 4px;
}
button:hover {
  background-color: #138496;
}
.usuario-item {
  background-color: #f1f1f1;
  margin-bottom: 10px;
  padding: 10px;
  border-radius: 4px;
  list-style-type: none;
}
hr {
  margin: 20px 0;
  border: 0;
  border-top: 1px solid #eee;
}
</style>
