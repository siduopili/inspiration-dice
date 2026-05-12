import { useState, useEffect } from 'react'
import { WeatherData } from '../types'
import { getWeather } from '../services/weather'

interface UseWeatherResult {
  weather: WeatherData | null
  loading: boolean
  error: string | null
  refresh: () => Promise<void>
}

export function useWeather(latitude: number | null, longitude: number | null): UseWeatherResult {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchWeather = async () => {
    if (!latitude || !longitude) return

    setLoading(true)
    setError(null)

    try {
      const data = await getWeather(latitude, longitude)
      setWeather(data)
    } catch (err) {
      setError('获取天气失败')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (latitude && longitude) {
      fetchWeather()
    }
  }, [latitude, longitude])

  return {
    weather,
    loading,
    error,
    refresh: fetchWeather
  }
}
