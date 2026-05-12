import Taro from '@tarojs/taro'
import { LocationData, LocationType, SavedLocation } from '../types'

// 保存位置的键名
const HOME_KEY = 'location_home'
const OFFICE_KEY = 'location_office'

// 获取位置
export async function getLocation(): Promise<LocationData | null> {
  try {
    // 先检查权限
    const setting = await Taro.getSetting()

    if (setting.authSetting['scope.userLocation'] === false) {
      // 用户拒绝过权限，引导开启
      const modal = await Taro.showModal({
        title: '需要位置权限',
        content: '为了给你推荐更合适的活动，请允许获取位置信息',
        confirmText: '去设置'
      })

      if (modal.confirm) {
        await Taro.openSetting()
        // 重新检查权限
        const newSetting = await Taro.getSetting()
        if (!newSetting.authSetting['scope.userLocation']) {
          return null
        }
      } else {
        return null
      }
    }

    // 获取位置
    const location = await Taro.getLocation({
      type: 'gcj02',
      isHighAccuracy: false
    })

    return {
      latitude: location.latitude,
      longitude: location.longitude,
      type: guessLocationType(location.latitude, location.longitude)
    }
  } catch (error) {
    console.error('获取位置失败:', error)
    return null
  }
}

// 计算两点之间的距离（米）
function getDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371000
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

// 根据经纬度猜测位置类型
function guessLocationType(latitude: number, longitude: number): LocationType {
  const saved = getSavedLocations()

  // 如果有保存的家位置，检查距离
  if (saved.home) {
    const dist = getDistance(latitude, longitude, saved.home.latitude, saved.home.longitude)
    if (dist < 500) return 'home'  // 500米内认为在家
  }

  // 如果有保存的公司位置，检查距离
  if (saved.office) {
    const dist = getDistance(latitude, longitude, saved.office.latitude, saved.office.longitude)
    if (dist < 500) return 'office'  // 500米内认为在公司
  }

  // 简化：根据时间猜测
  const hour = new Date().getHours()

  if (hour >= 9 && hour < 18) {
    return 'office'  // 工作时间默认在公司
  } else if (hour >= 22 || hour < 7) {
    return 'home'    // 深夜/凌晨默认在家
  } else {
    return 'outside' // 其他时间默认外出
  }
}

// 保存常用位置
export function saveHomeLocation(latitude: number, longitude: number): void {
  const data: SavedLocation = { latitude, longitude, name: '家' }
  Taro.setStorageSync(HOME_KEY, JSON.stringify(data))
}

export function saveOfficeLocation(latitude: number, longitude: number): void {
  const data: SavedLocation = { latitude, longitude, name: '公司' }
  Taro.setStorageSync(OFFICE_KEY, JSON.stringify(data))
}

export function getSavedLocations(): { home?: SavedLocation, office?: SavedLocation } {
  try {
    const home = Taro.getStorageSync(HOME_KEY)
    const office = Taro.getStorageSync(OFFICE_KEY)
    return {
      home: home ? JSON.parse(home) : undefined,
      office: office ? JSON.parse(office) : undefined
    }
  } catch {
    return {}
  }
}

// 保存当前位置为家或公司
export async function saveCurrentLocationAs(type: 'home' | 'office'): Promise<boolean> {
  try {
    const location = await Taro.getLocation({
      type: 'gcj02',
      isHighAccuracy: false
    })

    if (type === 'home') {
      saveHomeLocation(location.latitude, location.longitude)
    } else {
      saveOfficeLocation(location.latitude, location.longitude)
    }

    return true
  } catch (error) {
    console.error('保存位置失败:', error)
    return false
  }
}
