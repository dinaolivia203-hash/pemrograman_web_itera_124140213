import { useCallback, useEffect, useState } from 'react'

function resolveInitialValue(initialValue) {
  return typeof initialValue === 'function' ? initialValue() : initialValue
}

function readStoredValue(key, initialValue) {
  if (typeof window === 'undefined' || !window.localStorage) {
    return resolveInitialValue(initialValue)
  }

  try {
    const rawValue = window.localStorage.getItem(key)
    return rawValue === null ? resolveInitialValue(initialValue) : JSON.parse(rawValue)
  } catch (error) {
    // Data yang rusak/tidak bisa dibaca tidak boleh membuat aplikasi crash.
    console.warn(`Gagal membaca localStorage untuk key "${key}".`, error)
    return resolveInitialValue(initialValue)
  }
}

/**
 * Custom hook generik untuk state yang otomatis disimpan ke localStorage.
 * Hook ini juga mendengarkan event "storage" agar beberapa tab tetap sinkron.
 */
export default function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => readStoredValue(key, initialValue))
  const [storageError, setStorageError] = useState(null)

  useEffect(() => {
    if (typeof window === 'undefined' || !window.localStorage) return

    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue))
    } catch (error) {
      // Contoh kasus: kuota penyimpanan penuh atau localStorage diblokir.
      setStorageError(error)
      console.warn(`Gagal menyimpan localStorage untuk key "${key}".`, error)
    }
  }, [key, storedValue])

  useEffect(() => {
    if (typeof window === 'undefined') return undefined

    const handleStorage = (event) => {
      if (event.key !== key) return

      try {
        setStoredValue(event.newValue === null ? resolveInitialValue(initialValue) : JSON.parse(event.newValue))
      } catch (error) {
        console.warn(`Event storage untuk key "${key}" berisi data yang tidak valid.`, error)
      }
    }

    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [key, initialValue])

  const setValue = useCallback((value) => {
    setStoredValue((currentValue) => (typeof value === 'function' ? value(currentValue) : value))
  }, [])

  return [storedValue, setValue, storageError]
}
