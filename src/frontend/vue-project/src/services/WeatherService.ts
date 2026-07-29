import type { WeatherResponse } from '@/models/weather'

const BASE_URL = 'https://api.open-meteo.com/v1/forecast'

export interface WeatherLocation {
  latitude: number

  longitude: number

  timezone?: string
}

export class WeatherService {
  static async getWeather(location: WeatherLocation): Promise<WeatherResponse> {
    const params = new URLSearchParams({
      latitude: location.latitude.toString(),

      longitude: location.longitude.toString(),

      current: [
        'temperature_2m',
        'relative_humidity_2m',
        'is_day',
        'weather_code',
        'cloud_cover',
        'precipitation',
        'rain',
        'showers',
        'snowfall',
        'wind_speed_10m',
        'wind_direction_10m',
        'wind_gusts_10m',
      ].join(','),

      hourly: [
        'temperature_2m',
        'relative_humidity_2m',
        'rain',
        'precipitation',
        'precipitation_probability',
        'weather_code',
        'uv_index',
        'uv_index_clear_sky',
        'is_day',
        'sunshine_duration',
      ].join(','),

      daily: [
        'weather_code',
        'temperature_2m_max',
        'temperature_2m_min',
        'precipitation_probability_max',
        'precipitation_hours',
        'precipitation_sum',
        'rain_sum',
        'showers_sum',
        'snowfall_sum',
        'wind_speed_10m_max',
        'wind_gusts_10m_max',
        'wind_direction_10m_dominant',
        'shortwave_radiation_sum',
        'sunrise',
        'sunset',
        'daylight_duration',
        'sunshine_duration',
        'uv_index_max',
        'uv_index_clear_sky_max',
      ].join(','),

      models: [
        'best_match',
        'meteoswiss_icon_seamless',
        'meteoswiss_icon_ch1',
        'meteoswiss_icon_ch2',
        'dmi_harmonie_arome_europe',
        'knmi_harmonie_arome_europe',
      ].join(','),

      timezone: location.timezone ?? 'Europe/Zurich',

      past_days: '1',

      forecast_days: '14',

      forecast_hours: '1',

      past_hours: '1',
    })

    const response = await fetch(`${BASE_URL}?${params.toString()}`)

    if (!response.ok) {
      throw new Error(`Weather API Error: ${response.status}`)
    }

    return await response.json()
  }
}
