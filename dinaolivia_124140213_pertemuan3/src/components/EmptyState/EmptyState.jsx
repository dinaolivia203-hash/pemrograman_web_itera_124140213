import PropTypes from 'prop-types'
import Icon from '../Icon/Icon'
import './EmptyState.css'

export default function EmptyState({
  icon = 'book',
  title,
  description,
  actionLabel,
  onAction,
  actionIcon = 'plus',
}) {
  return (
    <div className="empty-state">
      <span className="empty-state__icon" aria-hidden="true">
        <Icon name={icon} size={30} />
      </span>
      <h3>{title}</h3>
      <p>{description}</p>
      {actionLabel && onAction && (
        <button className="button button--primary" onClick={onAction} type="button">
          <Icon name={actionIcon} size={17} />
          {actionLabel}
        </button>
      )}
    </div>
  )
}

EmptyState.propTypes = {
  icon: PropTypes.string,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  actionLabel: PropTypes.string,
  onAction: PropTypes.func,
  actionIcon: PropTypes.string,
}
