import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import BookProvider from './BookContext'
import { useBooks } from './useBookContext'

const STORAGE_KEY = 'rak-buku.books.v1'

function ContextHarness() {
  const { books, addBook, updateBook, deleteBook } = useBooks()

  return (
    <div>
      <span data-testid="book-count">{books.length}</span>
      <button
        onClick={() =>
          addBook({
            title: 'Buku Uji',
            author: 'Penulis Uji',
            status: 'wishlist',
            year: '2026',
            notes: 'Catatan uji.',
          })
        }
        type="button"
      >
        Tambah
      </button>
      <button
        onClick={() =>
          updateBook(books[0]?.id, {
            title: 'Buku Uji Diperbarui',
            author: 'Penulis Uji',
            status: 'reading',
            year: '2026',
            notes: 'Sudah diperbarui.',
          })
        }
        type="button"
      >
        Edit pertama
      </button>
      <button onClick={() => deleteBook(books[0]?.id)} type="button">
        Hapus pertama
      </button>
      <ul>
        {books.map((book) => (
          <li key={book.id}>{book.title}</li>
        ))}
      </ul>
    </div>
  )
}

describe('BookContext', () => {
  it('menambah buku dan mempertahankannya di localStorage setelah provider dipasang ulang', async () => {
    const user = userEvent.setup()
    const firstRender = render(
      <BookProvider>
        <ContextHarness />
      </BookProvider>,
    )

    expect(screen.getByTestId('book-count')).toHaveTextContent('6')

    await user.click(screen.getByRole('button', { name: 'Tambah' }))

    expect(screen.getByTestId('book-count')).toHaveTextContent('7')
    expect(screen.getByText('Buku Uji')).toBeInTheDocument()

    await waitFor(() => {
      const savedBooks = JSON.parse(window.localStorage.getItem(STORAGE_KEY))
      expect(savedBooks).toHaveLength(7)
      expect(savedBooks[0].title).toBe('Buku Uji')
    })

    firstRender.unmount()

    render(
      <BookProvider>
        <ContextHarness />
      </BookProvider>,
    )

    expect(screen.getByTestId('book-count')).toHaveTextContent('7')
    expect(screen.getByText('Buku Uji')).toBeInTheDocument()
  })

  it('mengedit lalu menghapus buku melalui state context', async () => {
    const user = userEvent.setup()

    render(
      <BookProvider>
        <ContextHarness />
      </BookProvider>,
    )

    await user.click(screen.getByRole('button', { name: 'Edit pertama' }))

    expect(screen.getByText('Buku Uji Diperbarui')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Hapus pertama' }))

    expect(screen.queryByText('Buku Uji Diperbarui')).not.toBeInTheDocument()
    expect(screen.getByTestId('book-count')).toHaveTextContent('5')

    await waitFor(() => {
      expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY))).toHaveLength(5)
    })
  })
})
