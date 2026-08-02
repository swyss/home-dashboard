// stores/weatherStore.ts

import { defineStore } from 'pinia'
import { ref } from 'vue'

import {
  WeatherApiService,
  type CurrentWeather,
  type WeatherHistoryPoint,
  type WeatherSettings,
} from '@/services/WeatherApiService'

// ---------------------------------------------------------------------------
// WMO weather code to human-readable German label
// ---------------------------------------------------------------------------

const WEATHER_CODE_LABELS: Record<number, string> = {
  0: 'Klar',
  1: 'Überwiegend klar',
  2: 'Teilweise bewölkt',
  3: 'Bewölkt',
  45: 'Nebel',
  48: 'Reifnebel',
  51: 'Leichter Nieselregen',
  53: 'Nieselregen',
  55: 'Starker Nieselregen',
  61: 'Leichter Regen',
  63: 'Regen',
  65: 'Starker Regen',
  71: 'Leichter Schneefall',
  73: 'Schneefall',
  75: 'Starker Schneefall',
  80: 'Regenschauer',
  81: 'Starke Schauer',
  82: 'Heftige Schauer',
  95: 'Gewitter',
  96: 'Gewitter mit Hagel',
}

export function weatherCodeLabel(code: number): string {
  return WEATHER_CODE_LABELS[code] ?? 'Unbekannt'
}

// ---------------------------------------------------------------------------
// Weather store backed by the FastAPI backend
// ---------------------------------------------------------------------------

export const useWeatherStore = defineStore('weather', () => {
  const current = ref<CurrentWeather | null>(null)
  const history = ref<WeatherHistoryPoint[]>([])
  const settings = ref<WeatherSettings | null>(null)

  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchCurrent(): Promise<void> {
    loading.value = true
    error.value = null
    try {
      current.value = await WeatherApiService.getCurrent()
    } catch (err) {
      error.value = 'Wetterdaten konnten nicht geladen werden.'
      console.error('fetchCurrent failed', err)
    } finally {
      loading.value = false
    }
  }

  async function fetchHistory(hours = 24): Promise<void> {
    try {
      history.value = await WeatherApiService.getHistory(hours)
    } catch (err) {
      console.error('fetchHistory failed', err)
    }
  }

  async function fetchSettings(): Promise<void> {
    try {
      settings.value = await WeatherApiService.getSettings()
    } catch (err) {
      console.error('fetchSettings failed', err)
    }
  }

  async function saveSettings(next: WeatherSettings): Promise<void> {
    settings.value = await WeatherApiService.saveSettings(next)
    await fetchCurrent()
  }

  return {
    current,
    history,
    settings,
    loading,
    error,
    fetchCurrent,
    fetchHistory,
    fetchSettings,
    saveSettings,
  }
})
