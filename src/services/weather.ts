import Taro from '@tarojs/taro'
import { WeatherData, WeatherType } from '../types'

// wttr.in 天气 API（免费，无需注册）
const WEATHER_API = 'https://wttr.in'

// 获取天气数据
export async function getWeather(latitude: number, longitude: number): Promise<WeatherData> {
  try {
    const response = await Taro.request({
      url: `${WEATHER_API}/${latitude},${longitude}?format=j1`,
      method: 'GET'
    })

    const data = response.data
    const current = data.current_condition[0]

    // 解析天气类型
    const weatherCode = parseInt(current.weatherCode)
    const temperature = parseInt(current.temp_C)

    return {
      type: parseWeatherType(weatherCode, temperature),
      temperature,
      description: current.lang_zh?.[0]?.value || current.weatherDesc[0].value
    }
  } catch (error) {
    console.error('获取天气失败:', error)
    // 返回默认值
    return {
      type: 'sunny',
      temperature: 25,
      description: '晴天'
    }
  }
}

// 解析天气代码为类型
function parseWeatherType(code: number, temp: number): WeatherType {
  // 温度判断
  if (temp >= 35) return 'hot'
  if (temp <= 5) return 'cold'

  // 天气代码判断（wttr.in 天气代码）
  // 参考：https://github.com/chubin/wttr.in
  if (code >= 200 && code < 300) return 'rainy'  // 雷雨
  if (code >= 300 && code < 400) return 'rainy'  // 毛毛雨
  if (code >= 500 && code < 600) return 'rainy'  // 雨
  if (code >= 600 && code < 700) return 'snowy'  // 雪
  if (code >= 700 && code < 800) return 'cloudy'  // 雾霾
  if (code === 800) return 'sunny'               // 晴天
  if (code > 800) return 'cloudy'                // 多云

  return 'sunny'
}
