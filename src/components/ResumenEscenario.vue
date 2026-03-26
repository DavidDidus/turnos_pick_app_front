<script setup>
defineProps(["resumen", "params"]);
</script>

<template>
  <div class="card">
    <h3>Resumen del escenario</h3>

    <p>
      <strong>Factor:</strong> {{ params.factor }} |
      <strong>ICEO:</strong> {{ params.iceo }} |
      <strong>Jornada:</strong> {{ params.jornada }}h
    </p>

    <p>
      <strong>FT:</strong> {{ params.ft_total }} 
      ({{ params.ft_colacion ? "con" : "sin" }} colación) |
      <strong>PT:</strong> {{ params.pt_total }} 
      ({{ params.pt_colacion ? "con" : "sin" }} colación)
    </p>

    <p>
      <strong>Distribución FT:</strong>
      Lun-Vie: {{ resumen.ft_LunVie }} |
      Mar-Sáb: {{ resumen.ft_MarSab }}
    </p>

    <p>
      <strong>PT por día:</strong>
      <span v-for="(v, d) in resumen.pt_por_dia" :key="d">
        {{ d }}:{{ v }} |
      </span>
    </p>

    <p>
      <strong>Estado:</strong> {{ resumen.estado }} |
      <strong>Día peak:</strong> {{ resumen.peak_day }}
    </p>
  </div>
</template>