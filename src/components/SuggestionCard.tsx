import { memo } from 'react'
import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { Suggestion, CATEGORY_LABELS, DURATION_LABELS } from '../types'
import './SuggestionCard.scss'

interface SuggestionCardProps {
  suggestion: Suggestion
  onDone?: () => void
  onShare?: () => void
}

function SuggestionCard({ suggestion, onDone, onShare }: SuggestionCardProps) {
  const handleDone = () => {
    Taro.vibrateShort({ type: 'light' }).catch(() => {})
    onDone?.()
  }

  return (
    <View className="suggestion-card">
      <View className="card-header">
        <Text className="card-icon">{suggestion.icon}</Text>
        <View className="card-tags">
          <Text className="tag category">{CATEGORY_LABELS[suggestion.category]}</Text>
          <Text className="tag duration">{DURATION_LABELS[suggestion.duration]}</Text>
        </View>
      </View>

      <Text className="card-text">{suggestion.text}</Text>

      <View className="card-actions">
        <View className="action-btn done" onClick={handleDone}>
          <Text>✓ 已完成</Text>
        </View>
        <View className="action-btn share" onClick={onShare}>
          <Text>分享</Text>
        </View>
      </View>
    </View>
  )
}

export default memo(SuggestionCard)
