import { useState } from 'react'
import { View, Text, Input } from '@tarojs/components'
import './MyIdeas.scss'

interface MyIdeasProps {
  ideas: string[]
  onChange: (ideas: string[]) => void
  onStart: () => void
}

export default function MyIdeas({ ideas, onChange, onStart }: MyIdeasProps) {
  const [inputValue, setInputValue] = useState('')

  const handleAdd = () => {
    const text = inputValue.trim()
    if (!text) return
    if (ideas.length >= 10) {
      return
    }
    onChange([...ideas, text])
    setInputValue('')
  }

  const handleRemove = (index: number) => {
    const newIdeas = ideas.filter((_, i) => i !== index)
    onChange(newIdeas)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAdd()
    }
  }

  return (
    <View className="my-ideas">
      <View className="ideas-header">
        <Text className="ideas-title">💡 你的想法</Text>
        <Text className="ideas-count">{ideas.length}/10</Text>
      </View>

      <View className="input-row">
        <Input
          className="idea-input"
          type="text"
          placeholder="输入你想做的事..."
          value={inputValue}
          onInput={(e) => setInputValue(e.detail.value)}
          onKeyPress={handleKeyPress}
          maxlength={50}
        />
        <View
          className={`add-btn ${inputValue.trim() ? 'active' : ''}`}
          onClick={handleAdd}
        >
          <Text>+</Text>
        </View>
      </View>

      {ideas.length > 0 && (
        <View className="ideas-list">
          {ideas.map((idea, index) => (
            <View key={index} className="idea-item" style={{
              animationDelay: `${index * 0.05}s`
            }}>
              <View className="idea-number">
                <Text>{index + 1}</Text>
              </View>
              <Text className="idea-text">{idea}</Text>
              <View
                className="remove-btn"
                onClick={() => handleRemove(index)}
              >
                <Text>×</Text>
              </View>
            </View>
          ))}
        </View>
      )}

      {ideas.length >= 2 && (
        <View className="start-btn" onClick={onStart}>
          <Text className="start-text">🎲 开始决策</Text>
          <Text className="start-hint">让骰子帮你选</Text>
        </View>
      )}

      {ideas.length < 2 && ideas.length > 0 && (
        <View className="hint-text">
          <Text>再添加至少 {2 - ideas.length} 个想法</Text>
        </View>
      )}

      {ideas.length === 0 && (
        <View className="empty-state">
          <Text className="empty-icon">✨</Text>
          <Text className="empty-text">添加你犹豫不决的想法</Text>
          <Text className="empty-hint">比如：看剧、打游戏、出去跑步...</Text>
        </View>
      )}
    </View>
  )
}
