import { Chart, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js'

export default defineNuxtPlugin({
  name: 'chart',
  parallel: true,
  setup() {
    Chart.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)
  }
})
