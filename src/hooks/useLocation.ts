import { useState, useEffect } from 'react'
import { LocationData } from '../types'
import { getLocation } from '../services/location'

interface UseLocationResult {
  location: LocationData | null
  loading: boolean
  error: string | null
  refresh: () => Promise<void>
}

export function useLocation(): UseLocationResult {
  const [location, setLocation] = useState<LocationData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchLocation = async () => {
    setLoading(true)
    setError(null)

    try {
      const data = await getLocation()
      setLocation(data)
    } catch (err) {
      setError('获取位置失败')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLocation()
  }, [])

  return {
    location,
    loading,
    error,
    refresh: fetchLocation
  }
}
