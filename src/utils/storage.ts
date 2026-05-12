import Taro from '@tarojs/taro'
import { HistoryRecord } from '../types'

const STORAGE_KEY = 'inspiration_dice_history'

// 获取所有历史记录
export function getHistory(): HistoryRecord[] {
  try {
    const data = Taro.getStorageSync(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

// 保存历史记录
export function saveHistory(record: HistoryRecord): void {
  const history = getHistory()
  history.unshift(record)

  // 只保留最近 100 条记录
  if (history.length > 100) {
    history.pop()
  }

  Taro.setStorageSync(STORAGE_KEY, JSON.stringify(history))
}

// 更新历史记录（标记完成、评分等）
export function updateHistory(id: string, updates: Partial<HistoryRecord>): void {
  const history = getHistory()
  const index = history.findIndex(h => h.id === id)

  if (index !== -1) {
    history[index] = { ...history[index], ...updates }
    Taro.setStorageSync(STORAGE_KEY, JSON.stringify(history))
  }
}

// 删除历史记录
export function deleteHistory(id: string): void {
  const history = getHistory()
  const filtered = history.filter(h => h.id !== id)
  Taro.setStorageSync(STORAGE_KEY, JSON.stringify(filtered))
}

// 清空历史记录
export function clearHistory(): void {
  Taro.removeStorageSync(STORAGE_KEY)
}

// ===== 想法管理（决策模式） =====

const IDEAS_KEY = 'inspiration_dice_ideas'

export function getIdeas(): string[] {
  try {
    const data = Taro.getStorageSync(IDEAS_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

export function saveIdeas(ideas: string[]): void {
  Taro.setStorageSync(IDEAS_KEY, JSON.stringify(ideas))
}
