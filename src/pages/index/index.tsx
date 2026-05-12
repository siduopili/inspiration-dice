import { useState, useEffect, useCallback } from 'react'
import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import Dice from '../../components/Dice'
import SuggestionCard from '../../components/SuggestionCard'
import DecisionCard from '../../components/DecisionCard'
import HistoryList from '../../components/HistoryList'
import MyIdeas from '../../components/MyIdeas'
import SkeletonScreen from '../../components/SkeletonScreen'
import WeatherBar from '../../components/WeatherBar'
import { useLocation } from '../../hooks/useLocation'
import { useWeather } from '../../hooks/useWeather'
import { useSuggestion } from '../../hooks/useSuggestion'
import { useIdeas } from '../../hooks/useIdeas'
import { getHistory, saveHistory, updateHistory, deleteHistory, clearHistory } from '../../utils/storage'
import { randomChoice, makeDecisionRecord } from '../../utils/random'
import { HistoryRecord } from '../../types'
import './index.scss'

const TABS = [
  ['dice', '🎲', '骰子'] as const,
  ['history', '📋', '记录'] as const,
]

const MODES = [
  ['inspiration', '💡', '灵感模式'] as const,
  ['decision', '🎯', '决策模式'] as const,
]

export default function Index() {
  const [tab, setTab] = useState<'dice' | 'history'>('dice')
  const [mode, setMode] = useState<'inspiration' | 'decision'>('inspiration')
  const [history, setHistory] = useState<HistoryRecord[]>([])
  const [result, setResult] = useState<string | null>(null)
  const [resultIndex, setResultIndex] = useState(0)
  const [ready, setReady] = useState(false)

  const { ideas, setIdeas } = useIdeas()
  const { location } = useLocation()
  const { weather, error: weatherErr, refresh: refreshWeather } = useWeather(
    location?.latitude ?? null, location?.longitude ?? null,
  )
  const { suggestion, generate } = useSuggestion(weather, location)

  useEffect(() => {
    setHistory(getHistory())
    setTimeout(() => setReady(true), 300)
  }, [])

  const refreshHistory = useCallback(() => setHistory(getHistory()), [])

  // ===== 事件处理 =====

  const handleRoll = useCallback(() => {
    if (mode === 'inspiration') {
      generate()
      setResult(null)
    } else if (ideas.length >= 2) {
      const picked = randomChoice(ideas)
      setResult(picked)
      setResultIndex(ideas.indexOf(picked))
      saveHistory(makeDecisionRecord(picked))
      refreshHistory()
    }
  }, [mode, ideas, generate, refreshHistory])

  const switchMode = useCallback((m: 'inspiration' | 'decision') => {
    Taro.vibrateShort({ type: 'light' }).catch(() => {})
    setMode(m)
    setResult(null)
  }, [])

  const handleSave = useCallback(() => {
    if (!suggestion) return
    saveHistory({ id: Date.now().toString(), suggestion, timestamp: Date.now(), completed: false })
    refreshHistory()
    Taro.vibrateShort({ type: 'heavy' }).catch(() => {})
    Taro.showToast({ title: '已记录', icon: 'success' })
  }, [suggestion, refreshHistory])

  const handleComplete = useCallback((id: string) => {
    Taro.vibrateShort({ type: 'light' }).catch(() => {})
    updateHistory(id, { completed: true })
    refreshHistory()
  }, [refreshHistory])

  const handleDelete = useCallback((id: string) => {
    Taro.vibrateShort({ type: 'medium' }).catch(() => {})
    deleteHistory(id)
    refreshHistory()
  }, [refreshHistory])

  const handleClear = useCallback(() => {
    Taro.showModal({
      title: '确认清空', content: '将删除所有历史记录，此操作不可撤销', confirmColor: '#FF6B6B',
    }).then(res => {
      if (res.confirm) {
        clearHistory()
        setHistory([])
        Taro.showToast({ title: '已清空', icon: 'success' })
      }
    })
  }, [])

  const handleRetryWeather = useCallback(() => {
    refreshWeather()
    Taro.vibrateShort({ type: 'light' }).catch(() => {})
  }, [refreshWeather])

  // ===== 渲染 =====

  if (!ready) return <SkeletonScreen />

  return (
    <View className="index-page">
      <WeatherBar weather={weather} location={location} error={!!weatherErr} onRetry={handleRetryWeather} />

      {/* 模式切换 */}
      <View className="mode-switch">
        {MODES.map(([key, icon, label]) => (
          <View key={key} className={`mode-btn ${mode === key ? 'active' : ''}`} onClick={() => switchMode(key)}>
            <Text className="mode-icon">{icon}</Text>
            <Text className="mode-text">{label}</Text>
          </View>
        ))}
      </View>

      {/* 标签页 */}
      <View className="tab-bar">
        {TABS.map(([key, icon, label]) => (
          <View key={key} className={`tab-item ${tab === key ? 'active' : ''}`} onClick={() => setTab(key)}>
            <Text className="tab-icon">{icon}</Text>
            <Text className="tab-text">{label}</Text>
            {key === 'history' && history.length > 0 && (
              <View className="tab-badge">
                <Text className="badge-num">{history.length > 99 ? '99+' : history.length}</Text>
              </View>
            )}
          </View>
        ))}
      </View>

      {/* 内容 */}
      {tab === 'dice' ? (
        <View className="dice-page">
          {mode === 'decision' && !result && (
            <MyIdeas ideas={ideas} onChange={setIdeas} onStart={handleRoll} />
          )}

          {(mode === 'inspiration' || ideas.length >= 2) && (
            <Dice onRoll={handleRoll} mode={mode} disabled={mode === 'decision' && ideas.length < 2} />
          )}

          {mode === 'inspiration' && suggestion && (
            <View className="result-section">
              <SuggestionCard suggestion={suggestion} onDone={handleSave} />
            </View>
          )}

          {mode === 'decision' && result && (
            <View className="result-section">
              <DecisionCard result={result} index={resultIndex} total={ideas.length} onDone={handleSave} />
              <View className="decision-actions">
                <View className="secondary-btn" onClick={() => setResult(null)}>
                  <Text>返回修改想法</Text>
                </View>
              </View>
            </View>
          )}

          {mode === 'inspiration' && !suggestion && (
            <View className="welcome-section">
              <Text className="welcome-text">点击骰子，获取今天的灵感</Text>
              <Text className="welcome-hint">根据时间、天气、位置智能推荐</Text>
            </View>
          )}
        </View>
      ) : (
        <View className="history-page">
          {history.length > 0 && (
            <View className="history-header">
              <Text className="history-count">共 {history.length} 条记录</Text>
              <View className="clear-btn" onClick={handleClear}>
                <Text className="clear-text">清空</Text>
              </View>
            </View>
          )}
          <HistoryList
            records={history}
            onComplete={handleComplete}
            onDelete={handleDelete}
            onRate={refreshHistory}
          />
        </View>
      )}
    </View>
  )
}
