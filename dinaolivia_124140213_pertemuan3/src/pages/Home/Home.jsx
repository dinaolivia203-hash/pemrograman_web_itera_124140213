import { useDeferredValue, useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import BookFilter from '../../components/BookFilter/BookFilter'
import BookList from '../../components/BookList/BookList'
import ConfirmDialog from '../../components/ConfirmDialog/ConfirmDialog'
import Icon from '../../components/Icon/Icon'
import { useBooks } from '../../context/useBookContext'
import useBookStats from '../../hooks/useBookStats'
import './Home.css'

export default function Home() {
  const { books, deleteBook } = useBooks()
  const navigate = useNavigate()
  const location = useLocation()
  const stats = useBookStats(books)

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sortBy, setSortBy] = useState('newest')
  const [bookToDelete, setBookToDelete] = useState(null)
  const [toast, setToast] = useState(() => location.state?.flash || '')
  const deferredSearchTerm = useDeferredValue(searchTerm)

  useEffect(() => {
    document.title = 'Rak Buku — Manajemen Buku Pribadi'
  }, [])

  useEffect(() => {
    if (location.state?.flash) {
      navigate(location.pathname, { replace: true, state: null })
    }
  }, [location.pathname, location.state, navigate])

  useEffect(() => {
    if (!toast) return undefined

    const timer = window.setTimeout(() => setToast(''), 3200)
    return () => window.clearTimeout(timer)
  }, [toast])

  const counts = useMemo(
    () => ({
      all: books.length,
      owned: stats.owned,
      reading: stats.reading,
      wishlist: stats.wishlist,
    }),
    [books.length, stats.owned, stats.reading, stats.wishlist],
  )

  const filteredBooks = useMemo(() => {
    const normalizedSearch = deferredSearchTerm.trim().toLowerCase()

    return books
      .filter((book) => {
        const matchesStatus = statusFilter === 'all' || book.status === statusFilter
        const matchesSearch =
          normalizedSearch.length === 0 ||
          book.title.toLowerCase().includes(normalizedSearch) ||
          book.author.toLowerCase().includes(normalizedSearch)

        return matchesStatus && matchesSearch
      })
      .sort((firstBook, secondBook) => {
        if (sortBy === 'title') return firstBook.title.localeCompare(secondBook.title, 'id')
        if (sortBy === 'author') {
          return (
            firstBook.author.localeCompare(secondBook.author, 'id') ||
            firstBook.title.localeCompare(secondBook.title, 'id')
          )
        }
        if (sortBy === 'year') {
          return Number(secondBook.year || 0) - Number(firstBook.year || 0)
        }
        return new Date(secondBook.createdAt || 0) - new Date(firstBook.createdAt || 0)
      })
  }, [books, deferredSearchTerm, sortBy, statusFilter])

  const hasActiveFilters = searchTerm.trim() !== '' || statusFilter !== 'all'

  const resetFilters = () => {
    setSearchTerm('')
    setStatusFilter('all')
    setSortBy('newest')
  }

  const handleDelete = () => {
    if (!bookToDelete) return

    deleteBook(bookToDelete.id)
    setToast(`"${bookToDelete.title}" berhasil dihapus dari rak.`)
    setBookToDelete(null)
  }

  return (
    <>
      <section className="home-hero">
        <div className="container home-hero__grid">
          <div className="home-hero__copy">
            <p className="eyebrow">Pustaka pribadi · Pertemuan 3</p>
            <h1>
              Tempat rapi untuk <em>setiap buku</em> yang berarti.
            </h1>
            <p className="home-hero__lead">
              Catat koleksi, pantau bacaan yang sedang berjalan, dan susun daftar buku
              berikutnya. Semua tersimpan di browser, siap dibuka kapan saja.
            </p>
            <div className="home-hero__actions">
              <Link className="button button--primary" to="/books/new">
                <Icon name="plus" size={18} />
                Tambah buku
              </Link>
              <Link className="button button--secondary" to="/stats">
                <Icon name="chart" size={18} />
                Lihat statistik
              </Link>
            </div>
            <div className="home-hero__mini-stats" aria-label="Ringkasan koleksi">
              <span>
                <strong>{stats.total}</strong> total buku
              </span>
              <span className="mini-stat__divider" aria-hidden="true" />
              <span>
                <strong>{stats.reading}</strong> sedang dibaca
              </span>
              <span className="mini-stat__divider" aria-hidden="true" />
              <span>
                <strong>{stats.uniqueAuthors}</strong> penulis
              </span>
            </div>
          </div>

          <div aria-hidden="true" className="hero-art">
            <span className="hero-art__halo" />
            <div className="hero-book hero-book--one">
              <span>Bumi<br />Manusia</span>
            </div>
            <div className="hero-book hero-book--two">
              <span>Filosofi<br />Teras</span>
            </div>
            <div className="hero-book hero-book--three">
              <span>Atomic<br />Habits</span>
            </div>
            <div className="hero-quote">
              <Icon name="sparkle" size={19} />
              <p>“Buku adalah cara paling tenang untuk pergi jauh.”</p>
            </div>
            <div className="hero-counter">
              <strong>{stats.total.toString().padStart(2, '0')}</strong>
              <span>buku di rak</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container collection" id="koleksi">
        <div className="section-heading">
          <div>
            <p className="page-kicker">Koleksi kamu</p>
            <h2>Rak buku saya</h2>
            <p className="section-heading__description">
              Cari cepat, saring sesuai status, lalu kelola detail buku dari satu tempat.
            </p>
          </div>
          <Link className="button button--secondary section-heading__action" to="/books/new">
            <Icon name="plus" size={17} />
            Buku baru
          </Link>
        </div>

        {books.length > 0 && (
          <BookFilter
            counts={counts}
            onSearchChange={setSearchTerm}
            onSortChange={setSortBy}
            onStatusChange={setStatusFilter}
            resultCount={filteredBooks.length}
            searchTerm={searchTerm}
            sortBy={sortBy}
            statusFilter={statusFilter}
          />
        )}

        <div className="collection__list">
          <BookList
            books={filteredBooks}
            hasActiveFilters={hasActiveFilters}
            onAdd={() => navigate('/books/new')}
            onDelete={setBookToDelete}
            onEdit={(book) => navigate(`/books/${book.id}/edit`)}
            onResetFilters={resetFilters}
          />
        </div>
      </section>

      <ConfirmDialog
        confirmLabel="Ya, hapus buku"
        description={
          bookToDelete
            ? `Buku "${bookToDelete.title}" akan dihapus permanen dari rak dan tidak bisa dikembalikan.`
            : ''
        }
        onCancel={() => setBookToDelete(null)}
        onConfirm={handleDelete}
        open={Boolean(bookToDelete)}
        title="Hapus buku ini?"
      />

      {toast && (
        <div aria-live="polite" className="toast" role="status">
          <span className="toast__icon">
            <Icon name="check" size={16} />
          </span>
          {toast}
        </div>
      )}
    </>
  )
}
