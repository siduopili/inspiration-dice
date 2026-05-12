// ===== 基础类型 =====

export type Category = 'indoor' | 'outdoor' | 'social' | 'solo' | 'food' | 'exercise' | 'learning'
export type TimeOfDay = 'morning' | 'afternoon' | 'evening'
export type WeatherType = 'sunny' | 'rainy' | 'snowy' | 'hot' | 'cold' | 'cloudy'
export type LocationType = 'home' | 'outside' | 'office'
export type Duration = '5min' | '15min' | '30min' | '1h' | '2h+'

export interface Suggestion {
  id: string
  text: string
  category: Category
  timeOfDay: TimeOfDay[]
  weather: WeatherType[]
  location: LocationType[]
  duration: Duration
  icon: string
}

export interface HistoryRecord {
  id: string
  suggestion: Suggestion
  timestamp: number
  completed: boolean
  rating?: number
}

export interface WeatherData {
  type: WeatherType
  temperature: number
  description: string
}

export interface LocationData {
  latitude: number
  longitude: number
  type: LocationType
}

export interface SavedLocation {
  latitude: number
  longitude: number
  name: string
}

// ===== 常量集合 =====

export const ALL_WEATHER: WeatherType[] = ['sunny', 'rainy', 'snowy', 'cold', 'hot', 'cloudy']
export const ALL_TIMES: TimeOfDay[] = ['morning', 'afternoon', 'evening']
export const ALL_LOCATIONS: LocationType[] = ['home', 'office', 'outside']
export const HOME_OFFICE: LocationType[] = ['home', 'office']

export const CATEGORY_LABELS: Record<Category, string> = {
  indoor: '室内', outdoor: '户外', social: '社交', solo: '独处',
  food: '美食', exercise: '运动', learning: '学习',
}

export const DURATION_LABELS: Record<Duration, string> = {
  '5min': '5分钟', '15min': '15分钟', '30min': '30分钟', '1h': '1小时', '2h+': '2小时+',
}

export const LOCATION_LABELS: Record<LocationType, string> = {
  home: '🏠 家', office: '🏢 公司', outside: '📍 外出',
}

export const RATING_LABELS: Record<number, string> = {
  1: '糟糕', 2: '一般', 3: '还行', 4: '不错', 5: '超棒',
}
