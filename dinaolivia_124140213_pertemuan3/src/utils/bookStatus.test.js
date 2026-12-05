import { describe, expect, it } from 'vitest'
import { formatAddedDate, getStatusMeta } from './bookStatus'

describe('bookStatus', () => {
  it('mengembalikan metadata status yang sesuai', () => {
    expect(getStatusMeta('reading').label).toBe('Sedang dibaca')
    expect(getStatusMeta('status-tidak-ada').shortLabel).toBe('Lainnya')
  })

  it('memformat tanggal dengan aman', () => {
    expect(formatAddedDate('bukan-tanggal')).toBe('Tanggal tidak diketahui')
    expect(formatAddedDate('')).toBe('Baru saja ditambahkan')
    expect(formatAddedDate('2026-11-02T09:15:00.000Z')).toContain('2026')
  })
})
