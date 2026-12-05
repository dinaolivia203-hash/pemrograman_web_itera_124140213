import { MemoryRouter } from 'react-router-dom'
import { render } from '@testing-library/react'
import BookProvider from '../context/BookContext'

export const sampleBooks = [
  {
    id: 'book-1',
    title: 'Bumi Manusia',
    author: 'Dina Olivia',
    status: 'owned',
    year: '1980',
    notes: 'Novel sejarah.',
    createdAt: '2026-11-02T09:15:00.000Z',
  },
  {
    id: 'book-2',
    title: 'Filosofi Teras',
    author: 'Hanung Akbar Pramusintho',
    status: 'reading',
    year: '2018',
    notes: 'Sedang dibaca.',
    createdAt: '2026-11-08T13:40:00.000Z',
  },
  {
    id: 'book-3',
    title: 'Laut Bercerita',
    author: 'Tarisa Menova',
    status: 'wishlist',
    year: '2017',
    notes: 'Ingin dibeli.',
    createdAt: '2026-11-18T16:05:00.000Z',
  },
]

/**
 * Helper pengujian agar komponen yang memakai Router dan Context
 * bisa dirender dengan konfigurasi yang konsisten.
 */
export function renderWithProviders(ui, { route = '/' } = {}) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <BookProvider>{ui}</BookProvider>
    </MemoryRouter>,
  )
}
