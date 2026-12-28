import { useCallback, useEffect, useState } from 'react'

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored ? JSON.parse(stored) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* storage full or blocked: the app keeps working in memory */
    }
  }, [key, value])

  const update = useCallback((next) => {
    setValue((current) => (typeof next === 'function' ? next(current) : next))
  }, [])

  return [value, update]
}
