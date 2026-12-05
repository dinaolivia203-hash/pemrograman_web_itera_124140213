import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import BookList from './BookList'
import { sampleBooks } from '../../test/testUtils'

function renderList(overrides = {}) {
  const props = {
    books: sampleBooks,
    onEdit: vi.fn(),
    onDelete: vi.fn(),
    onAdd: vi.fn(),
    onResetFilters: vi.fn(),
    hasActiveFilters: false,
    ...overrides,
  }

  render(<BookList {...props} />)
  return props
}

describe('BookList', () => {
  it('merender kartu buku dan meneruskan aksi edit/hapus', async () => {
    const user = userEvent.setup()
    const props = renderList()

    expect(screen.getByText('Bumi Manusia')).toBeInTheDocument()
    expect(screen.queryByText('Dina Olivia')).not.toBeInTheDocument()
    expect(screen.getByText('1980')).toBeInTheDocument()
    expect(screen.getByText('Milikku')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /edit buku bumi manusia/i }))
    expect(props.onEdit).toHaveBeenCalledWith(sampleBooks[0])

    await user.click(screen.getByRole('button', { name: /hapus buku bumi manusia/i }))
    expect(props.onDelete).toHaveBeenCalledWith(sampleBooks[0])
  })

  it('menampilkan empty state khusus saat filter aktif tidak menemukan buku', async () => {
    const user = userEvent.setup()
    const props = renderList({ books: [], hasActiveFilters: true })

    expect(screen.getByText('Buku tidak ditemukan')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /bersihkan filter/i }))
    expect(props.onResetFilters).toHaveBeenCalledTimes(1)
  })

  it('menampilkan ajakan menambah buku saat rak masih kosong', async () => {
    const user = userEvent.setup()
    const props = renderList({ books: [], hasActiveFilters: false })

    expect(screen.getByText('Rak buku masih kosong')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /tambah buku pertama/i }))
    expect(props.onAdd).toHaveBeenCalledTimes(1)
  })
})
