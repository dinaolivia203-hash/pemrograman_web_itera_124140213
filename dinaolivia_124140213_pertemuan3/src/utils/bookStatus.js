/**
 * Sumber kebenaran untuk status buku.
 * Dipakai oleh form, filter, kartu buku, dan halaman statistik agar label
 * serta warna status selalu konsisten di seluruh aplikasi.
 */
export const BOOK_STATUSES = ['owned', 'reading', 'wishlist']

export const STATUS_META = {
  owned: {
    label: 'Milikku',
    shortLabel: 'Dimiliki',
    description: 'Sudah ada di rak buku',
    tone: 'owned',
  },
  reading: {
    label: 'Sedang dibaca',
    shortLabel: 'Dibaca',
    description: 'Sedang menemani waktu luang',
    tone: 'reading',
  },
  wishlist: {
    label: 'Ingin dibeli',
    shortLabel: 'Daftar beli',
    description: 'Masuk daftar buruan berikutnya',
    tone: 'wishlist',
  },
}

export function getStatusMeta(status) {
  return (
    STATUS_META[status] || {
      label: 'Belum diketahui',
      shortLabel: 'Lainnya',
      description: 'Status buku tidak dikenali',
      tone: 'unknown',
    }
  )
}

export function createBookId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }

  return `book-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function formatAddedDate(value) {
  if (!value) return 'Baru saja ditambahkan'

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Tanggal tidak diketahui'

  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date)
}
