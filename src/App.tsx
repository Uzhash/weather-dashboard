import { useState } from 'react'
import SearchBar from './components/SearchBar'
import { getWeather } from './services/weatherApi'
import { getWeatherInfo } from './utils/weatherCode'
import type { WeatherData } from './types/weather'

function App() {
const [weather, setWeather] = useState<WeatherData | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSearch = async (city: string) => {
    try {
      setLoading(true)
      setError('')

      const data = await getWeather(city)
      setWeather(data)
    } catch (error) {
      console.error(error)
      setWeather(null)
      setError('City not found. Please try another city.')
    } finally {
      setLoading(false)
    }
  }

  const weatherInfo = weather
    ? getWeatherInfo(weather.current.weather_code)
    : null

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-white sm:px-6">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-slate-500">
            Live Weather
          </p>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Weather Dashboard
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-slate-400">
            Search for any city to see current temperature, humidity,
            wind speed and weather conditions.
          </p>
        </div>

        {/* Search */}
        <div className="flex justify-center">
          <SearchBar onSearch={handleSearch} />
        </div>

        {/* Loading */}
        {loading && (
          <div className="mt-10 flex flex-col items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-700 border-t-white" />

            <p className="mt-4 text-sm text-slate-400">
              Fetching weather...
            </p>
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="mx-auto mt-8 max-w-2xl rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-center">
            <p className="text-sm text-red-400">
              {error}
            </p>
          </div>
        )}

        {/* Empty State */}
        {!weather && !loading && !error && (
          <div className="mx-auto mt-12 max-w-2xl rounded-2xl border border-white/10 bg-white/[0.03] p-10 text-center">
            <div className="text-5xl">
              🌤️
            </div>

            <h2 className="mt-5 text-xl font-semibold">
              Check the weather anywhere
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Enter a city above to get its current weather conditions.
            </p>
          </div>
        )}

        {/* Weather Card */}
        {weather && !loading && (
          <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] shadow-2xl shadow-black/20">

            {/* Main Weather */}
            <div className="p-6 sm:p-8">

              <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">

                {/* Location */}
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
                    Current Weather
                  </p>

                  <h2 className="mt-2 text-3xl font-bold">
                    {weather.location.name}
                  </h2>

                  <p className="mt-1 text-slate-500">
                    {weather.location.country}
                  </p>

                  <div className="mt-5 flex items-center gap-3">
                    <span className="text-4xl">
                      {weatherInfo?.icon}
                    </span>

                    <span className="text-lg text-slate-300">
                      {weatherInfo?.label}
                    </span>
                  </div>
                </div>

                {/* Temperature */}
                <div className="sm:text-right">
                  <p className="text-6xl font-bold tracking-tight sm:text-7xl">
                    {Math.round(weather.current.temperature_2m)}
                    <span className="text-3xl text-slate-500">
                      °C
                    </span>
                  </p>

                  <p className="mt-2 text-sm text-slate-500">
                    Feels like{' '}
                    {Math.round(weather.current.apparent_temperature)}°C
                  </p>
                </div>

              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 border-t border-white/10 sm:grid-cols-3">

              <div className="border-b border-white/10 p-6 sm:border-b-0 sm:border-r">
                <p className="text-xs uppercase tracking-wider text-slate-500">
                  Humidity
                </p>

                <p className="mt-2 text-2xl font-semibold">
                  {weather.current.relative_humidity_2m}%
                </p>

                <p className="mt-1 text-xs text-slate-600">
                  Relative humidity
                </p>
              </div>

              <div className="border-b border-white/10 p-6 sm:border-b-0 sm:border-r">
                <p className="text-xs uppercase tracking-wider text-slate-500">
                  Wind Speed
                </p>

                <p className="mt-2 text-2xl font-semibold">
                  {weather.current.wind_speed_10m}
                  <span className="ml-1 text-sm text-slate-500">
                    m/s
                  </span>
                </p>

                <p className="mt-1 text-xs text-slate-600">
                  Current wind
                </p>
              </div>

              <div className="p-6">
                <p className="text-xs uppercase tracking-wider text-slate-500">
                  Feels Like
                </p>

                <p className="mt-2 text-2xl font-semibold">
                  {Math.round(weather.current.apparent_temperature)}°C
                </p>

                <p className="mt-1 text-xs text-slate-600">
                  Apparent temperature
                </p>
              </div>

            </div>
          </div>
        )}

        {/* Footer */}
        <p className="mt-12 text-center text-xs text-slate-600">
          Weather data powered by Open-Meteo
        </p>

      </div>
    </main>
  )
}

export default App