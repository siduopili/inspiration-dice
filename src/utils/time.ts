// 将时间戳转为相对时间描述
export function formatRelativeTime(timestamp: number): string {
  const diff = Date.now() - new Date(timestamp).getTime()

  if (diff < 60_000) return '刚刚'
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)}分钟前`
  if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)}小时前`

  const d = new Date(timestamp)
  return `${d.getMonth() + 1}月${d.getDate()}日`
}
