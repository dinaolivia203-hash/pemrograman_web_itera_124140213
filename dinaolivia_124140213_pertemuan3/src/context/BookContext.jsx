import { useCallback, useEffect, useMemo } from 'react'
import PropTypes from 'prop-types'
import initialBooks from '../data/initialBooks'
import useLocalStorage from '../hooks/useLocalStorage'
import { BookContext } from './useBookContext'
import { BOOK_STATUSES, createBookId } from '../utils/bookStatus'

const STORAGE_KEY = 'rak-buku.books.v1'

function normalizeBookInput(book) {
  return {
    title: String(book.title || '').trim(),
    author: String(book.author || '').trim(),
    status: BOOK_STATUSES.includes(book.status) ? book.status : 'owned',
    year: String(book.year || '').trim(),
    notes: String(book.notes || '').trim(),
  }
}

/**
 * BookProvider menyimpan seluruh data buku dan operasi CRUD.
 * Data otomatis dipersistenkan melalui custom hook useLocalStorage.
 */
export default function BookProvider({ children }) {
  const [books, setBooks, storageError] = useLocalStorage(STORAGE_KEY, initialBooks)

  useEffect(() => {
    // Pengaman jika isi localStorage pernah diubah manual menjadi bukan array.
    if (!Array.isArray(books)) {
      setBooks(initialBooks)
    }
  }, [books, setBooks])

  const addBook = useCallback(
    (bookInput) => {
      const newBook = {
        ...normalizeBookInput(bookInput),
        id: createBookId(),
        createdAt: new Date().toISOString(),
      }

      setBooks((currentBooks) => [newBook, ...currentBooks])
      return newBook
    },
    [setBooks],
  )

  const updateBook = useCallback(
    (bookId, bookInput) => {
      setBooks((currentBooks) =>
        currentBooks.map((book) =>
          book.id === bookId
            ? {
                ...book,
                ...normalizeBookInput(bookInput),
                id: book.id,
                createdAt: book.createdAt,
              }
            : book,
        ),
      )
    },
    [setBooks],
  )

  const deleteBook = useCallback(
    (bookId) => {
      setBooks((currentBooks) => currentBooks.filter((book) => book.id !== bookId))
    },
    [setBooks],
  )

  const value = useMemo(
    () => ({
      books: Array.isArray(books) ? books : [],
      addBook,
      updateBook,
      deleteBook,
      storageError,
    }),
    [books, addBook, updateBook, deleteBook, storageError],
  )

  return <BookContext.Provider value={value}>{children}</BookContext.Provider>
}

BookProvider.propTypes = {
  children: PropTypes.node.isRequired,
}
