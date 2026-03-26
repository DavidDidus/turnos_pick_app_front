<script setup>
import { reactive } from "vue";
const emit = defineEmits(["optimizar"]);

const form = reactive({
  factor: 1.0,
  iceo: 215,
  jornada: "40",
  ft_colacion: true,
  pt_colacion: true,
  ft_total: 16,
  pt_total: 3,
  
  demanda: {
  Lun: null,
  Mar: null,
  Mié: null,
  Jue: null,
  Vie: null,
  Sáb: null,
}
});



function submit() {
  emit("optimizar", { ...form });
}
</script>

<template>
  <div class="card">
    <h2 class="title">Configuración del Escenario</h2>

    <!-- Factor -->
    <div class="field">
      <label>Factor de demanda</label>
      <input v-model.number="form.factor" type="number" step="0.25" class="input" />
    </div>

    <!-- ICEO -->
    <div class="field">
      <label>Productividad (iceo)</label>
      <input v-model.number="form.iceo" type="number" class="input" />
    </div>

    <div class="field">
  <label>Demanda por día (cajas)</label>
  <small>Cantidad de cajas a procesar por día</small>

  <div class="grid-2">
    <div v-for="(valor, dia) in form.demanda" :key="dia">
      <label>{{ dia }}</label>
      <input
  v-model.number="form.demanda[dia]" 
  type="number"
  class="input"
  :placeholder="'Ej: 25000'"
/>
    </div>
  </div>
</div>

    <!-- Jornada -->
    <div class="field">
      <label>Tipo de jornada</label>
      <select v-model="form.jornada" class="input">
        <option value="40">40 horas</option>
        <option value="42">42 horas</option>
      </select>
    </div>

    <!-- Dotación -->
    <div class="grid-2">
      <div class="field">
        <label>FT (Full Time)</label>
        <small>Total trabajadores jornada completa</small>
        <input v-model.number="form.ft_total" type="number" class="input" />
      </div>

      <div class="field">
        <label>PT (Part Time)</label>
        <small>Total trabajadores jornada parcial</small>
        <input v-model.number="form.pt_total" type="number" class="input" />
      </div>
    </div>

    <!-- Colación -->
    <div class="field">
      <label>Configuración de colación</label>
      <div class="checkbox-group" style="margin-top: 5px;">
        <label><input type="checkbox" v-model="form.ft_colacion" /> Full Time con colación</label>
        <label><input type="checkbox" v-model="form.pt_colacion" /> Part Time con colación</label>
      </div>
    </div>

    <div style="margin-top: 20px;">
    <button class="button" @click="submit">
    Optimizar escenario
    </button>
    </div>
  </div>
</template>

<style scoped>
.title {
  margin-bottom: 10px;
}

.field label {
  font-weight: bold;
  display: block;
}

.field small {
  color: #666;
  font-size: 12px;
}

.grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.checkbox-group {
  display: flex;
  gap: 10px;
}
</style>