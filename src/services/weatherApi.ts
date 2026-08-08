import type { WeatherData } from '../types/weather'

interface LocationData {
  name: string
  latitude: number
  longitude: number
  country: string
}

export async function getWeather(city: string): Promise<WeatherData> {
  // 1. Find city coordinates
  const locationResponse = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
  )

  if (!locationResponse.ok) {
    throw new Error('Unable to find location')
  }

  const locationData = await locationResponse.json()

  if (!locationData.results || locationData.results.length === 0) {
    throw new Error('City not found')
  }

  const location: LocationData = locationData.results[0]

  // 2. Get weather using coordinates
  const weatherResponse = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&temperature_unit=celsius&wind_speed_unit=ms`
  )

  if (!weatherResponse.ok) {
    throw new Error('Unable to fetch weather')
  }

  const weatherData = await weatherResponse.json()

  // 3. Return clean data
  return {
    location: {
      name: location.name,
      country: location.country,
    },
    current: weatherData.current,
  }
}