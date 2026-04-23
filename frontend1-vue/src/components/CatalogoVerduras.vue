<template>
  <div class="catalogo-container">
    <h2>Catálogo de Verduras (Spring Boot)</h2>

    <form @submit.prevent="registrarProducto" class="formulario">
      <div>
        <input
          v-model="nuevoProducto.nombre"
          type="text"
          required
          placeholder="Nombre (ej. Tomate)"
        />
      </div>
      <div>
        <input
          v-model.number="nuevoProducto.precio"
          type="number"
          step="0.1"
          required
          placeholder="Precio (ej. 2.5)"
        />
      </div>
      <div>
        <input
          v-model.number="nuevoProducto.stock"
          type="number"
          required
          placeholder="Stock (ej. 100)"
        />
      </div>
      <button type="submit" class="btn-guardar">Agregar al Inventario</button>
    </form>

    <hr />

    <ul v-if="productos.length > 0">
      <li v-for="producto in productos" :key="producto.id" class="producto-item">
        <strong>{{ producto.nombre }}</strong> <br />
        Precio: ${{ producto.precio }} | Stock: {{ producto.stock }}
      </li>
    </ul>

    <p v-else>No hay productos en el catálogo.</p>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios from 'axios'

interface Producto {
  id?: number
  nombre: string
  precio: number
  stock: number
}

const productos = ref<Producto[]>([])

// Objeto para el formulario
const nuevoProducto = ref<Producto>({
  nombre: '',
  precio: 0,
  stock: 0,
})

// Función para obtener productos (GET)
const cargarProductos = async () => {
  try {
    const respuesta = await axios.get<Producto[]>('http://localhost:8080/api/productos')
    productos.value = respuesta.data
  } catch (error) {
    console.error('Error conectando con Spring Boot:', error)
  }
}

// Función para crear producto (POST)
const registrarProducto = async () => {
  try {
    await axios.post('http://localhost:8080/api/productos', nuevoProducto.value)

    // Limpiar campos
    nuevoProducto.value = { nombre: '', precio: 0, stock: 0 }

    // Refrescar la lista
    await cargarProductos()

    alert('¡Verdura agregada correctamente a PostgreSQL!')
  } catch (error) {
    console.error('Error al guardar verdura:', error)
    alert('Error al guardar. ¿Está corriendo Spring Boot?')
  }
}

onMounted(() => {
  cargarProductos()
})
</script>

<style scoped>
.catalogo-container {
  font-family: Arial, sans-serif;
  max-width: 400px;
  margin: 20px auto;
  padding: 20px;
  border: 1px solid #28a745;
  border-radius: 8px;
}
.formulario div {
  margin-bottom: 8px;
}
.formulario input {
  width: 90%;
  padding: 8px;
}
.btn-guardar {
  background-color: #28a745;
  color: white;
  border: none;
  padding: 10px;
  cursor: pointer;
  width: 95%;
  border-radius: 4px;
}
.btn-guardar:hover {
  background-color: #218838;
}
.producto-item {
  background-color: #f9f9f9;
  margin-bottom: 10px;
  padding: 10px;
  border-radius: 4px;
  list-style-type: none;
  border-left: 5px solid #28a745;
}
hr {
  margin: 20px 0;
  border: 0;
  border-top: 1px solid #eee;
}
</style>
