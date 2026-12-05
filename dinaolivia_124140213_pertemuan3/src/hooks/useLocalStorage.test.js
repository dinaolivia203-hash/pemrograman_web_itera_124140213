import { act, renderHook, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import useLocalStorage from './useLocalStorage'

describe('useLocalStorage', () => {
  it('menyimpan perubahan dan membacanya kembali saat hook dipasang ulang', async () => {
    const firstRender = renderHook(() => useLocalStorage('rak-buku.test', { count: 0 }))

    expect(firstRender.result.current[0]).toEqual({ count: 0 })

    act(() => {
      firstRender.result.current[1]({ count: 3 })
    })

    expect(firstRender.result.current[0]).toEqual({ count: 3 })

    await waitFor(() => {
      expect(JSON.parse(window.localStorage.getItem('rak-buku.test'))).toEqual({ count: 3 })
    })

    firstRender.unmount()

    const secondRender = renderHook(() => useLocalStorage('rak-buku.test', { count: 0 }))
    expect(secondRender.result.current[0]).toEqual({ count: 3 })
  })
})
