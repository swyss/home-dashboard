<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'

import { useWeatherStore, weatherCodeLabel } from '@/stores/weatherStore'
import WeatherSettingsDialog from './WeatherSettingsDialog.vue'

// ---------------------------------------------------------------------------
// Weather widget reading exclusively from the backend
// ---------------------------------------------------------------------------

const store = useWeatherStore()
const settingsOpen = ref(false)

const city = computed(() => store.settings?.location.city ?? 'Wetter')

const iconForCode = computed(() => {
  const code = store.current?.weatherCode ?? 0
  const day = store.current?.isDay ?? 1

  if (code === 0) return day ? 'mdi-weather-sunny' : 'mdi-weather-night'
  if (code <= 2) return 'mdi-weather-partly-cloudy'
  if (code === 3) return 'mdi-weather-cloudy'
  if (code <= 48) return 'mdi-weather-fog'
  if (code <= 55) return 'mdi-weather-rainy'
  if (code <= 65) return 'mdi-weather-pouring'
  if (code <= 75) return 'mdi-weather-snowy'
  if (code <= 82) return 'mdi-weather-partly-rainy'
  return 'mdi-weather-lightning'
})

onMounted(async () => {
  await store.fetchSettings()
  await store.fetchCurrent()
  await store.fetchHistory(24)
})
</script>

<template>
  <v-card elevation="0" class="pa-2">
    <v-card-title class="d-flex align-center">
      <v-icon icon="mdi-weather-cloudy" class="mr-2" />
      Wetter in {{ city }}
      <v-spacer />
      <v-btn
        icon="mdi-cog-outline"
        variant="text"
        size="small"
        aria-label="Wetter-Einstellungen"
        @click="settingsOpen = true"
      />
    </v-card-title>

    <v-card-text>
      <div v-if="store.loading" class="d-flex justify-center pa-4">
        <v-progress-circular indeterminate color="primary" />
      </div>

      <v-alert v-else-if="store.error" type="error" variant="tonal">
        {{ store.error }}
      </v-alert>

      <div v-else-if="store.current" class="d-flex align-center ga-4">
        <v-icon :icon="iconForCode" size="64" color="primary" />

        <div>
          <div class="text-h3 font-weight-light">{{ store.current.temperature.toFixed(1) }}°C</div>
          <div class="text-body-2 text-medium-emphasis">
            {{ weatherCodeLabel(store.current.weatherCode) }}
          </div>
        </div>

        <v-spacer />

        <div class="text-body-2">
          <div>
            <v-icon icon="mdi-water-percent" size="small" />
            {{ store.current.humidity.toFixed(0) }}%
          </div>
          <div>
            <v-icon icon="mdi-weather-windy" size="small" />
            {{ store.current.windSpeed.toFixed(0) }} km/h
          </div>
          <div>
            <v-icon icon="mdi-weather-rainy" size="small" />
            {{ store.current.precipitation.toFixed(1) }} mm
          </div>
        </div>
      </div>
    </v-card-text>

    <WeatherSettingsDialog v-model="settingsOpen" />
  </v-card>
</template>
