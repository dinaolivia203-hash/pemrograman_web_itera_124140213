import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Home from './Home'
import { renderWithProviders } from '../../test/testUtils'

describe('Home', () => {
  it('mencari buku berdasarkan penulis dan memfilter berdasarkan status', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Home />)

    expect(screen.getByText('Bumi Manusia')).toBeInTheDocument()

    await user.type(screen.getByLabelText(/cari buku/i), 'tarisa')

    await waitFor(() => {
      expect(screen.queryByText('Bumi Manusia')).not.toBeInTheDocument()
    })

    expect(screen.getByText('Laut Bercerita')).toBeInTheDocument()
    expect(screen.getByText('Pulang')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /dibaca/i }))

    await waitFor(() => {
      expect(screen.queryByText('Laut Bercerita')).not.toBeInTheDocument()
    })

    expect(screen.getByText('Pulang')).toBeInTheDocument()
  })

  it('menampilkan dialog konfirmasi sebelum menghapus buku', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Home />)

    await user.click(screen.getByRole('button', { name: /hapus buku bumi manusia/i }))

    expect(screen.getByRole('dialog')).toHaveAccessibleName('Hapus buku ini?')
    expect(screen.getByText(/akan dihapus permanen/i)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /ya, hapus buku/i }))

    await waitFor(() => {
      expect(screen.queryByText('Bumi Manusia')).not.toBeInTheDocument()
    })

    expect(screen.getByText(/berhasil dihapus dari rak/i)).toBeInTheDocument()
  })
})
