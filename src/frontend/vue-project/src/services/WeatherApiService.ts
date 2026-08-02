// services/WeatherApiService.ts

import { ApiClient } from './ApiClient.ts'

// ---------------------------------------------------------------------------
// Weather API types mirroring the backend models
// ---------------------------------------------------------------------------

export interface CurrentWeather {
  time: string
  temperature: number
  humidity: number
  weatherCode: number
  windSpeed: number
  windDirection: number
  precipitation: number
  cloudCover: number
  isDay: number
  surfacePressure: number
}

export interface WeatherHistoryPoint {
  time: string
  temperature: number
  humidity: number
  precipitation: number
  windSpeed: number
}

export interface WeatherLocation {
  latitude: number
  longitude: number
  city: string
  timezone: string
}

export interface WeatherSettings {
  location: WeatherLocation
  pollIntervalMinutes: number
  historyRetentionDays: number
  enabled: boolean
}

// ---------------------------------------------------------------------------
// Weather API service
// ---------------------------------------------------------------------------

export const WeatherApiService = {
  getCurrent: () => ApiClient.get<CurrentWeather>('/weather/current'),

  getHistory: (hours = 24) =>
    ApiClient.get<WeatherHistoryPoint[]>(`/weather/history?hours=${hours}`),

  getSettings: () => ApiClient.get<WeatherSettings>('/weather/settings'),

  saveSettings: (settings: WeatherSettings) =>
    ApiClient.put<WeatherSettings>('/weather/settings', settings),
}
