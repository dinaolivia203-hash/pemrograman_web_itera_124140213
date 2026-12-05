import { useRef, useState } from 'react'
import PropTypes from 'prop-types'
import Icon from '../Icon/Icon'
import { BOOK_STATUSES, STATUS_META } from '../../utils/bookStatus'
import './BookForm.css'

const EMPTY_VALUES = {
  title: '',
  author: '',
  status: 'owned',
  year: '',
  notes: '',
}

const FIELD_ORDER = ['title', 'author', 'status', 'year', 'notes']

function validateField(name, value) {
  const textValue = String(value || '').trim()

  if (name === 'title') {
    if (!textValue) return 'Judul buku wajib diisi.'
    if (textValue.length < 2) return 'Judul minimal 2 karakter.'
    if (textValue.length > 120) return 'Judul maksimal 120 karakter.'
  }

  if (name === 'author') {
    if (!textValue) return 'Nama penulis wajib diisi.'
    if (textValue.length < 2) return 'Nama penulis minimal 2 karakter.'
    if (textValue.length > 80) return 'Nama penulis maksimal 80 karakter.'
  }

  if (name === 'status' && !BOOK_STATUSES.includes(value)) {
    return 'Pilih salah satu status buku.'
  }

  if (name === 'year' && textValue) {
    const numericYear = Number(textValue)
    if (!/^\d{4}$/.test(textValue) || numericYear < 1000 || numericYear > 2100) {
      return 'Tahun harus 4 digit antara 1000–2100.'
    }
  }

  if (name === 'notes' && String(value || '').trim().length > 300) {
    return 'Catatan maksimal 300 karakter.'
  }

  return ''
}

export default function BookForm({
  initialValues = EMPTY_VALUES,
  onSubmit,
  onCancel,
  submitLabel = 'Simpan buku',
  mode = 'create',
}) {
  const [values, setValues] = useState({ ...EMPTY_VALUES, ...initialValues })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const titleRef = useRef(null)
  const authorRef = useRef(null)
  const statusRef = useRef(null)
  const yearRef = useRef(null)
  const notesRef = useRef(null)

  const fieldRefs = {
    title: titleRef,
    author: authorRef,
    status: statusRef,
    year: yearRef,
    notes: notesRef,
  }

  const visibleErrors = Object.entries(errors).filter(([name, message]) => {
    return message && (submitted || touched[name])
  })
  const errorCount = visibleErrors.length

  const updateValue = (name, value) => {
    setValues((currentValues) => ({ ...currentValues, [name]: value }))

    if (submitted || touched[name]) {
      setErrors((currentErrors) => ({
        ...currentErrors,
        [name]: validateField(name, value),
      }))
    }
  }

  const handleBlur = (name) => {
    setTouched((currentTouched) => ({ ...currentTouched, [name]: true }))
    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: validateField(name, values[name]),
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)

    const nextErrors = FIELD_ORDER.reduce((accumulator, name) => {
      const message = validateField(name, values[name])
      if (message) accumulator[name] = message
      return accumulator
    }, {})

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalidField = FIELD_ORDER.find((name) => nextErrors[name])
      fieldRefs[firstInvalidField]?.current?.focus()
      return
    }

    onSubmit({
      title: values.title.trim(),
      author: values.author.trim(),
      status: values.status,
      year: values.year.trim(),
      notes: values.notes.trim(),
    })
  }

  const inputClass = (name) => `form-input ${visibleErrors.some(([key]) => key === name) ? 'form-input--error' : ''}`

  return (
    <form className="book-form" noValidate onSubmit={handleSubmit}>
      <div className="book-form__intro">
        <span className="book-form__intro-icon" aria-hidden="true">
          <Icon name={mode === 'edit' ? 'edit' : 'plus'} size={20} />
        </span>
        <div>
          <h2>{mode === 'edit' ? 'Perbarui detail buku' : 'Catat buku baru'}</h2>
          <p>Kolom bertanda bintang wajib diisi. Data akan tersimpan otomatis di browser.</p>
        </div>
      </div>

      {submitted && errorCount > 0 && (
        <div className="form-summary" role="alert">
          <Icon name="warning" size={18} />
          <span>
            {errorCount} kolom perlu diperiksa. Lengkapi bagian yang ditandai merah.
          </span>
        </div>
      )}

      <div className="book-form__fields">
        <div className="form-field">
          <label className="form-label" htmlFor="book-title">
            Judul buku <span aria-hidden="true">*</span>
          </label>
          <input
            aria-describedby={visibleErrors.some(([key]) => key === 'title') ? 'book-title-error' : undefined}
            aria-invalid={visibleErrors.some(([key]) => key === 'title')}
            autoFocus
            className={inputClass('title')}
            id="book-title"
            maxLength={120}
            onBlur={() => handleBlur('title')}
            onChange={(event) => updateValue('title', event.target.value)}
            placeholder="Contoh: Bumi Manusia"
            ref={titleRef}
            type="text"
            value={values.title}
          />
          {visibleErrors.some(([key]) => key === 'title') ? (
            <span className="form-error" id="book-title-error">
              <Icon name="warning" size={13} />
              {errors.title}
            </span>
          ) : (
            <span className="form-hint">Tuliskan judul lengkap tanpa tanda kutip.</span>
          )}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="book-author">
            Nama penulis <span aria-hidden="true">*</span>
          </label>
          <input
            aria-describedby={visibleErrors.some(([key]) => key === 'author') ? 'book-author-error' : undefined}
            aria-invalid={visibleErrors.some(([key]) => key === 'author')}
            className={inputClass('author')}
            id="book-author"
            maxLength={80}
            onBlur={() => handleBlur('author')}
            onChange={(event) => updateValue('author', event.target.value)}
            placeholder="Contoh: Dina Olivia"
            ref={authorRef}
            type="text"
            value={values.author}
          />
          {visibleErrors.some(([key]) => key === 'author') ? (
            <span className="form-error" id="book-author-error">
              <Icon name="warning" size={13} />
              {errors.author}
            </span>
          ) : (
            <span className="form-hint">Nama penulis membantu pencarian di rak.</span>
          )}
        </div>

        <fieldset
          aria-describedby={visibleErrors.some(([key]) => key === 'status') ? 'book-status-error' : undefined}
          aria-invalid={visibleErrors.some(([key]) => key === 'status')}
          className="form-field status-fieldset"
        >
          <legend className="form-label">
            Status buku <span aria-hidden="true">*</span>
          </legend>
          <div className="status-picker">
            {BOOK_STATUSES.map((status) => {
              const meta = STATUS_META[status]
              return (
                <label
                  className={`status-option status-option--${meta.tone} ${
                    values.status === status ? 'is-selected' : ''
                  }`}
                  key={status}
                >
                  <input
                    checked={values.status === status}
                    className="status-option__input"
                    name="status"
                    onChange={() => updateValue('status', status)}
                    ref={status === 'owned' ? statusRef : undefined}
                    type="radio"
                    value={status}
                  />
                  <span className="status-option__radio" aria-hidden="true">
                    <span />
                  </span>
                  <span className="status-option__copy">
                    <strong>{meta.label}</strong>
                    <small>{meta.description}</small>
                  </span>
                </label>
              )
            })}
          </div>
          {visibleErrors.some(([key]) => key === 'status') && (
            <span className="form-error" id="book-status-error">
              <Icon name="warning" size={13} />
              {errors.status}
            </span>
          )}
        </fieldset>

        <div className="form-field form-field--small">
          <label className="form-label" htmlFor="book-year">
            Tahun terbit
          </label>
          <input
            aria-describedby={visibleErrors.some(([key]) => key === 'year') ? 'book-year-error' : 'book-year-hint'}
            aria-invalid={visibleErrors.some(([key]) => key === 'year')}
            className={inputClass('year')}
            id="book-year"
            inputMode="numeric"
            maxLength={4}
            onBlur={() => handleBlur('year')}
            onChange={(event) => updateValue('year', event.target.value.replace(/\D/g, ''))}
            placeholder="2024"
            ref={yearRef}
            type="text"
            value={values.year}
          />
          {visibleErrors.some(([key]) => key === 'year') ? (
            <span className="form-error" id="book-year-error">
              <Icon name="warning" size={13} />
              {errors.year}
            </span>
          ) : (
            <span className="form-hint" id="book-year-hint">
              Opsional, isi 4 digit tahun.
            </span>
          )}
        </div>

        <div className="form-field form-field--full">
          <div className="form-label-row">
            <label className="form-label" htmlFor="book-notes">
              Catatan pribadi
            </label>
            <span className="form-counter">{values.notes.length}/300</span>
          </div>
          <textarea
            aria-describedby={visibleErrors.some(([key]) => key === 'notes') ? 'book-notes-error' : undefined}
            aria-invalid={visibleErrors.some(([key]) => key === 'notes')}
            className={inputClass('notes')}
            id="book-notes"
            maxLength={300}
            onBlur={() => handleBlur('notes')}
            onChange={(event) => updateValue('notes', event.target.value)}
            placeholder="Kenapa buku ini ingin dibaca? Di mana terakhir kali kamu berhenti?"
            ref={notesRef}
            rows={4}
            value={values.notes}
          />
          {visibleErrors.some(([key]) => key === 'notes') && (
            <span className="form-error" id="book-notes-error">
              <Icon name="warning" size={13} />
              {errors.notes}
            </span>
          )}
        </div>
      </div>

      <div className="book-form__actions">
        <button className="button button--secondary" onClick={onCancel} type="button">
          Batal
        </button>
        <button className="button button--primary" type="submit">
          <Icon name="check" size={17} />
          {submitLabel}
        </button>
      </div>
    </form>
  )
}

BookForm.propTypes = {
  initialValues: PropTypes.shape({
    title: PropTypes.string,
    author: PropTypes.string,
    status: PropTypes.oneOf(BOOK_STATUSES),
    year: PropTypes.string,
    notes: PropTypes.string,
  }),
  onSubmit: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  submitLabel: PropTypes.string,
  mode: PropTypes.oneOf(['create', 'edit']),
}
