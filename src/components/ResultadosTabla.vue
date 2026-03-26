<script setup>
defineProps(["detalle"]);
</script>

<template>
  <div class="card">
    <h3>Detalle por día</h3>

    <table class="table">
      <thead>
        <tr>
          <th>Día</th>
          <th>FT</th>
          <th>PT</th>
          <th>FT(h)</th>
          <th>PT(h)</th>
          <th>Demanda</th>
          <th>Cap.Base</th>
          <th>OT/pp</th>
          <th>Cap.OT</th>
          <th>Cap.Total</th>
          <th>Slack</th>
          <th>Déficit</th>
          <th>Horas falt.</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(d, dia) in detalle" :key="dia">
          <td>{{ dia }}</td>
          <td>{{ d.ft_presentes }}</td>
          <td>{{ d.pt_presentes }}</td>
          <td>{{ d.ft_horas_dia }}</td>
          <td>{{ d.pt_horas_dia }}</td>
          <td>{{ d.demanda_cajas }}</td>
          <td>{{ d.cap_base_cajas }}</td>
          <td>{{ d.ot_por_persona.toFixed(2) }}</td>
          <td>{{ d.cap_ot_cajas }}</td>
          <td>{{ d.cap_total_cajas }}</td>
          <td>{{ d.slack_cajas }}</td>

          <td :class="d.deficit_cajas > 0 ? 'text-danger' : ''">
            {{ d.deficit_cajas }}
          </td>

          <td>{{ d.horas_faltantes.toFixed(2) }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>