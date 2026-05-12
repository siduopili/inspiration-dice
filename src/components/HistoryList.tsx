import { memo, useState } from 'react'
import { View, Text } from '@tarojs/components'
import { HistoryRecord } from '../types'
import { formatRelativeTime } from '../utils/time'
import RatingPanel from './RatingPanel'
import './HistoryList.scss'

interface HistoryListProps {
  records: HistoryRecord[]
  onComplete?: (id: string) => void
  onDelete?: (id: string) => void
  onRate?: () => void
}

function HistoryList({ records, onComplete, onDelete, onRate }: HistoryListProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  if (records.length === 0) {
    return (
      <View className="history-empty">
        <Text className="empty-icon">📝</Text>
        <Text className="empty-text">还没有记录</Text>
        <Text className="empty-hint">摇骰子试试吧！</Text>
      </View>
    )
  }

  const handleRate = () => {
    onRate?.()
    setExpandedId(null)
  }

  return (
    <View className="history-list">
      {records.map(record => (
        <View
          key={record.id}
          className={`history-item ${record.completed ? 'completed' : ''}`}
          onClick={() => setExpandedId(expandedId === record.id ? null : record.id)}
        >
          <View className="item-left">
            <Text className="item-icon">{record.suggestion.icon}</Text>
            <View className="item-info">
              <Text className="item-text">{record.suggestion.text}</Text>
              <View className="item-meta">
                <Text className="item-time">{formatRelativeTime(record.timestamp)}</Text>
                {record.rating && (
                  <View className="rating-stars">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Text
                        key={star}
                        className={`star ${star <= record.rating! ? 'active' : ''}`}
                      >
                        ★
                      </Text>
                    ))}
                  </View>
                )}
              </View>
            </View>
          </View>

          <View className="item-actions">
            {!record.completed && onComplete && (
              <View
                className="action-btn complete"
                onClick={(e) => {
                  e.stopPropagation()
                  onComplete(record.id)
                }}
              >
                <Text>✓</Text>
              </View>
            )}
            {onDelete && (
              <View
                className="action-btn delete"
                onClick={(e) => {
                  e.stopPropagation()
                  onDelete(record.id)
                }}
              >
                <Text>×</Text>
              </View>
            )}
          </View>

          {expandedId === record.id && !record.rating && (
            <RatingPanel recordId={record.id} onRated={handleRate} />
          )}
        </View>
      ))}
    </View>
  )
}

export default memo(HistoryList)
