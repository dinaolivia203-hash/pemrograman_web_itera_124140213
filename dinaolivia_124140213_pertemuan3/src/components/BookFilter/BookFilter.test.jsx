import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import BookFilter from './BookFilter'

function renderFilter(overrides = {}) {
  const props = {
    searchTerm: '',
    onSearchChange: vi.fn(),
    statusFilter: 'all',
    onStatusChange: vi.fn(),
    counts: { all: 6, owned: 2, reading: 2, wishlist: 2 },
    sortBy: 'newest',
    onSortChange: vi.fn(),
    resultCount: 6,
    ...overrides,
  }

  render(<BookFilter {...props} />)
  return props
}

describe('BookFilter', () => {
  it('meneruskan kata kunci pencarian, status, dan pilihan urutan ke parent', async () => {
    const user = userEvent.setup()
    const props = renderFilter()

    fireEvent.change(screen.getByLabelText(/cari buku/i), { target: { value: 'leila' } })
    expect(props.onSearchChange).toHaveBeenLastCalledWith('leila')

    await user.click(screen.getByRole('button', { name: /dibaca/i }))
    expect(props.onStatusChange).toHaveBeenCalledWith('reading')

    fireEvent.change(screen.getByLabelText(/urutkan/i), { target: { value: 'title' } })
    expect(props.onSortChange).toHaveBeenCalledWith('title')
  })

  it('menampilkan jumlah tiap status dan jumlah hasil', () => {
    renderFilter({ searchTerm: 'bumi', statusFilter: 'owned', resultCount: 1 })

    expect(within(screen.getByRole('button', { name: /semua/i })).getByText('6')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /milik/i })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText(/buku ditampilkan/i)).toHaveTextContent('1 buku ditampilkan')
    expect(screen.getByRole('button', { name: /hapus kata kunci/i })).toBeInTheDocument()
  })
})
