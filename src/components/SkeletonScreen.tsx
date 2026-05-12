import { View } from '@tarojs/components'
import './SkeletonScreen.scss'

export default function SkeletonScreen() {
  return (
    <View className="skeleton-page">
      <View className="sk-bar" />
      <View className="sk-modes">
        <View className="sk-mode" />
        <View className="sk-mode" />
      </View>
      <View className="sk-tabs" />
      <View className="sk-dice" />
    </View>
  )
}
