export interface WeatherInfo {
  icon: string

  text: string
}

export function getWeatherInfo(code: number, isDay = true): WeatherInfo {
  switch (code) {
    case 0:
      return {
        icon: isDay ? 'mdi-weather-sunny' : 'mdi-weather-night',
        text: 'Klar',
      }

    case 1:
      return {
        icon: 'mdi-weather-partly-cloudy',
        text: 'Überwiegend klar',
      }

    case 2:
      return {
        icon: 'mdi-weather-partly-cloudy',
        text: 'Teilweise bewölkt',
      }

    case 3:
      return {
        icon: 'mdi-weather-cloudy',
        text: 'Bewölkt',
      }

    case 45:
    case 48:
      return {
        icon: 'mdi-weather-fog',
        text: 'Nebel',
      }

    case 51:
    case 53:
    case 55:
      return {
        icon: 'mdi-weather-rainy',
        text: 'Nieselregen',
      }

    case 61:
    case 63:
    case 65:
      return {
        icon: 'mdi-weather-rainy',
        text: 'Regen',
      }

    case 71:
    case 73:
    case 75:
      return {
        icon: 'mdi-weather-snowy',
        text: 'Schnee',
      }

    case 80:
    case 81:
    case 82:
      return {
        icon: 'mdi-weather-pouring',
        text: 'Regenschauer',
      }

    case 95:
      return {
        icon: 'mdi-weather-lightning-rainy',
        text: 'Gewitter',
      }

    case 96:
    case 99:
      return {
        icon: 'mdi-weather-lightning',
        text: 'Gewitter mit Hagel',
      }

    default:
      return {
        icon: 'mdi-weather-cloudy',
        text: 'Unbekannt',
      }
  }
}

export function degreesToDirection(value: number): string {
  const directions = ['N', 'NO', 'O', 'SO', 'S', 'SW', 'W', 'NW']

  const index = Math.round(value / 45) % 8

  return directions[index]
}

export function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600)

  const minutes = Math.floor((seconds % 3600) / 60)

  return `${hours}h ${minutes}m`
}
