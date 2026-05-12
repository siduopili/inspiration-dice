import { memo } from 'react'
import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import './DecisionCard.scss'

interface DecisionCardProps {
  result: string
  index: number
  total: number
  onDone?: () => void
}

function DecisionCard({ result, index, total, onDone }: DecisionCardProps) {
  const handleDone = () => {
    Taro.vibrateShort({ type: 'heavy' }).catch(() => {})
    onDone?.()
  }
  return (
    <View className="decision-card">
      <View className="card-badge">
        <Text className="badge-text">决策结果</Text>
      </View>

      <View className="card-main">
        <Text className="result-emoji">🎯</Text>
        <Text className="result-text">{result}</Text>
      </View>

      <View className="card-footer">
        <Text className="result-count">第 {index + 1} / {total} 个选项</Text>
        <View className="action-btn" onClick={handleDone}>
          <Text>就做这个！</Text>
        </View>
      </View>
    </View>
  )
}

export default memo(DecisionCard)
