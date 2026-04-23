<template>
  <div class="app-container">
    <h1 class="titulo-principal">Mi E-Commerce de Microservicios</h1>
    <p class="subtitulo">Vue conectado a Spring Boot (PostgreSQL) y Express (MySQL)</p>

    <div class="servicios-wrapper">
      <CatalogoVerduras />

      <RegistroUsuarios />
    </div>
  </div>
</template>

<script setup lang="ts">
// Importamos los dos componentes de sus respectivos archivos
import CatalogoVerduras from './components/CatalogoVerduras.vue'
import RegistroUsuarios from './components/RegistroUsuarios.vue'
</script>

<style scoped>
.app-container {
  text-align: center;
  padding: 20px;
}
.titulo-principal {
  color: #333;
  margin-bottom: 5px;
}
.subtitulo {
  color: #666;
  margin-bottom: 30px;
}
.servicios-wrapper {
  display: flex;
  gap: 30px;
  justify-content: center;
  flex-wrap: wrap;
  align-items: flex-start;
}
</style>
