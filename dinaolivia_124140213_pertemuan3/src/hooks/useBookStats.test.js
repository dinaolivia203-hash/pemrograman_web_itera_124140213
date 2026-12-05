import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import useBookStats from './useBookStats'
import { sampleBooks } from '../test/testUtils'

describe('useBookStats', () => {
  it('menghitung total, status, penulis unik, dan bacaan terbaru', () => {
    const { result } = renderHook(() => useBookStats(sampleBooks))

    expect(result.current.total).toBe(3)
    expect(result.current.owned).toBe(1)
    expect(result.current.reading).toBe(1)
    expect(result.current.wishlist).toBe(1)
    expect(result.current.uniqueAuthors).toBe(3)
    expect(result.current.readingPercentage).toBe(33)
    expect(result.current.recentBooks[0].title).toBe('Laut Bercerita')
    expect(result.current.statusBreakdown).toHaveLength(3)
  })

  it('mengembalikan nilai nol dan tidak crash untuk data kosong', () => {
    const { result } = renderHook(() => useBookStats([]))

    expect(result.current.total).toBe(0)
    expect(result.current.readingPercentage).toBe(0)
    expect(result.current.topAuthors).toEqual([])
    expect(result.current.recentBooks).toEqual([])
  })
})
