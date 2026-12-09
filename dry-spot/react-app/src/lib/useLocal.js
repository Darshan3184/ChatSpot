import { useEffect, useState } from 'react'

// useState that is saved in the browser's localStorage.
export function useLocal(key, init) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved ? JSON.parse(saved) : init
    } catch {
      return init
    }
  })
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* storage full or blocked */ }
  }, [key, value])
  return [value, setValue]
}
