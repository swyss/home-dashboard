import { defineStore } from 'pinia'

import { ref, computed } from 'vue'

import { WeatherService } from '@/services/WeatherService'

import type { WeatherResponse } from '@/models/weather'

export const useWeatherStore = defineStore('weather', () => {
  const weather = ref<WeatherResponse | null>(null)

  const loading = ref(false)

  const error = ref<string | null>(null)

  const lastUpdate = ref<Date | null>(null)

  const current = computed(() => weather.value?.current ?? null)

  const daily = computed(() => weather.value?.daily ?? null)

  const hourly = computed(() => weather.value?.hourly ?? null)

  async function loadWeather(latitude: number, longitude: number) {
    try {
      loading.value = true

      error.value = null

      weather.value = await WeatherService.getWeather({
        latitude,

        longitude,

        timezone: 'Europe/Zurich',
      })

      lastUpdate.value = new Date()
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Unknown error'
    } finally {
      loading.value = false
    }
  }

  return {
    weather,

    current,

    daily,

    hourly,

    loading,

    error,

    lastUpdate,

    loadWeather,
  }
})
