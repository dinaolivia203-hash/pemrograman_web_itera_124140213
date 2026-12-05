import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import ConfirmDialog from './ConfirmDialog'

function renderDialog(overrides = {}) {
  const props = {
    open: true,
    title: 'Hapus buku ini?',
    description: 'Tindakan ini tidak bisa dibatalkan.',
    confirmLabel: 'Ya, hapus buku',
    onConfirm: vi.fn(),
    onCancel: vi.fn(),
    ...overrides,
  }

  render(<ConfirmDialog {...props} />)
  return props
}

describe('ConfirmDialog', () => {
  it('tidak merender dialog saat open bernilai false', () => {
    renderDialog({ open: false })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('fokus ke tombol batal, memanggil confirm, dan bisa ditutup dengan Escape', async () => {
    const user = userEvent.setup()
    const props = renderDialog()

    expect(screen.getByRole('dialog')).toHaveAccessibleName('Hapus buku ini?')
    expect(screen.getByRole('button', { name: /batal/i })).toHaveFocus()

    await user.click(screen.getByRole('button', { name: /ya, hapus buku/i }))
    expect(props.onConfirm).toHaveBeenCalledTimes(1)

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(props.onCancel).toHaveBeenCalledTimes(1)
  })
})
