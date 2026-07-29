<template>
  <v-card rounded="lg" elevation="3" class="pa-4">
    <v-card-title class="d-flex align-center">
      <v-icon class="mr-2"> mdi-weather-partly-cloudy </v-icon>

      Wetter
    </v-card-title>

    <v-card-text v-if="current">
      <div class="text-center">
        <WeatherIcon :code="current.weather_code" :is-day="current.is_day === 1" :size="90" />

        <div class="temperature">
          {{ temperature }}
        </div>

        <div class="weather-text">
          {{ weatherText }}
        </div>
      </div>

      <v-divider class="my-4" />

      <v-list density="compact">
        <v-list-item>
          <template #prepend>
            <v-icon> mdi-water-percent </v-icon>
          </template>

          <v-list-item-title> Luftfeuchtigkeit </v-list-item-title>

          <template #append> {{ current.relative_humidity_2m }} % </template>
        </v-list-item>

        <v-list-item>
          <template #prepend>
            <v-icon> mdi-weather-windy </v-icon>
          </template>

          <v-list-item-title> Wind </v-list-item-title>

          <template #append>
            {{ wind }}
          </template>
        </v-list-item>

        <v-list-item>
          <template #prepend>
            <v-icon> mdi-cloud-outline </v-icon>
          </template>

          <v-list-item-title> Bewölkung </v-list-item-title>

          <template #append> {{ current.cloud_cover }} % </template>
        </v-list-item>

        <v-list-item>
          <template #prepend>
            <v-icon> mdi-weather-pouring </v-icon>
          </template>

          <v-list-item-title> Niederschlag </v-list-item-title>

          <template #append> {{ current.precipitation }} mm </template>

        </v-list-item>
      </v-list>
    </v-card-text>

    <v-card-text v-else>
      <v-progress-linear indeterminate />
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import WeatherIcon from './WeatherIcon.vue'

import { getWeatherInfo, degreesToDirection } from '@/utils/weatherCodes'

import type { WeatherCurrent } from '@/models/weather'

interface Props {
  current: WeatherCurrent | null
}

const props = defineProps<Props>()

const temperature = computed(() => {
  if (!props.current) return ''

  return `${props.current.temperature_2m.toFixed(1)} °C`
})

const weather = computed(() => {
  if (!props.current) return null

  return getWeatherInfo(
    props.current.weather_code,

    props.current.is_day === 1,
  )
})

const weatherText = computed(() => weather.value?.text ?? '')

const wind = computed(() => {
  if (!props.current) return ''

  return `${props.current.wind_speed_10m} km/h ${degreesToDirection(
    props.current.wind_direction_10m,
  )}`
})
</script>

<style scoped>
.temperature {
  font-size: 3rem;

  font-weight: 300;

  font-family: 'Consolas', monospace;
}

.weather-text {
  font-size: 1.2rem;

  opacity: 0.8;
}
</style>
