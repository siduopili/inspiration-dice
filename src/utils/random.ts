import { Suggestion, HistoryRecord } from '../types'

// 构造决策模式的记录
export function makeDecisionRecord(text: string): HistoryRecord {
  return {
    id: `decision-${Date.now()}`,
    suggestion: {
      id: `decision-${Date.now()}`, text, category: 'solo',
      timeOfDay: [], weather: [], location: [], duration: '30min', icon: '🎯',
    },
    timestamp: Date.now(),
    completed: false,
  }
}

// 生成随机整数
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

// 从数组中随机选择一个元素
export function randomChoice<T>(array: T[]): T {
  return array[randomInt(0, array.length - 1)]
}

// 洗牌算法（Fisher-Yates）
export function shuffle<T>(array: T[]): T[] {
  const result = [...array]
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomInt(0, i)
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

// 获取当前时段
export function getCurrentTimeOfDay(): 'morning' | 'afternoon' | 'evening' {
  const hour = new Date().getHours()
  if (hour >= 5 && hour < 12) return 'morning'
  if (hour >= 12 && hour < 18) return 'afternoon'
  return 'evening'
}

// 根据权重随机选择建议
export function weightedRandomSuggestion(suggestions: Suggestion[]): Suggestion | null {
  if (suggestions.length === 0) return null

  // 简单随机选择，避免连续重复
  const lastId = getLastSuggestionId()
  let filtered = suggestions.filter(s => s.id !== lastId)

  if (filtered.length === 0) {
    filtered = suggestions
  }

  return randomChoice(filtered)
}

// 记录上次选择的建议ID
let lastSuggestionId: string | null = null

function getLastSuggestionId(): string | null {
  return lastSuggestionId
}

export function setLastSuggestionId(id: string): void {
  lastSuggestionId = id
}
