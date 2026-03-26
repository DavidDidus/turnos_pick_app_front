<script setup>
defineProps(["resumen"]);
</script>

<template>
  <div class="card">
    <h3>Resumen de horas</h3>

    <p>
      <strong>OT por persona por día:</strong><br />
      <span v-for="(v, d) in resumen.ot_por_persona_por_dia" :key="d">
        {{ d }}: {{ v.toFixed(2) }}h |
      </span>
    </p>

    <p>
      <strong>OT total semana:</strong>
      {{ resumen.ot_total_horas.toFixed(2) }} h
    </p>

    <p>
      <strong>Promedio por persona:</strong>
      {{ (resumen.ot_total_horas / resumen.ft_total).toFixed(2) }} h
    </p>

    <p>
      <strong>Déficit total:</strong>
      {{ resumen.deficit_total_cajas }}
    </p>

    <p>
      <strong>Horas faltantes:</strong>
      {{ resumen.horas_faltantes_totales.toFixed(2) }} h
    </p>
  </div>
</template>