import { ref } from 'vue'
import { defineStore } from 'pinia'
import { fetchWeatherApi } from 'openmeteo'


export const useWeatherStore = defineStore('weather', () => {
  const params = {
    latitude: 47.4641,
    longitude: 7.8089,
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'uv_index_max',
      'uv_index_clear_sky_max',
      'rain_sum',
      'showers_sum',
      'snowfall_sum',
      'precipitation_sum',
      'precipitation_hours',
      'precipitation_probability_max',
      'sunrise',
      'sunset',
      'daylight_duration',
      'sunshine_duration',
      'moonrise',
      'moonset',
      'moon_phase',
      'wind_speed_10m_max',
      'wind_gusts_10m_max',
      'wind_direction_10m_dominant',
      'shortwave_radiation_sum',
      'et0_fao_evapotranspiration',
    ],
    hourly: [
      'temperature_2m',
      'relative_humidity_2m',
      'dew_point_2m',
      'precipitation',
      'precipitation_probability',
      'rain',
      'showers',
      'snowfall',
      'weather_code',
      'wind_speed_80m',
      'wind_speed_120m',
      'wind_speed_10m',
      'soil_temperature_6cm',
      'soil_temperature_0cm',
      'soil_temperature_18cm',
      'soil_moisture_0_to_1cm',
      'soil_moisture_1_to_3cm',
      'soil_moisture_3_to_9cm',
      'soil_moisture_9_to_27cm',
      'uv_index',
      'uv_index_clear_sky',
      'is_day',
      'sunshine_duration',
      'wet_bulb_temperature_2m',
      'direct_radiation',
    ],
    models: [
      'best_match',
      'meteoswiss_icon_seamless',
      'meteoswiss_icon_ch1',
      'meteoswiss_icon_ch2',
    ],
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'is_day',
      'weather_code',
      'cloud_cover',
      'surface_pressure',
      'pressure_msl',
      'precipitation',
      'rain',
      'showers',
      'snowfall',
      'wind_speed_10m',
      'wind_direction_10m',
      'wind_gusts_10m',
    ],
    timezone: 'Europe/Berlin',
    past_days: 14,
    forecast_days: 16,
  }
  const city = ref<string>('Sissach')
  const temperature = ref<string>('')
  const description = ref<string>('')
  const humidity = ref<string>('')
  const loading = ref<boolean>(false)
  const error = ref<string | null>(null)
  // Actions
  async function fetchWeather(): Promise<void> {
    loading.value = true
    error.value = null
    try {
      const url = 'https://api.open-meteo.com/v1/forecast'
      const responses = await fetchWeatherApi(url, params)

      // Process 1 location and 4 models
      for (const response of responses) {
        // Attributes for timezone and location
        const latitude = response.latitude()
        const longitude = response.longitude()
        const elevation = response.elevation()
        const timezone = response.timezone()
        const timezoneAbbreviation = response.timezoneAbbreviation()
        const utcOffsetSeconds = response.utcOffsetSeconds()

        console.log(
          `\nCoordinates: ${latitude}°N ${longitude}°E`,
          `\nElevation: ${elevation}m asl`,
          `\nTimezone: ${timezone} ${timezoneAbbreviation}`,
          `\nTimezone difference to GMT+0: ${utcOffsetSeconds}s`,
          `\nModel Nº: ${response.model()}`,
        )

        const current = response.current()!
        const hourly = response.hourly()!
        const daily = response.daily()!

        // Define Int64 variables so they can be processed accordingly
        const sunrise = daily.variables(11)!
        const sunset = daily.variables(12)!

        // Note: The order of weather variables in the URL query and the indices below need to match!
        const weatherData = {
          current: {
            time: new Date((Number(current.time()) + utcOffsetSeconds) * 1000),
            temperature_2m: current.variables(0)!.value(),

            relative_humidity_2m: current.variables(1)!.value(),
            is_day: current.variables(2)!.value(),
            weather_code: current.variables(3)!.value(),
            cloud_cover: current.variables(4)!.value(),
            surface_pressure: current.variables(5)!.value(),
            pressure_msl: current.variables(6)!.value(),
            precipitation: current.variables(7)!.value(),
            rain: current.variables(8)!.value(),
            showers: current.variables(9)!.value(),
            snowfall: current.variables(10)!.value(),
            wind_speed_10m: current.variables(11)!.value(),
            wind_direction_10m: current.variables(12)!.value(),
            wind_gusts_10m: current.variables(13)!.value(),
          },
          hourly: {
            time: Array.from(
              { length: (Number(hourly.timeEnd()) - Number(hourly.time())) / hourly.interval() },
              (_, i) =>
                new Date((Number(hourly.time()) + i * hourly.interval() + utcOffsetSeconds) * 1000),
            ),
            temperature_2m: hourly.variables(0)!.valuesArray(),
            relative_humidity_2m: hourly.variables(1)!.valuesArray(),
            dew_point_2m: hourly.variables(2)!.valuesArray(),
            precipitation: hourly.variables(3)!.valuesArray(),
            precipitation_probability: hourly.variables(4)!.valuesArray(),
            rain: hourly.variables(5)!.valuesArray(),
            showers: hourly.variables(6)!.valuesArray(),
            snowfall: hourly.variables(7)!.valuesArray(),
            weather_code: hourly.variables(8)!.valuesArray(),
            wind_speed_80m: hourly.variables(9)!.valuesArray(),
            wind_speed_120m: hourly.variables(10)!.valuesArray(),
            wind_speed_10m: hourly.variables(11)!.valuesArray(),
            soil_temperature_6cm: hourly.variables(12)!.valuesArray(),
            soil_temperature_0cm: hourly.variables(13)!.valuesArray(),
            soil_temperature_18cm: hourly.variables(14)!.valuesArray(),
            soil_moisture_0_to_1cm: hourly.variables(15)!.valuesArray(),
            soil_moisture_1_to_3cm: hourly.variables(16)!.valuesArray(),
            soil_moisture_3_to_9cm: hourly.variables(17)!.valuesArray(),
            soil_moisture_9_to_27cm: hourly.variables(18)!.valuesArray(),
            uv_index: hourly.variables(19)!.valuesArray(),
            uv_index_clear_sky: hourly.variables(20)!.valuesArray(),
            is_day: hourly.variables(21)!.valuesArray(),
            sunshine_duration: hourly.variables(22)!.valuesArray(),
            wet_bulb_temperature_2m: hourly.variables(23)!.valuesArray(),
            direct_radiation: hourly.variables(24)!.valuesArray(),
          },
          daily: {
            time: Array.from(
              { length: (Number(daily.timeEnd()) - Number(daily.time())) / daily.interval() },
              (_, i) =>
                new Date((Number(daily.time()) + i * daily.interval() + utcOffsetSeconds) * 1000),
            ),
            weather_code: daily.variables(0)!.valuesArray(),
            temperature_2m_max: daily.variables(1)!.valuesArray(),
            temperature_2m_min: daily.variables(2)!.valuesArray(),
            uv_index_max: daily.variables(3)!.valuesArray(),
            uv_index_clear_sky_max: daily.variables(4)!.valuesArray(),
            rain_sum: daily.variables(5)!.valuesArray(),
            showers_sum: daily.variables(6)!.valuesArray(),
            snowfall_sum: daily.variables(7)!.valuesArray(),
            precipitation_sum: daily.variables(8)!.valuesArray(),
            precipitation_hours: daily.variables(9)!.valuesArray(),
            precipitation_probability_max: daily.variables(10)!.valuesArray(),
            // Map Int64 values to according structure
            sunrise: [...Array(sunrise.valuesInt64Length())].map(
              (_, i) => new Date((Number(sunrise.valuesInt64(i)) + utcOffsetSeconds) * 1000),
            ),
            // Map Int64 values to according structure
            sunset: [...Array(sunset.valuesInt64Length())].map(
              (_, i) => new Date((Number(sunset.valuesInt64(i)) + utcOffsetSeconds) * 1000),
            ),
            daylight_duration: daily.variables(13)!.valuesArray(),
            sunshine_duration: daily.variables(14)!.valuesArray(),
            moonrise: daily.variables(15)!.valuesArray(),
            moonset: daily.variables(16)!.valuesArray(),
            moon_phase: daily.variables(17)!.valuesArray(),
            wind_speed_10m_max: daily.variables(18)!.valuesArray(),
            wind_gusts_10m_max: daily.variables(19)!.valuesArray(),
            wind_direction_10m_dominant: daily.variables(20)!.valuesArray(),
            shortwave_radiation_sum: daily.variables(21)!.valuesArray(),
            et0_fao_evapotranspiration: daily.variables(22)!.valuesArray(),
          },
        }

        // The 'weatherData' object now contains a simple structure, with arrays of datetimes and weather information
        console.log(
          `\nCurrent time: ${weatherData.current.time}\n`,
          `\nCurrent temperature_2m: ${weatherData.current.temperature_2m}`,
          `\nCurrent relative_humidity_2m: ${weatherData.current.relative_humidity_2m}`,
          `\nCurrent is_day: ${weatherData.current.is_day}`,
          `\nCurrent weather_code: ${weatherData.current.weather_code}`,
          `\nCurrent cloud_cover: ${weatherData.current.cloud_cover}`,
          `\nCurrent surface_pressure: ${weatherData.current.surface_pressure}`,
          `\nCurrent pressure_msl: ${weatherData.current.pressure_msl}`,
          `\nCurrent precipitation: ${weatherData.current.precipitation}`,
          `\nCurrent rain: ${weatherData.current.rain}`,
          `\nCurrent showers: ${weatherData.current.showers}`,
          `\nCurrent snowfall: ${weatherData.current.snowfall}`,
          `\nCurrent wind_speed_10m: ${weatherData.current.wind_speed_10m}`,
          `\nCurrent wind_direction_10m: ${weatherData.current.wind_direction_10m}`,
          `\nCurrent wind_gusts_10m: ${weatherData.current.wind_gusts_10m}`,
        )
        temperature.value = weatherData.current.temperature_2m.toFixed(1)
        description.value ='k'
        humidity.value = weatherData.current.relative_humidity_2m.toFixed(1)
        console.log('\nHourly data:\n', weatherData.hourly)
        console.log('\nDaily data:\n', weatherData.daily)
      }
    } catch (err) {
      error.value = 'Wetterdaten konnten nicht geladen werden.'
      console.error('Failed to fetch weather data:', err)
    } finally {


      loading.value = false
    }
  }

  return {
    city,
    temperature,
    description,
    humidity,
    loading,
    error,
    fetchWeather,
  }
})
