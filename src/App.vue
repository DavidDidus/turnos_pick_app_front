<script setup>

import { ref } from "vue";
import ParametrosForm from "./components/ParametrosForm.vue";
import ResultadosTabla from "./components/ResultadosTabla.vue";
import ResumenKPIs from "./components/ResumenKPIs.vue";
import ResumenEscenario from "./components/ResumenEscenario.vue";
import ResumenFinal from "./components/ResumenFinal.vue";

const resumen = ref(null);
const detalle = ref(null);
const loading = ref(false);
const paramsGuardados = ref(null);


async function optimizar(params) {
  loading.value = true;

  paramsGuardados.value = params;
  console.log("Enviando parámetros al backend:", params);
  try {
    const res = await fetch("/optimizar", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(params),
    });

    const data = await res.json();

    resumen.value = data.resumen;
    detalle.value = data.detalle;

  } catch (err) {
    console.error("Error:", err);
    alert("Error conectando con backend");
  }

  loading.value = false;
}
</script>
<template>
  <div class="container">

    <ParametrosForm @optimizar="optimizar" />

    <div v-if="loading" class="card">
      🔄 Calculando...
    </div>

    <template v-if="resumen && detalle">

      <ResumenEscenario
        :resumen="resumen"
        :params="paramsGuardados"
      />

      <ResumenKPIs :resumen="resumen" />

      <ResultadosTabla :detalle="detalle" />

      <ResumenFinal :resumen="resumen" />

    </template>

  </div>
</template>