<script setup>
defineProps(["resumen"]);
</script>

<template>
  <div class="grid grid-3">
    <div class="card">
      <p>Horas extra totales</p>
      <h2>{{ resumen.ot_total_horas?.toFixed(1) }} h</h2>
    </div>

    <div class="card">
      <p>Déficit total</p>
      <h2 :class="resumen.deficit_total_cajas > 0 ? 'text-danger' : ''">
        {{ resumen.deficit_total_cajas }} cajas
      </h2>
    </div>

    <div class="card">
      <p>Día más exigente</p>
      <h2>{{ resumen.peak_day }}</h2>
    </div>
  </div>
</template>