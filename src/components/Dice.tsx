import { useState, useCallback, useEffect, useRef } from 'react'
import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import './Dice.scss'

interface DiceProps {
  onRoll: () => void
  disabled?: boolean
  mode?: 'inspiration' | 'decision'
}

type Phase = 'idle' | 'lift' | 'shake' | 'throw' | 'bounce' | 'settle'

const PHASE_MS: Record<Phase, number> = { idle: 0, lift: 300, shake: 500, throw: 400, bounce: 600, settle: 300 }
const NEXT: Partial<Record<Phase, Phase>> = { idle: 'lift', lift: 'shake', shake: 'throw', throw: 'bounce', bounce: 'settle' }

// 骰子 6 面点数坐标（百分比）
const DOTS = [
  [{ x: 50, y: 50 }],                                                          // 1
  [{ x: 30, y: 30 }, { x: 70, y: 70 }],                                        // 2
  [{ x: 30, y: 30 }, { x: 50, y: 50 }, { x: 70, y: 70 }],                      // 3
  [{ x: 30, y: 30 }, { x: 70, y: 30 }, { x: 30, y: 70 }, { x: 70, y: 70 }],    // 4
  [{ x: 30, y: 30 }, { x: 70, y: 30 }, { x: 50, y: 50 }, { x: 30, y: 70 }, { x: 70, y: 70 }], // 5
  [{ x: 30, y: 25 }, { x: 70, y: 25 }, { x: 30, y: 50 }, { x: 70, y: 50 }, { x: 30, y: 75 }, { x: 70, y: 75 }], // 6
]

// 各面 CSS 旋转
const ROTATIONS = [
  'rotateY(0deg)', 'rotateY(90deg)', 'rotateX(90deg)',
  'rotateX(-90deg)', 'rotateY(-90deg)', 'rotateY(180deg)',
]

// 目标面对应的基础角度
const FACE_ANGLES = [
  { x: 0, y: 0 }, { x: 0, y: -90 }, { x: -90, y: 0 },
  { x: 90, y: 0 }, { x: 0, y: 90 }, { x: 0, y: 180 },
]

// 提示文字
const HINTS: Record<Phase, string> = {
  idle: '', lift: '🎯 准备...', shake: '🎲 摇一摇...', throw: '💫 飞咯~', bounce: '🎊 就快好了...', settle: '✨ 即将揭晓!',
}

const SPARKLE_COUNT = 8

function randomFaceAngle() {
  const face = FACE_ANGLES[Math.floor(Math.random() * FACE_ANGLES.length)]
  const spins = 2 + Math.floor(Math.random() * 2) // 2-3 整圈
  return { x: face.x + 360 * spins, y: face.y + 360 * spins }
}

export default function Dice({ onRoll, disabled, mode = 'inspiration' }: DiceProps) {
  const [phase, setPhase] = useState<Phase>('idle')
  const [rolling, setRolling] = useState(false)
  const [rotation, setRotation] = useState({ x: -25, y: 25 })
  const [sparkles, setSparkles] = useState(false)
  const onRollRef = useRef(onRoll)
  onRollRef.current = onRoll

  // 动画阶段自动推进
  useEffect(() => {
    if (!rolling) return
    const next = NEXT[phase]
    const ms = PHASE_MS[phase]

    if (next === 'throw') setRotation(randomFaceAngle())

    const timer = setTimeout(() => {
      if (next) {
        setPhase(next)
      } else {
        setRolling(false)
        setPhase('idle')
        setSparkles(true)
        onRollRef.current()
        setTimeout(() => setSparkles(false), 800)
      }
    }, ms)

    return () => clearTimeout(timer)
  }, [phase, rolling])

  // 点击摇骰子
  const handleRoll = useCallback(() => {
    if (rolling || disabled) return
    Taro.vibrateShort({ type: 'medium' }).catch(() => {})
    setRolling(true)
    setSparkles(false)
    setPhase('lift')
  }, [rolling, disabled])

  return (
    <View className={`dice-scene ${mode}`}>
      {/* 环境光 */}
      <View className="dice-environment">
        <View className="light-ring" />
        <View className="light-rays" />
      </View>

      {/* 阴影 */}
      <View className={`dice-shadow ${phase}`} />

      {/* 骰子 */}
      <View className={`dice-wrapper ${phase}`} onClick={handleRoll}>
        <View className="dice-perspective">
          <View
            className="dice-body"
            style={{
              transform: phase === 'idle' && !rolling
                ? `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`
                : undefined,
            }}
          >
            {ROTATIONS.map((rot, i) => (
              <View
                key={i}
                className={`dice-face face-${i + 1}`}
                style={{ transform: `${rot} translateZ(var(--dice-size))` }}
              >
                <View className="face-inner">
                  {DOTS[i].map((dot, j) => (
                    <View
                      key={j}
                      className="dice-dot"
                      style={{ left: `${dot.x}%`, top: `${dot.y}%`, transform: 'translate(-50%, -50%)' }}
                    />
                  ))}
                </View>
              </View>
            ))}
            <View className="dice-edge-highlight" />
          </View>
        </View>

        {/* 点击涟漪 */}
        <View className={`dice-ripple ${phase === 'lift' ? 'active' : ''}`} />
      </View>

      {/* 粒子特效 */}
      {sparkles && (
        <View className="sparkle-container">
          {Array.from({ length: SPARKLE_COUNT }).map((_, i) => (
            <View
              key={i}
              className="sparkle"
              style={{
                '--angle': `${i * (360 / SPARKLE_COUNT)}deg`,
                '--delay': `${i * 0.06}s`,
                '--distance': `${60 + Math.random() * 40}px`,
              } as React.CSSProperties}
            />
          ))}
        </View>
      )}

      {/* 提示文字 */}
      <View className={`dice-hint ${phase !== 'idle' ? 'rolling' : ''}`}>
        <Text className="hint-text">
          {rolling
            ? (HINTS[phase] || '')
            : (mode === 'decision' ? '点击骰子做决定' : '点我摇一摇')}
        </Text>
      </View>
    </View>
  )
}
