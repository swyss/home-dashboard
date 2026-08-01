<script setup lang="ts">
import { onMounted } from 'vue'
import { useWeatherStore } from '../stores/weatherStore.ts'

const weatherStore = useWeatherStore()

onMounted((): void => {
  weatherStore.fetchWeather()
})
</script>

<template>
  <div class="weather-card">
    <h2>Wetter in {{ weatherStore.city }}</h2>

    <div v-if="weatherStore.loading">Lade Wetterdaten...</div>

    <div v-else-if="weatherStore.error" class="error">
      {{ weatherStore.error }}
    </div>

    <div v-else>
      <p class="temp">{{ weatherStore.temperature }}°C</p>
      <p>Luftfeuchtigkeit: {{ weatherStore.humidity }}%</p>
    </div>
  </div>
</template>

<style scoped>
.weather-card {
  padding: 20px;
  border-radius: 8px;
  max-width: 300px;
  font-family: sans-serif;
}
.temp {
  font-size: 2rem;
  font-weight: bold;
}
.error {
  color: red;
}
</style>
