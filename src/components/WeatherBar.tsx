import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { WeatherData, LocationData, LOCATION_LABELS } from '../types'
import { saveCurrentLocationAs } from '../services/location'
import './WeatherBar.scss'

interface WeatherBarProps {
  weather: WeatherData | null
  location: LocationData | null
  error: boolean
  onRetry: () => void
}

export default function WeatherBar({ weather, location, error, onRetry }: WeatherBarProps) {
  const handleLocate = () => {
    Taro.showActionSheet({
      itemList: ['保存当前位置为家', '保存当前位置为公司'],
    }).then(res => {
      const type = res.tapIndex === 0 ? 'home' : 'office'
      Taro.vibrateShort({ type: 'medium' }).catch(() => {})
      saveCurrentLocationAs(type).then(ok => {
        Taro.showToast({
          title: ok ? `已保存为${type === 'home' ? '家' : '公司'}` : '保存失败',
          icon: ok ? 'success' : 'none',
        })
      })
    }).catch(() => {})
  }

  return (
    <View className="weather-bar">
      {weather ? (
        <>
          <Text className="weather-text">{weather.description} {weather.temperature}°C</Text>
          <View className="location-info" onClick={handleLocate}>
            {location && <Text className="location-text">{LOCATION_LABELS[location.type]}</Text>}
            <Text className="location-setting">⚙️</Text>
          </View>
        </>
      ) : error ? (
        <View className="weather-error" onClick={onRetry}>
          <Text className="error-text">天气获取失败，点击重试</Text>
        </View>
      ) : (
        <Text className="weather-text">获取天气中...</Text>
      )}
    </View>
  )
}
