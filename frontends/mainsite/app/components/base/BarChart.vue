<template>
  <div id="bar-chart">
    <Bar :data="chartData" :options="chartOptions" class="h-80 w-full" />
  </div>
</template>


<script lang="ts" setup>
import { Bar } from 'vue-chartjs'
import type { ChartData, ChartOptions } from 'chart.js'

const chartData = ref<ChartData<'bar'>>({
  labels: ['January', 'February', 'March', 'April', 'May'],
  datasets: [
    {
      label: 'Data One',
      backgroundColor: '#f87979',
      data: [40, 20, 12, 50, 10],
    }
  ]
})

const chartOptions = ref<ChartOptions<'bar'>>({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true,
      position: 'bottom',
    },
    title: {
      display: true,
      text: 'Bar Chart Example',
    },
  },
})
</script>
