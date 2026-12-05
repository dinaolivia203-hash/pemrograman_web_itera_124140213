import { createContext, useContext } from 'react'

export const BookContext = createContext(null)

/**
 * Hook akses cepat ke state buku global.
 * Sengaja dipisah dari file provider agar Fast Refresh tetap bekerja baik.
 */
export function useBooks() {
  const context = useContext(BookContext)

  if (!context) {
    throw new Error('useBooks harus digunakan di dalam BookProvider.')
  }

  return context
}
