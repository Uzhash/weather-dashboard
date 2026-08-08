export function getWeatherInfo(code: number) {
  if (code === 0) {
    return { label: 'Clear Sky', icon: '☀️' }
  }

  if (code >= 1 && code <= 3) {
    return { label: 'Partly Cloudy', icon: '⛅' }
  }

  if (code >= 45 && code <= 48) {
    return { label: 'Foggy', icon: '🌫️' }
  }

  if (code >= 51 && code <= 67) {
    return { label: 'Rainy', icon: '🌧️' }
  }

  if (code >= 71 && code <= 77) {
    return { label: 'Snowy', icon: '❄️' }
  }

  if (code >= 80 && code <= 82) {
    return { label: 'Rain Showers', icon: '🌦️' }
  }

  if (code >= 95 && code <= 99) {
    return { label: 'Thunderstorm', icon: '⛈️' }
  }

  return { label: 'Unknown', icon: '🌤️' }
}