import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import BookForm from '../../components/BookForm/BookForm'
import EmptyState from '../../components/EmptyState/EmptyState'
import Icon from '../../components/Icon/Icon'
import { useBooks } from '../../context/useBookContext'
import './BookFormPage.css'

export default function BookFormPage() {
  const { bookId } = useParams()
  const navigate = useNavigate()
  const { books, addBook, updateBook } = useBooks()
  const isEditing = Boolean(bookId)
  const existingBook = isEditing ? books.find((book) => book.id === bookId) : null

  useEffect(() => {
    document.title = isEditing ? 'Edit Buku — Rak Buku' : 'Tambah Buku — Rak Buku'
  }, [isEditing])

  const handleSubmit = (values) => {
    if (isEditing) {
      updateBook(bookId, values)
      navigate('/', { state: { flash: `Perubahan pada "${values.title}" berhasil disimpan.` } })
      return
    }

    addBook(values)
    navigate('/', { state: { flash: `"${values.title}" berhasil ditambahkan ke rak.` } })
  }

  if (isEditing && !existingBook) {
    return (
      <section className="container form-page form-page--missing">
        <EmptyState
          actionIcon="arrowLeft"
          actionLabel="Kembali ke rak"
          description="Buku yang ingin diedit mungkin sudah dihapus atau tautannya tidak lagi valid."
          icon="search"
          onAction={() => navigate('/')}
          title="Buku tidak ditemukan"
        />
      </section>
    )
  }

  return (
    <section className="container form-page">
      <Link className="back-link" to="/">
        <Icon name="arrowLeft" size={16} />
        Kembali ke rak
      </Link>

      <header className="form-page__header">
        <p className="eyebrow">{isEditing ? 'Perbarui koleksi' : 'Koleksi baru'}</p>
        <h1>{isEditing ? 'Edit detail buku' : 'Tambah buku baru'}</h1>
        <p>
          {isEditing
            ? 'Perbarui status, tahun terbit, atau catatan pribadi tanpa kehilangan riwayat buku.'
            : 'Isi detail buku di bawah ini. Setelah disimpan, buku langsung muncul di rak dan tersimpan di browser.'}
        </p>
      </header>

      <div className="form-page__layout">
        <BookForm
          initialValues={
            existingBook
              ? {
                  title: existingBook.title,
                  author: existingBook.author,
                  status: existingBook.status,
                  year: existingBook.year || '',
                  notes: existingBook.notes || '',
                }
              : undefined
          }
          key={existingBook?.id || 'new-book'}
          mode={isEditing ? 'edit' : 'create'}
          onCancel={() => navigate('/')}
          onSubmit={handleSubmit}
          submitLabel={isEditing ? 'Simpan perubahan' : 'Tambahkan ke rak'}
        />

        <aside className="form-aside">
          <div className="aside-card aside-card--forest">
            <span className="aside-card__icon">
              <Icon name="sparkle" size={20} />
            </span>
            <p className="aside-card__quote">“Membaca adalah percakapan paling sabar dengan masa lalu.”</p>
            <span className="aside-card__caption">Catatan rak buku</span>
          </div>

          <div className="aside-card">
            <h2>Panduan singkat</h2>
            <ul className="aside-tips">
              <li>
                <span>01</span>
                <p>
                  <strong>Pilih status yang jujur.</strong> Buku yang belum selesai tetap masuk
                  “Sedang dibaca”.
                </p>
              </li>
              <li>
                <span>02</span>
                <p>
                  <strong>Catat alasan membaca.</strong> Satu kalimat cukup untuk mengingatkan
                  niat awal.
                </p>
              </li>
              <li>
                <span>03</span>
                <p>
                  <strong>Tahun boleh dikosongkan.</strong> Isi jika kamu tahu tahun terbitnya.
                </p>
              </li>
            </ul>
          </div>

          <div className="aside-storage">
            <Icon name="bookmark" size={17} />
            <p>
              Data disimpan di <strong>localStorage</strong> browser ini. Tidak dikirim ke server
              mana pun.
            </p>
          </div>
        </aside>
      </div>
    </section>
  )
}
