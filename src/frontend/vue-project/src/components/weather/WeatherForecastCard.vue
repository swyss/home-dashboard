<template>
  <v-card rounded="lg" elevation="3">
    <v-card-title class="d-flex align-center">
      <v-icon class="mr-2"> mdi-weather-cloudy-clock </v-icon>

      Wettervorhersage
    </v-card-title>

    <v-card-text v-if="weather">
      <!-- Hourly Forecast -->

      <h3 class="mb-3">Stundenprognose</h3>

      <v-sheet class="hourly-container" rounded="lg">
        <div v-for="hour in hourlyForecast" :key="hour.time" class="hour-item">

          <div class="hour-time">
            {{ hour.label }}
          </div>

          <WeatherIcon :code="hour.weather_code" :is-day="hour.is_day === 1" :size="40" />

          <div class="hour-temperature">{{ hour.temperature.toFixed(0) }}°</div>

          <div class="hour-rain">
            <v-icon size="16"> mdi-water </v-icon>

            {{ hour.precipitation }}%
          </div>
        </div>
      </v-sheet>

      <v-divider class="my-6" />

      <!-- Daily Forecast -->

      <h3 class="mb-3">14 Tage Vorhersage</h3>

      <v-table density="compact">
        <thead>
          <tr>
            <th>Tag</th>

            <th>Wetter</th>

            <th>Temperatur</th>

            <th>Regen</th>

            <th>Wind</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="day in dailyForecast" :key="day.date">
            <td>
              {{ day.label }}
            </td>

            <td>
              <WeatherIcon :code="day.weather_code" size="32" />
            </td>

            <td>{{ day.min }}° - {{ day.max }}°</td>

            <td>{{ day.precipitation }} %</td>

            <td>{{ day.wind }} km/h</td>
          </tr>
        </tbody>
      </v-table>

      <v-divider class="my-6" />

      <!-- Sun Information -->

      <v-row>
        <v-col cols="12" md="4">
          <v-card variant="tonal">
            <v-card-text>
              <v-icon> mdi-weather-sunset-up </v-icon>

              Sonnenaufgang

              <div class="value">
                {{ sunrise }}
              </div>
            </v-card-text>
          </v-card>
        </v-col>

        <v-col cols="12" md="4">
          <v-card variant="tonal">
            <v-card-text>
              <v-icon> mdi-weather-sunset-down </v-icon>

              Sonnenuntergang

              <div class="value">
                {{ sunset }}
              </div>
            </v-card-text>
          </v-card>
        </v-col>

        <v-col cols="12" md="4">
          <v-card variant="tonal">
            <v-card-text>
              <v-icon> mdi-white-balance-sunny </v-icon>

              UV Index

              <div class="value">
                {{ uvIndex }}
              </div>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-card-text>

    <v-card-text v-else>
      <v-progress-linear indeterminate />
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import WeatherIcon from './WeatherIcon.vue'

import type { WeatherResponse } from '@/models/weather'

import { degreesToDirection } from '@/utils/weatherCodes'

interface Props {
  weather: WeatherResponse | null
}

const props = defineProps<Props>()

const weather = computed(() => props.weather)

const hourlyForecast = computed(() => {
  if (!weather.value) return []

  const data = weather.value.hourly

  return data.time.slice(0, 12).map((time, index) => ({
    time,

    label: new Date(time).toLocaleTimeString('de-CH', {
      hour: '2-digit',
    }),

    temperature: data.temperature_2m[index],

    precipitation: data.precipitation_probability[index],

    weather_code: data.weather_code[index],

    is_day: data.is_day[index],
  }))
})

const dailyForecast = computed(() => {
  if (!weather.value) return []


  const data = weather.value.daily

  return data.time.map((date, index) => ({
    date,

    label: new Date(date).toLocaleDateString('de-CH', {
      weekday: 'short',

      day: '2-digit',
    }),

    weather_code: data.weather_code[index],

    min: Math.round(data.temperature_2m_min[index]),

    max: Math.round(data.temperature_2m_max[index]),

    precipitation: data.precipitation_probability_max[index],

    wind: Math.round(data.wind_speed_10m_max[index]),
  }))
})

const sunrise = computed(() => {
  if (!weather.value) return '-'

  return formatTime(weather.value.daily.sunrise[0])
})

const sunset = computed(() => {
  if (!weather.value) return '-'


  return formatTime(weather.value.daily.sunset[0])
})

const uvIndex = computed(() => {
  if (!weather.value) return '-'

  return weather.value.daily.uv_index_max[0]?.toFixed(1)
})

function formatTime(value: string) {
  return new Date(value).toLocaleTimeString('de-CH', {
    hour: '2-digit',
    minute: '2-digit',
  })
}
</script>

<style scoped>
.hourly-container {
  display: flex;

  overflow-x: auto;

  gap: 16px;

  padding: 16px;
}

.hour-item {
  min-width: 80px;

  text-align: center;
}

.hour-time {
  opacity: 0.7;
}

.hour-temperature {
  font-size: 1.2rem;

  font-weight: 600;
}

.hour-rain {
  font-size: 0.85rem;

  opacity: 0.8;
}

.value {
  margin-top: 8px;

  font-size: 1.5rem;

  font-weight: 600;
}
</style>
