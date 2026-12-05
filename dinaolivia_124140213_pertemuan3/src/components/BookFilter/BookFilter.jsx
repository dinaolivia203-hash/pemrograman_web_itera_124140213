import PropTypes from 'prop-types'
import Icon from '../Icon/Icon'
import { BOOK_STATUSES, STATUS_META } from '../../utils/bookStatus'
import './BookFilter.css'

const filterOptions = [
  { value: 'all', label: 'Semua', tone: 'all' },
  ...BOOK_STATUSES.map((status) => ({
    value: status,
    label: STATUS_META[status].shortLabel,
    tone: STATUS_META[status].tone,
  })),
]

export default function BookFilter({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  counts,
  sortBy,
  onSortChange,
  resultCount,
}) {
  return (
    <section aria-label="Cari dan filter buku" className="book-filter">
      <div className="book-filter__search-row">
        <div className="search-field">
          <label className="visually-hidden" htmlFor="book-search">
            Cari buku berdasarkan judul atau penulis
          </label>
          <Icon className="search-field__icon" name="search" size={19} />
          <input
            autoComplete="off"
            className="search-field__input"
            id="book-search"
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Cari judul atau nama penulis..."
            type="search"
            value={searchTerm}
          />
          {searchTerm && (
            <button
              aria-label="Hapus kata kunci pencarian"
              className="search-field__clear"
              onClick={() => onSearchChange('')}
              type="button"
            >
              <Icon name="close" size={15} />
            </button>
          )}
        </div>

        <div className="sort-field">
          <label htmlFor="book-sort">Urutkan</label>
          <div className="sort-field__control">
            <select
              id="book-sort"
              onChange={(event) => onSortChange(event.target.value)}
              value={sortBy}
            >
              <option value="newest">Terbaru ditambahkan</option>
              <option value="title">Judul A–Z</option>
              <option value="author">Penulis A–Z</option>
              <option value="year">Tahun terbaru</option>
            </select>
            <Icon name="chevronDown" size={15} />
          </div>
        </div>
      </div>

      <div className="book-filter__bottom-row">
        <div aria-label="Filter berdasarkan status" className="filter-tabs" role="group">
          {filterOptions.map((option) => (
            <button
              aria-pressed={statusFilter === option.value}
              className={`filter-tab filter-tab--${option.tone} ${
                statusFilter === option.value ? 'is-active' : ''
              }`}
              key={option.value}
              onClick={() => onStatusChange(option.value)}
              type="button"
            >
              <span aria-hidden="true" className="filter-tab__dot" />
              {option.label}
              <span className="filter-tab__count">{counts[option.value] || 0}</span>
            </button>
          ))}
        </div>

        <p aria-live="polite" className="filter-result">
          <Icon name="filter" size={14} />
          <strong>{resultCount}</strong> buku ditampilkan
        </p>
      </div>
    </section>
  )
}

BookFilter.propTypes = {
  searchTerm: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  statusFilter: PropTypes.oneOf(['all', ...BOOK_STATUSES]).isRequired,
  onStatusChange: PropTypes.func.isRequired,
  counts: PropTypes.shape({
    all: PropTypes.number,
    owned: PropTypes.number,
    reading: PropTypes.number,
    wishlist: PropTypes.number,
  }).isRequired,
  sortBy: PropTypes.oneOf(['newest', 'title', 'author', 'year']).isRequired,
  onSortChange: PropTypes.func.isRequired,
  resultCount: PropTypes.number.isRequired,
}
