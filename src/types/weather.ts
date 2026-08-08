export interface WeatherData {
  location: {
    name: string
    country: string
  }
  current: {
    temperature_2m: number
    relative_humidity_2m: number
    apparent_temperature: number
    weather_code: number
    wind_speed_10m: number
  }
}