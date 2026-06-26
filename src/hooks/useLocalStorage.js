import { useState, useEffect } from 'react'

// A small wrapper around localStorage that behaves like useState
// but persists the value across page reloads.
//
// - Reads the initial value from localStorage (or falls back to
//   `initialValue`) once, on first render.
// - Whenever `value` changes, writes it back to localStorage
//   inside a useEffect.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored !== null ? JSON.parse(stored) : initialValue
    } catch (err) {
      console.warn(`Could not read localStorage key "${key}":`, err)
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (err) {
      console.warn(`Could not write localStorage key "${key}":`, err)
    }
  }, [key, value])

  return [value, setValue]
}
