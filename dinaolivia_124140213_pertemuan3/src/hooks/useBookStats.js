import { useMemo } from 'react'
import { BOOK_STATUSES, getStatusMeta } from '../utils/bookStatus'

/**
 * Menghitung ringkasan koleksi dari satu sumber data buku.
 * Dipakai halaman Home (ringkasan singkat) dan Stats (analisis lengkap).
 */
export default function useBookStats(books = []) {
  return useMemo(() => {
    const safeBooks = Array.isArray(books) ? books : []
    const total = safeBooks.length

    const countByStatus = BOOK_STATUSES.reduce((accumulator, status) => {
      accumulator[status] = safeBooks.filter((book) => book.status === status).length
      return accumulator
    }, {})

    const statusBreakdown = BOOK_STATUSES.map((status) => {
      const meta = getStatusMeta(status)
      return {
        status,
        label: meta.label,
        shortLabel: meta.shortLabel,
        tone: meta.tone,
        count: countByStatus[status],
        percentage: total === 0 ? 0 : Math.round((countByStatus[status] / total) * 100),
      }
    })

    const authorCounts = safeBooks.reduce((accumulator, book) => {
      const author = book.author?.trim()
      if (!author) return accumulator
      accumulator[author] = (accumulator[author] || 0) + 1
      return accumulator
    }, {})

    const topAuthors = Object.entries(authorCounts)
      .map(([author, count]) => ({ author, count }))
      .sort((a, b) => b.count - a.count || a.author.localeCompare(b.author))
      .slice(0, 4)

    const recentBooks = [...safeBooks]
      .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
      .slice(0, 4)

    return {
      total,
      owned: countByStatus.owned,
      reading: countByStatus.reading,
      wishlist: countByStatus.wishlist,
      uniqueAuthors: Object.keys(authorCounts).length,
      readingPercentage: total === 0 ? 0 : Math.round((countByStatus.reading / total) * 100),
      statusBreakdown,
      topAuthors,
      recentBooks,
    }
  }, [books])
}
