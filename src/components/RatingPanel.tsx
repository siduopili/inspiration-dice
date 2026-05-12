import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { RATING_LABELS } from '../types'
import { updateHistory } from '../utils/storage'
import './RatingPanel.scss'

interface RatingPanelProps {
  recordId: string
  onRated: () => void
}

export default function RatingPanel({ recordId, onRated }: RatingPanelProps) {
  const handleRate = (rating: number) => {
    Taro.vibrateShort({ type: 'light' }).catch(() => {})
    updateHistory(recordId, { rating })
    onRated()
  }

  return (
    <View className="rating-section" onClick={(e) => e.stopPropagation()}>
      <Text className="rating-label">给这次体验打分</Text>
      <View className="rating-options">
        {[1, 2, 3, 4, 5].map(star => (
          <View key={star} className="rating-star" onClick={() => handleRate(star)}>
            <Text className="star-icon">★</Text>
            <Text className="star-text">{RATING_LABELS[star]}</Text>
          </View>
        ))}
      </View>
    </View>
  )
}
