import { useState } from 'react'
import { Suggestion, WeatherData, LocationData } from '../types'
import { filterSuggestions } from '../services/suggestion'
import { weightedRandomSuggestion, getCurrentTimeOfDay, setLastSuggestionId } from '../utils/random'

interface UseSuggestionResult {
  suggestion: Suggestion | null
  loading: boolean
  generate: () => void
}

export function useSuggestion(
  weather: WeatherData | null,
  location: LocationData | null
): UseSuggestionResult {
  const [suggestion, setSuggestion] = useState<Suggestion | null>(null)
  const [loading, setLoading] = useState(false)

  const generate = () => {
    setLoading(true)

    // 获取当前时段
    const timeOfDay = getCurrentTimeOfDay()

    // 获取天气类型
    const weatherType = weather?.type

    // 获取位置类型
    const locationType = location?.type

    // 过滤合适的建议
    const filtered = filterSuggestions(timeOfDay, weatherType, locationType)

    // 随机选择一个
    const selected = weightedRandomSuggestion(filtered)

    if (selected) {
      setLastSuggestionId(selected.id)
    }

    setSuggestion(selected)
    setLoading(false)
  }

  return {
    suggestion,
    loading,
    generate
  }
}
