import PropTypes from 'prop-types'
import BookCard from '../BookCard/BookCard'
import EmptyState from '../EmptyState/EmptyState'
import './BookList.css'

export default function BookList({
  books,
  onEdit,
  onDelete,
  onAdd,
  onResetFilters,
  hasActiveFilters = false,
}) {
  if (books.length === 0) {
    if (hasActiveFilters) {
      return (
        <div className="book-list" aria-live="polite">
          <EmptyState
            actionIcon="close"
            actionLabel="Bersihkan filter"
            description="Coba kata kunci lain, ubah status, atau bersihkan filter untuk melihat seluruh koleksi."
            icon="search"
            onAction={onResetFilters}
            title="Buku tidak ditemukan"
          />
        </div>
      )
    }

    return (
      <div className="book-list" aria-live="polite">
        <EmptyState
          actionLabel="Tambah buku pertama"
          description="Mulai dengan mencatat buku yang sedang kamu baca, sudah dimiliki, atau ingin dibeli."
          icon="library"
          onAction={onAdd}
          title="Rak buku masih kosong"
        />
      </div>
    )
  }

  return (
    <div className="book-list">
      <div aria-live="polite" className="visually-hidden">
        {books.length} buku ditampilkan.
      </div>
      <div className="book-grid">
        {books.map((book, index) => (
          <BookCard
            animationDelay={index}
            book={book}
            key={book.id}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </div>
    </div>
  )
}

BookList.propTypes = {
  books: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      author: PropTypes.string.isRequired,
      status: PropTypes.string.isRequired,
      year: PropTypes.string,
      notes: PropTypes.string,
      createdAt: PropTypes.string,
    }),
  ).isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onAdd: PropTypes.func.isRequired,
  onResetFilters: PropTypes.func.isRequired,
  hasActiveFilters: PropTypes.bool,
}
