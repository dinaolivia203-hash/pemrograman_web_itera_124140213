import PropTypes from 'prop-types'
import { BOOK_STATUSES, getStatusMeta } from '../../utils/bookStatus'
import './StatusBadge.css'

export default function StatusBadge({ status, compact = false, className = '' }) {
  const meta = getStatusMeta(status)

  return (
    <span
      className={`status-badge status-badge--${meta.tone} ${compact ? 'status-badge--compact' : ''} ${className}`.trim()}
    >
      <span aria-hidden="true" className="status-badge__dot" />
      {meta.label}
    </span>
  )
}

StatusBadge.propTypes = {
  status: PropTypes.oneOf(BOOK_STATUSES).isRequired,
  compact: PropTypes.bool,
  className: PropTypes.string,
}
