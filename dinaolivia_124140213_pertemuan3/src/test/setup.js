import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// jsdom tidak mengimplementasikan scrollTo; dipakai oleh ScrollToTop di App.
window.scrollTo = vi.fn()

afterEach(() => {
  cleanup()
  window.localStorage.clear()
})
