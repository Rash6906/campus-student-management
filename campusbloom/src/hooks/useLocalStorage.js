import { useEffect, useState } from 'react'

// Works like useState, but the value is also saved in the browser's localStorage.
// `getInitial` is used the very first time (when nothing has been saved yet).
export function useLocalStorage(key, getInitial, onError) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      if (saved !== null) return JSON.parse(saved)
    } catch {
      // Corrupt or unreadable data: fall back to the starting value.
    }
    return typeof getInitial === 'function' ? getInitial() : getInitial
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      onError?.(error)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, value])

  return [value, setValue]
}
