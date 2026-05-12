import { useState, useEffect, useCallback } from 'react'
import { getIdeas, saveIdeas } from '../utils/storage'

export function useIdeas() {
  const [ideas, setIdeas] = useState<string[]>([])

  useEffect(() => {
    setIdeas(getIdeas())
  }, [])

  useEffect(() => {
    saveIdeas(ideas)
  }, [ideas])

  const setter = useCallback((value: string[] | ((prev: string[]) => string[])) => {
    setIdeas(value)
  }, [])

  return { ideas, setIdeas: setter } as const
}
