import { useEffect, useState } from 'react'

// State that is saved on the phone (localStorage) and restored next time.
export function useSaved<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? (JSON.parse(raw) as T) : initial
    } catch {
      return initial
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* storage not available */
    }
  }, [key, value])

  return [value, setValue] as const
}
