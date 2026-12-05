import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import BookForm from './BookForm'

function renderForm(overrides = {}) {
  const onSubmit = vi.fn()
  const onCancel = vi.fn()

  render(
    <BookForm
      onCancel={onCancel}
      onSubmit={onSubmit}
      submitLabel="Tambahkan ke rak"
      {...overrides}
    />,
  )

  return { onSubmit, onCancel }
}

describe('BookForm', () => {
  it('menampilkan pesan validasi dan fokus ke kolom pertama saat form kosong dikirim', async () => {
    const user = userEvent.setup()
    const { onSubmit } = renderForm({
      initialValues: { title: '', author: '', status: '', year: '', notes: '' },
    })

    await user.click(screen.getByRole('button', { name: /tambahkan ke rak/i }))

    expect(screen.getByRole('alert')).toHaveTextContent('3 kolom perlu diperiksa')
    expect(screen.getByText('Judul buku wajib diisi.')).toBeInTheDocument()
    expect(screen.getByText('Nama penulis wajib diisi.')).toBeInTheDocument()
    expect(screen.getByText('Pilih salah satu status buku.')).toBeInTheDocument()
    expect(screen.getByLabelText(/judul buku/i)).toHaveFocus()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('menampilkan error visual saat input judul tidak valid lalu menghapusnya setelah diperbaiki', () => {
    renderForm()

    const titleInput = screen.getByLabelText(/judul buku/i)
    fireEvent.change(titleInput, { target: { value: 'A' } })
    fireEvent.blur(titleInput)

    expect(screen.getByText('Judul minimal 2 karakter.')).toBeInTheDocument()
    expect(titleInput).toHaveAttribute('aria-invalid', 'true')

    fireEvent.change(titleInput, { target: { value: 'Atomic Habits' } })

    expect(screen.queryByText('Judul minimal 2 karakter.')).not.toBeInTheDocument()
    expect(titleInput).toHaveAttribute('aria-invalid', 'false')
  })

  it('mengirim data yang sudah di-trim beserta status yang dipilih', async () => {
    const user = userEvent.setup()
    const { onSubmit } = renderForm()

    fireEvent.change(screen.getByLabelText(/judul buku/i), {
      target: { value: '  Laut Bercerita  ' },
    })
    fireEvent.change(screen.getByLabelText(/nama penulis/i), {
      target: { value: '  Dina Olivia  ' },
    })
    fireEvent.change(screen.getByLabelText(/tahun terbit/i), { target: { value: '2017' } })
    fireEvent.change(screen.getByLabelText(/catatan pribadi/i), {
      target: { value: '  Baca setelah Pulang.  ' },
    })
    await user.click(screen.getByRole('radio', { name: /sedang dibaca/i }))
    await user.click(screen.getByRole('button', { name: /tambahkan ke rak/i }))

    expect(onSubmit).toHaveBeenCalledTimes(1)
    expect(onSubmit).toHaveBeenCalledWith({
      title: 'Laut Bercerita',
      author: 'Dina Olivia',
      status: 'reading',
      year: '2017',
      notes: 'Baca setelah Pulang.',
    })
  })

  it('menolak tahun terbit yang bukan 4 digit', async () => {
    const user = userEvent.setup()
    const { onSubmit } = renderForm()

    fireEvent.change(screen.getByLabelText(/judul buku/i), { target: { value: 'Buku Uji' } })
    fireEvent.change(screen.getByLabelText(/nama penulis/i), { target: { value: 'Penulis Uji' } })
    fireEvent.change(screen.getByLabelText(/tahun terbit/i), { target: { value: '20' } })
    await user.click(screen.getByRole('button', { name: /tambahkan ke rak/i }))

    expect(screen.getByText(/tahun harus 4 digit/i)).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })
})
