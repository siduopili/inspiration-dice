import { Suggestion, TimeOfDay, WeatherType, LocationType, ALL_WEATHER, ALL_TIMES, ALL_LOCATIONS, HOME_OFFICE } from '../types'

// 简写常量 — 让每条建议的字段只用例外值
const W = ALL_WEATHER      // 全部天气
const T = ALL_TIMES         // 全部时段
const L = ALL_LOCATIONS     // 全部位置
const H = ['home'] as LocationType[]
const HO = HOME_OFFICE      // 家里或公司
const O = ['outside'] as LocationType[]

type RawSuggestion = Omit<Suggestion, 'timeOfDay' | 'weather' | 'location'> & {
  timeOfDay?: TimeOfDay[]
  weather?: WeatherType[]
  location?: LocationType[]
}

// 补全默认值：未指定则代表全部适用
function build(raw: RawSuggestion): Suggestion {
  return {
    ...raw,
    timeOfDay: raw.timeOfDay ?? T,
    weather: raw.weather ?? W,
    location: raw.location ?? L,
  }
}

export const suggestions: Suggestion[] = [
  // ===== 室内 — 17条 =====
  build({ id: 'indoor-001', text: '泡一杯茶，读 30 页书', category: 'indoor', location: H, duration: '30min', icon: '📚' }),
  build({ id: 'indoor-002', text: '整理一个抽屉', category: 'indoor', location: H, timeOfDay: ['morning', 'afternoon'], duration: '15min', icon: '🗄️' }),
  build({ id: 'indoor-003', text: '学一首新歌的吉他指法', category: 'indoor', location: H, timeOfDay: ['afternoon', 'evening'], duration: '1h', icon: '🎸' }),
  build({ id: 'indoor-004', text: '做 20 分钟拉伸', category: 'indoor', location: HO, duration: '15min', icon: '🧘' }),
  build({ id: 'indoor-005', text: '给植物浇水并修剪枯叶', category: 'indoor', location: H, timeOfDay: ['morning'], weather: ['sunny', 'cloudy'], duration: '15min', icon: '🌱' }),
  build({ id: 'indoor-006', text: '画一幅简笔画', category: 'indoor', location: H, timeOfDay: ['afternoon', 'evening'], weather: ['rainy', 'snowy', 'cold', 'cloudy'], duration: '30min', icon: '🎨' }),
  build({ id: 'indoor-007', text: '写三件今天感恩的事', category: 'indoor', location: H, timeOfDay: ['evening'], duration: '5min', icon: '📝' }),
  build({ id: 'indoor-008', text: '学一个魔术小把戏', category: 'indoor', location: H, timeOfDay: ['afternoon', 'evening'], weather: ['rainy', 'snowy', 'cold', 'cloudy'], duration: '30min', icon: '🎩' }),
  build({ id: 'indoor-009', text: '整理手机相册，删除重复照片', category: 'indoor', location: HO, timeOfDay: ['evening'], duration: '15min', icon: '📱' }),
  build({ id: 'indoor-010', text: '做一组平板支撑挑战', category: 'indoor', location: H, timeOfDay: ['morning', 'afternoon'], duration: '5min', icon: '💪' }),
  build({ id: 'indoor-011', text: '折一只纸鹤', category: 'indoor', location: H, timeOfDay: ['afternoon', 'evening'], weather: ['rainy', 'snowy', 'cold', 'cloudy'], duration: '15min', icon: '🕊️' }),
  build({ id: 'indoor-012', text: '用乐高拼一个小作品', category: 'indoor', location: H, timeOfDay: ['afternoon', 'evening'], weather: ['rainy', 'snowy', 'cold', 'hot', 'cloudy'], duration: '1h', icon: '🧱' }),
  build({ id: 'indoor-013', text: '整理书架，重新排列书籍', category: 'indoor', location: H, timeOfDay: ['morning', 'afternoon'], duration: '30min', icon: '📚' }),
  build({ id: 'indoor-014', text: '练习书法 20 分钟', category: 'indoor', location: H, weather: ['rainy', 'snowy', 'cold', 'cloudy'], duration: '15min', icon: '✒️' }),
  build({ id: 'indoor-015', text: '给房间换一种布置', category: 'indoor', location: H, timeOfDay: ['afternoon'], duration: '1h', icon: '🛋️' }),
  build({ id: 'indoor-016', text: '整理桌面，清理杂物', category: 'indoor', location: HO, timeOfDay: ['morning', 'afternoon'], duration: '15min', icon: '🧹' }),
  build({ id: 'indoor-017', text: '给绿植换盆或施肥', category: 'indoor', location: H, timeOfDay: ['morning'], weather: ['sunny', 'cloudy'], duration: '30min', icon: '🌿' }),

  // ===== 户外 — 15条 =====
  build({ id: 'outdoor-001', text: '散步 20 分钟，观察路边的花', category: 'outdoor', location: O, timeOfDay: ['morning', 'afternoon'], weather: ['sunny', 'cloudy'], duration: '30min', icon: '🚶' }),
  build({ id: 'outdoor-002', text: '骑自行车绕小区一圈', category: 'outdoor', location: O, timeOfDay: ['morning', 'afternoon'], weather: ['sunny', 'cloudy'], duration: '30min', icon: '🚲' }),
  build({ id: 'outdoor-003', text: '找个长椅坐下来看云', category: 'outdoor', location: O, timeOfDay: ['afternoon'], weather: ['sunny', 'cloudy'], duration: '15min', icon: '☁️' }),
  build({ id: 'outdoor-004', text: '去公园拍 5 张风景照', category: 'outdoor', location: O, timeOfDay: ['morning', 'afternoon'], weather: ['sunny', 'cloudy'], duration: '30min', icon: '📸' }),
  build({ id: 'outdoor-005', text: '雨天撑伞散步，听雨声', category: 'outdoor', location: O, timeOfDay: ['morning', 'afternoon'], weather: ['rainy'], duration: '15min', icon: '🌧️' }),
  build({ id: 'outdoor-006', text: '去附近的咖啡店坐坐', category: 'outdoor', location: O, timeOfDay: ['afternoon'], weather: ['sunny', 'rainy', 'cloudy'], duration: '1h', icon: '☕' }),
  build({ id: 'outdoor-007', text: '跑 3 公里', category: 'outdoor', location: O, timeOfDay: ['morning'], weather: ['sunny', 'cloudy'], duration: '30min', icon: '🏃' }),
  build({ id: 'outdoor-008', text: '去超市买一种没吃过的水果', category: 'outdoor', location: O, timeOfDay: ['afternoon'], weather: ['sunny', 'rainy', 'cloudy'], duration: '30min', icon: '🍎' }),
  build({ id: 'outdoor-009', text: '在阳台晒 15 分钟太阳', category: 'outdoor', location: H, timeOfDay: ['morning'], weather: ['sunny'], duration: '15min', icon: '☀️' }),
  build({ id: 'outdoor-010', text: '雪天出去堆个小雪人', category: 'outdoor', location: O, timeOfDay: ['afternoon'], weather: ['snowy'], duration: '30min', icon: '⛄' }),
  build({ id: 'outdoor-011', text: '去图书馆坐一下午', category: 'outdoor', location: O, timeOfDay: ['afternoon'], weather: ['sunny', 'rainy', 'cloudy'], duration: '2h+', icon: '🏛️' }),
  build({ id: 'outdoor-012', text: '找一家没去过的餐厅吃饭', category: 'outdoor', location: O, timeOfDay: ['afternoon', 'evening'], weather: ['sunny', 'rainy', 'cloudy'], duration: '1h', icon: '🍴' }),
  build({ id: 'outdoor-013', text: '去博物馆或美术馆看看', category: 'outdoor', location: O, timeOfDay: ['morning', 'afternoon'], weather: ['sunny', 'rainy', 'cloudy'], duration: '2h+', icon: '🖼️' }),
  build({ id: 'outdoor-014', text: '在公园里做 10 分钟冥想', category: 'outdoor', location: O, timeOfDay: ['morning'], weather: ['sunny', 'cloudy'], duration: '15min', icon: '🧘' }),
  build({ id: 'outdoor-015', text: '逛一逛附近的花店', category: 'outdoor', location: O, timeOfDay: ['afternoon'], weather: ['sunny', 'cloudy'], duration: '30min', icon: '💐' }),

  // ===== 社交 — 8条 =====
  build({ id: 'social-001', text: '给一个很久没联系的朋友发条消息', category: 'social', timeOfDay: ['afternoon', 'evening'], duration: '5min', icon: '💬' }),
  build({ id: 'social-002', text: '约朋友下周吃顿饭', category: 'social', location: HO, timeOfDay: ['afternoon', 'evening'], duration: '5min', icon: '🍽️' }),
  build({ id: 'social-003', text: '给家人打个电话聊 10 分钟', category: 'social', location: HO, timeOfDay: ['evening'], duration: '15min', icon: '📞' }),
  build({ id: 'social-004', text: '写一张明信片给朋友', category: 'social', location: H, timeOfDay: ['afternoon'], duration: '15min', icon: '✉️' }),
  build({ id: 'social-005', text: '发一条有趣的朋友圈', category: 'social', timeOfDay: ['afternoon', 'evening'], duration: '5min', icon: '📱' }),
  build({ id: 'social-006', text: '给朋友写一段感谢的话', category: 'social', location: HO, timeOfDay: ['evening'], duration: '15min', icon: '💌' }),
  build({ id: 'social-007', text: '组织一次小型聚会', category: 'social', location: H, timeOfDay: ['afternoon', 'evening'], weather: ['sunny', 'cloudy'], duration: '2h+', icon: '🎉' }),
  build({ id: 'social-008', text: '给同事带一杯咖啡', category: 'social', location: ['office'], timeOfDay: ['morning'], duration: '15min', icon: '☕' }),

  // ===== 独处 — 11条 =====
  build({ id: 'solo-001', text: '闭眼冥想 5 分钟', category: 'solo', location: HO, timeOfDay: ['morning', 'evening'], duration: '5min', icon: '🧠' }),
  build({ id: 'solo-002', text: '戴上耳机听一首纯音乐', category: 'solo', location: HO, timeOfDay: ['afternoon', 'evening'], duration: '5min', icon: '🎵' }),
  build({ id: 'solo-003', text: '写下今天的三个小目标', category: 'solo', location: HO, timeOfDay: ['morning'], duration: '5min', icon: '🎯' }),
  build({ id: 'solo-004', text: '泡个热水澡', category: 'solo', location: H, timeOfDay: ['evening'], weather: ['rainy', 'snowy', 'cold'], duration: '30min', icon: '🛁' }),
  build({ id: 'solo-005', text: '做 10 分钟深呼吸练习', category: 'solo', location: HO, timeOfDay: ['morning', 'evening'], duration: '5min', icon: '🌬️' }),
  build({ id: 'solo-006', text: '翻看老照片回忆美好时光', category: 'solo', location: H, timeOfDay: ['evening'], weather: ['rainy', 'snowy', 'cold', 'cloudy'], duration: '30min', icon: '📷' }),
  build({ id: 'solo-007', text: '做 15 分钟面部按摩', category: 'solo', location: H, timeOfDay: ['evening'], duration: '15min', icon: '💆' }),
  build({ id: 'solo-008', text: '写一页日记', category: 'solo', location: H, timeOfDay: ['evening'], duration: '15min', icon: '📓' }),
  build({ id: 'solo-009', text: '做一个心愿清单', category: 'solo', location: H, timeOfDay: ['afternoon', 'evening'], weather: ['rainy', 'snowy', 'cloudy'], duration: '30min', icon: '⭐' }),
  build({ id: 'solo-010', text: '放下手机 30 分钟', category: 'solo', location: HO, duration: '30min', icon: '📵' }),
  build({ id: 'solo-011', text: '做 5 分钟眼保健操', category: 'solo', location: HO, duration: '5min', icon: '👁️' }),

  // ===== 美食 — 9条 =====
  build({ id: 'food-001', text: '尝试做一道新菜', category: 'food', location: H, timeOfDay: ['afternoon'], duration: '1h', icon: '👨‍🍳' }),
  build({ id: 'food-002', text: '烤一盘饼干', category: 'food', location: H, timeOfDay: ['afternoon'], weather: ['rainy', 'snowy', 'cold', 'cloudy'], duration: '1h', icon: '🍪' }),
  build({ id: 'food-003', text: '调一杯创意饮品', category: 'food', location: H, timeOfDay: ['afternoon', 'evening'], weather: ['sunny', 'hot'], duration: '15min', icon: '🍹' }),
  build({ id: 'food-004', text: '煮一锅热汤', category: 'food', location: H, timeOfDay: ['afternoon'], weather: ['rainy', 'snowy', 'cold'], duration: '1h', icon: '🍲' }),
  build({ id: 'food-005', text: '尝试一种新的茶饮', category: 'food', location: H, timeOfDay: ['afternoon'], duration: '15min', icon: '🍵' }),
  build({ id: 'food-006', text: '做一份精致的早餐', category: 'food', location: H, timeOfDay: ['morning'], duration: '30min', icon: '🥞' }),
  build({ id: 'food-007', text: '做一杯手冲咖啡', category: 'food', location: H, timeOfDay: ['morning', 'afternoon'], weather: ['sunny', 'rainy', 'snowy', 'cold', 'cloudy'], duration: '15min', icon: '☕' }),
  build({ id: 'food-008', text: '尝试做甜点', category: 'food', location: H, timeOfDay: ['afternoon'], weather: ['rainy', 'snowy', 'cold', 'cloudy'], duration: '1h', icon: '🍰' }),
  build({ id: 'food-009', text: '调制一杯鸡尾酒', category: 'food', location: H, timeOfDay: ['evening'], duration: '15min', icon: '🍸' }),

  // ===== 运动 — 8条 =====
  build({ id: 'exercise-001', text: '做 50 个开合跳', category: 'exercise', location: H, timeOfDay: ['morning', 'afternoon'], duration: '5min', icon: '🤸' }),
  build({ id: 'exercise-002', text: '做 20 个俯卧撑', category: 'exercise', location: HO, timeOfDay: ['morning', 'afternoon'], duration: '5min', icon: '💪' }),
  build({ id: 'exercise-003', text: '跟着视频做 10 分钟瑜伽', category: 'exercise', location: H, timeOfDay: ['morning', 'evening'], duration: '15min', icon: '🧘' }),
  build({ id: 'exercise-004', text: '跳绳 100 下', category: 'exercise', location: ['home', 'outside'], timeOfDay: ['morning', 'afternoon'], weather: ['sunny', 'cloudy'], duration: '15min', icon: '⏭️' }),
  build({ id: 'exercise-005', text: '做一组深蹲', category: 'exercise', location: HO, timeOfDay: ['morning', 'afternoon'], duration: '5min', icon: '🦵' }),
  build({ id: 'exercise-006', text: '做 3 分钟平板支撑', category: 'exercise', location: HO, timeOfDay: ['morning', 'afternoon'], duration: '5min', icon: '🏋️' }),
  build({ id: 'exercise-007', text: '做 20 个仰卧起坐', category: 'exercise', location: H, timeOfDay: ['morning', 'afternoon'], duration: '5min', icon: '💪' }),
  build({ id: 'exercise-008', text: '做 10 分钟有氧操', category: 'exercise', location: H, timeOfDay: ['morning', 'afternoon'], duration: '15min', icon: '💃' }),

  // ===== 学习 — 10条 =====
  build({ id: 'learning-001', text: '学习 5 个新外语单词', category: 'learning', location: HO, duration: '15min', icon: '📖' }),
  build({ id: 'learning-002', text: '看一个 TED 演讲', category: 'learning', location: H, timeOfDay: ['afternoon', 'evening'], weather: ['rainy', 'snowy', 'cold', 'cloudy'], duration: '30min', icon: '🎤' }),
  build({ id: 'learning-003', text: '读一篇科技文章', category: 'learning', duration: '15min', icon: '📰' }),
  build({ id: 'learning-004', text: '练习打字 10 分钟', category: 'learning', location: HO, timeOfDay: ['afternoon'], duration: '15min', icon: '⌨️' }),
  build({ id: 'learning-005', text: '学做一道菜的教程', category: 'learning', location: H, timeOfDay: ['afternoon'], weather: ['rainy', 'snowy', 'cold', 'cloudy'], duration: '30min', icon: '📺' }),
  build({ id: 'learning-006', text: '写一段小程序代码', category: 'learning', location: H, timeOfDay: ['afternoon', 'evening'], duration: '1h', icon: '💻' }),
  build({ id: 'learning-007', text: '听一期播客', category: 'learning', timeOfDay: ['morning', 'afternoon', 'evening'], duration: '30min', icon: '🎙️' }),
  build({ id: 'learning-008', text: '学习 10 个新成语', category: 'learning', location: HO, timeOfDay: ['morning', 'afternoon'], duration: '15min', icon: '📖' }),
  build({ id: 'learning-009', text: '看一部纪录片', category: 'learning', location: H, timeOfDay: ['evening'], weather: ['rainy', 'snowy', 'cold', 'cloudy'], duration: '2h+', icon: '🎬' }),
  build({ id: 'learning-010', text: '练习画画 20 分钟', category: 'learning', location: H, timeOfDay: ['afternoon', 'evening'], weather: ['rainy', 'snowy', 'cold', 'cloudy'], duration: '15min', icon: '🎨' }),
]

// 过滤建议
export function filterSuggestions(
  timeOfDay?: TimeOfDay,
  weather?: WeatherType,
  location?: LocationType,
): Suggestion[] {
  return suggestions.filter(s => {
    if (timeOfDay && !s.timeOfDay.includes(timeOfDay)) return false
    if (weather && !s.weather.includes(weather)) return false
    if (location && !s.location.includes(location)) return false
    return true
  })
}
