import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import EmptyState from '../../components/EmptyState/EmptyState'
import Icon from '../../components/Icon/Icon'
import StatusBadge from '../../components/StatusBadge/StatusBadge'
import { useBooks } from '../../context/useBookContext'
import useBookStats from '../../hooks/useBookStats'
import './Stats.css'

const summaryCards = [
  {
    key: 'total',
    label: 'Total buku',
    caption: 'Seluruh koleksi tercatat',
    icon: 'library',
    tone: 'forest',
  },
  {
    key: 'owned',
    label: 'Sudah dimiliki',
    caption: 'Siap dibaca kapan saja',
    icon: 'check',
    tone: 'sage',
  },
  {
    key: 'reading',
    label: 'Sedang dibaca',
    caption: 'Bacaan yang sedang aktif',
    icon: 'clock',
    tone: 'apricot',
  },
  {
    key: 'uniqueAuthors',
    label: 'Penulis unik',
    caption: 'Suara yang berbeda-beda',
    icon: 'user',
    tone: 'terracotta',
  },
]

export default function Stats() {
  const { books } = useBooks()
  const navigate = useNavigate()
  const stats = useBookStats(books)

  useEffect(() => {
    document.title = 'Statistik — Rak Buku'
  }, [])

  const summaryValues = {
    total: stats.total,
    owned: stats.owned,
    reading: stats.reading,
    uniqueAuthors: stats.uniqueAuthors,
  }

  return (
    <section className="container stats-page">
      <header className="stats-hero">
        <div>
          <p className="eyebrow">Laporan rak</p>
          <h1>Angka di balik tumpukan bacaanmu.</h1>
          <p>
            Lihat ritme koleksi, komposisi status, dan penulis yang paling sering hadir di rak.
            Ringkasan ini diperbarui otomatis setiap kali data buku berubah.
          </p>
        </div>
        <div className="stats-hero__aside">
          <span className="stats-hero__pulse">
            <span aria-hidden="true" />
            Ringkasan otomatis
          </span>
          <Link className="button button--secondary button--sm" to="/">
            <Icon name="arrowLeft" size={15} />
            Kembali ke rak
          </Link>
        </div>
      </header>

      {stats.total === 0 ? (
        <EmptyState
          actionLabel="Tambah buku pertama"
          description="Statistik akan muncul setelah ada buku yang tercatat. Mulai dari satu judul favoritmu."
          icon="chart"
          onAction={() => navigate('/books/new')}
          title="Belum ada data untuk dianalisis"
        />
      ) : (
        <>
          <div className="stat-cards">
            {summaryCards.map((card) => (
              <article className={`stat-card stat-card--${card.tone}`} key={card.key}>
                <div className="stat-card__topline">
                  <span className="stat-card__icon">
                    <Icon name={card.icon} size={19} />
                  </span>
                  <span className="stat-card__index">0{summaryCards.indexOf(card) + 1}</span>
                </div>
                <strong className="stat-card__value">{summaryValues[card.key]}</strong>
                <h2>{card.label}</h2>
                <p>{card.caption}</p>
              </article>
            ))}
          </div>

          <div className="stats-layout">
            <article className="stats-panel stats-panel--breakdown">
              <header className="stats-panel__header">
                <div>
                  <p className="page-kicker">Komposisi</p>
                  <h2>Status koleksi</h2>
                </div>
                <span className="stats-panel__total">{stats.total} buku</span>
              </header>

              <div className="status-breakdown">
                {stats.statusBreakdown.map((item) => (
                  <div className="status-row" key={item.status}>
                    <div className="status-row__heading">
                      <span className={`status-row__dot status-row__dot--${item.tone}`} />
                      <span>{item.label}</span>
                      <strong>{item.count}</strong>
                    </div>
                    <div
                      aria-label={`${item.label}: ${item.count} buku`}
                      aria-valuemax={100}
                      aria-valuemin={0}
                      aria-valuenow={item.percentage}
                      className="status-row__track"
                      role="progressbar"
                    >
                      <span
                        className={`status-row__fill status-row__fill--${item.tone}`}
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                    <span className="status-row__percent">{item.percentage}%</span>
                  </div>
                ))}
              </div>

              <div className="breakdown-note">
                <Icon name="sparkle" size={16} />
                <p>
                  Dari {stats.total} buku, <strong>{stats.reading}</strong> sedang aktif dibaca.
                  Selesaikan satu per satu agar rak terasa lebih ringan.
                </p>
              </div>
            </article>

            <article className="stats-panel stats-panel--reading">
              <header className="stats-panel__header">
                <div>
                  <p className="page-kicker">Fokus</p>
                  <h2>Ritme membaca</h2>
                </div>
              </header>

              <div
                aria-label={`${stats.readingPercentage}% buku sedang dibaca`}
                aria-valuemax={100}
                aria-valuemin={0}
                aria-valuenow={stats.readingPercentage}
                className="reading-ring"
                role="progressbar"
                style={{ '--reading-progress': `${stats.readingPercentage * 3.6}deg` }}
              >
                <div className="reading-ring__center">
                  <strong>{stats.readingPercentage}%</strong>
                  <span>sedang dibaca</span>
                </div>
              </div>
              <p className="reading-caption">
                {stats.reading > 0
                  ? `Ada ${stats.reading} buku yang menunggu untuk dilanjutkan.`
                  : 'Belum ada buku yang sedang dibaca. Pilih satu dari rakmu!'}
              </p>
            </article>

            <article className="stats-panel stats-panel--authors">
              <header className="stats-panel__header">
                <div>
                  <p className="page-kicker">Frekuensi</p>
                  <h2>Penulis favorit</h2>
                </div>
                <Icon name="user" size={18} />
              </header>

              {stats.topAuthors.length > 0 ? (
                <ol className="author-list">
                  {stats.topAuthors.map((entry, index) => (
                    <li key={entry.author}>
                      <span className="author-list__rank">{String(index + 1).padStart(2, '0')}</span>
                      <div className="author-list__body">
                        <div className="author-list__label">
                          <strong>{entry.author}</strong>
                          <span>{entry.count} buku</span>
                        </div>
                        <div className="author-list__track">
                          <span
                            style={{
                              width: `${(entry.count / stats.topAuthors[0].count) * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="stats-panel__empty">Belum ada data penulis.</p>
              )}
            </article>

            <article className="stats-panel stats-panel--recent">
              <header className="stats-panel__header">
                <div>
                  <p className="page-kicker">Terbaru</p>
                  <h2>Baru masuk rak</h2>
                </div>
                <Link className="stats-panel__link" to="/">
                  Lihat semua
                  <Icon name="arrowRight" size={15} />
                </Link>
              </header>

              <ul className="recent-list">
                {stats.recentBooks.map((book) => (
                  <li key={book.id}>
                    <span className="recent-list__initial" aria-hidden="true">
                      {book.title.charAt(0).toUpperCase()}
                    </span>
                    <div className="recent-list__copy">
                      <strong>{book.title}</strong>
                      <span>{book.author}</span>
                    </div>
                    <StatusBadge compact status={book.status} />
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </>
      )}
    </section>
  )
}
