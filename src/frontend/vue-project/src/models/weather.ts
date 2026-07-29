export interface WeatherResponse {
  latitude: number
  longitude: number
  timezone: string

  current: WeatherCurrent

  hourly: WeatherHourly

  daily: WeatherDaily
}

export interface WeatherCurrent {
  time: string

  temperature_2m: number

  relative_humidity_2m: number

  is_day: number

  weather_code: number

  cloud_cover: number

  precipitation: number

  rain: number

  showers: number

  snowfall: number

  wind_speed_10m: number

  wind_direction_10m: number

  wind_gusts_10m: number
}

export interface WeatherHourly {
  time: string[]

  temperature_2m: number[]

  relative_humidity_2m: number[]

  rain: number[]

  precipitation: number[]

  precipitation_probability: number[]

  weather_code: number[]

  uv_index: number[]

  uv_index_clear_sky: number[]

  is_day: number[]

  sunshine_duration: number[]
}

export interface WeatherDaily {
  time: string[]

  weather_code: number[]

  temperature_2m_max: number[]

  temperature_2m_min: number[]

  precipitation_probability_max: number[]

  precipitation_sum: number[]

  rain_sum: number[]

  showers_sum: number[]

  snowfall_sum: number[]

  wind_speed_10m_max: number[]

  wind_gusts_10m_max: number[]

  wind_direction_10m_dominant: number[]

  sunrise: string[]

  sunset: string[]

  daylight_duration: number[]

  sunshine_duration: number[]

  uv_index_max: number[]
}
