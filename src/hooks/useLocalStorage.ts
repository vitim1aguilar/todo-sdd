import { useState, useEffect } from 'react'

const STORAGE_KEY = 'todo_sdd_tasks'

export function useLocalStorage<T>(initialValue: T): [T, (value: T) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(STORAGE_KEY)
      return item ? (JSON.parse(item) as T) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(storedValue))
    } catch {
      console.warn('Não foi possível salvar no localStorage.')
    }
  }, [storedValue])

  return [storedValue, setStoredValue]
}
