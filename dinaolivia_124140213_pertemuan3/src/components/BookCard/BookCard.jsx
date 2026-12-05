import PropTypes from 'prop-types'
import Icon from '../Icon/Icon'
import StatusBadge from '../StatusBadge/StatusBadge'
import { formatAddedDate } from '../../utils/bookStatus'
import './BookCard.css'

const coverPalettes = [
  ['#2f5b45', '#183b2c'],
  ['#8f4b32', '#5f2e1f'],
  ['#3d5168', '#263647'],
  ['#8b6a32', '#62491e'],
  ['#5f4b6b', '#3e2f48'],
  ['#43655a', '#2b473f'],
]

function getPalette(title = '') {
  const total = [...title].reduce((sum, character) => sum + character.charCodeAt(0), 0)
  return coverPalettes[total % coverPalettes.length]
}

function getInitials(title = '') {
  return title
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join('')
}

export default function BookCard({ book, onEdit, onDelete, animationDelay = 0 }) {
  const [coverStart, coverEnd] = getPalette(book.title)

  return (
    <article
      className="book-card"
      style={{ '--book-delay': `${Math.min(animationDelay, 8) * 45}ms` }}
    >
      <div
        aria-hidden="true"
        className="book-cover"
        style={{ '--cover-start': coverStart, '--cover-end': coverEnd }}
      >
        <span className="book-cover__spine" />
        <span className="book-cover__label">RAK BUKU</span>
        <span className="book-cover__initials">{getInitials(book.title)}</span>
        <span className="book-cover__rule" />
      </div>

      <div className="book-card__body">
        <div className="book-card__topline">
          <StatusBadge compact status={book.status} />
          {book.year && (
            <span className="book-card__year">
              <Icon name="calendar" size={13} />
              {book.year}
            </span>
          )}
        </div>

        <div className="book-card__heading">
          <h3 className="book-card__title">{book.title}</h3>
        </div>

        <p className={`book-card__notes ${book.notes ? '' : 'is-empty'}`}>
          {book.notes || 'Belum ada catatan untuk buku ini.'}
        </p>

        <div className="book-card__footer">
          <span className="book-card__date">Ditambah {formatAddedDate(book.createdAt)}</span>
          <div className="book-card__actions">
            <button
              aria-label={`Edit buku ${book.title}`}
              className="icon-button"
              onClick={() => onEdit(book)}
              title="Edit buku"
              type="button"
            >
              <Icon name="edit" size={16} />
            </button>
            <button
              aria-label={`Hapus buku ${book.title}`}
              className="icon-button icon-button--danger"
              onClick={() => onDelete(book)}
              title="Hapus buku"
              type="button"
            >
              <Icon name="trash" size={16} />
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

BookCard.propTypes = {
  book: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    author: PropTypes.string.isRequired,
    status: PropTypes.oneOf(['owned', 'reading', 'wishlist']).isRequired,
    year: PropTypes.string,
    notes: PropTypes.string,
    createdAt: PropTypes.string,
  }).isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  animationDelay: PropTypes.number,
}
