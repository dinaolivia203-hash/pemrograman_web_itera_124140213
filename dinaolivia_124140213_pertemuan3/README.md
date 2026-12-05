# Rak Buku — Aplikasi Manajemen Buku Pribadi

**Nama:** Dina Olivia  
**NIM:** 124140213  
**Tugas:** Pertemuan 3 — Aplikasi Manajemen Buku Pribadi  
**Nama folder project:** `dinaolivia_124140213_pertemuan3`

Rak Buku adalah aplikasi web untuk mencatat dan mengelola koleksi buku pribadi. Pengguna dapat menambahkan buku yang **sudah dimiliki**, **sedang dibaca**, atau **ingin dibeli**, lalu mencari, memfilter, mengedit, dan menghapus data tersebut. Seluruh data disimpan di `localStorage` browser sehingga tetap tersedia setelah halaman ditutup atau di-refresh.

![Tampilan beranda Rak Buku](docs/screenshots/home.png)

---

## Daftar Isi

- [Fitur Utama](#fitur-utama)
- [Teknologi yang Digunakan](#teknologi-yang-digunakan)
- [Instalasi dan Cara Menjalankan](#instalasi-dan-cara-menjalankan)
- [Rute Aplikasi](#rute-aplikasi)
- [Struktur Folder](#struktur-folder)
- [Penjelasan Fitur React](#penjelasan-fitur-react)
- [Penyimpanan localStorage](#penyimpanan-localstorage)
- [Validasi dan Error Handling](#validasi-dan-error-handling)
- [Testing](#testing)
- [Screenshot Antarmuka](#screenshot-antarmuka)
- [Catatan Teknis](#catatan-teknis)

---

## Fitur Utama

- ✅ **Tambah buku** dengan judul, penulis, status, tahun terbit, dan catatan pribadi.
- ✅ **Edit buku** melalui halaman form terpisah yang sudah terisi data sebelumnya.
- ✅ **Hapus buku** dengan dialog konfirmasi agar tidak terjadi penghapusan tidak sengaja.
- ✅ **Filter status** untuk memisahkan buku milik sendiri, sedang dibaca, dan daftar beli.
- ✅ **Pencarian** berdasarkan judul **atau** nama penulis (tidak membedakan huruf besar/kecil).
- ✅ **Pengurutan** berdasarkan data terbaru, judul, penulis, atau tahun terbit.
- ✅ **Statistik koleksi** berisi total buku, jumlah per status, persentase bacaan aktif, penulis favorit, dan buku terbaru.
- ✅ **Penyimpanan persisten** menggunakan `localStorage`.
- ✅ **Data awal contoh** ditampilkan saat pertama kali aplikasi dibuka.
- ✅ **Desain responsif** untuk desktop, tablet, dan ponsel.
- ✅ **Aksesibilitas** berupa label form, `aria-invalid`, fokus otomatis ke kolom yang salah, dialog dengan `aria-modal`, dan navigasi keyboard.

---

## Teknologi yang Digunakan

| Kebutuhan | Teknologi |
| --- | --- |
| Kerangka UI | React 19 + Vite 8 |
| Navigasi | React Router DOM 7 |
| State management | React Context API (`BookProvider`) |
| Hooks | `useState`, `useEffect`, `useMemo`, `useCallback`, `useRef`, `useDeferredValue`, `useId` |
| Type checking | `prop-types` |
| Penyimpanan | Browser `localStorage` |
| Testing | Vitest, React Testing Library, `@testing-library/user-event`, `jest-dom`, jsdom |
| Styling | CSS murni dengan variabel dan media query |

Dependensi yang dipasang:

```bash
npm install react-router-dom prop-types
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

---

## Instalasi dan Cara Menjalankan

### Prasyarat

- Node.js versi 20 atau lebih baru (project ini diuji dengan Node.js 24).
- npm.

### Langkah instalasi

```bash
# Masuk ke folder project
cd dinaolivia_124140213_pertemuan3

# Pasang seluruh dependensi
npm install

# Jalankan development server
npm run dev
```

Buka URL yang ditampilkan Vite, biasanya:

```text
http://localhost:5173
```

### Perintah lain

```bash
# Menjalankan seluruh unit test sekali
npm run test:run

# Menjalankan test mode watch
npm test

# Build production
npm run build

# Melihat hasil build production
npm run preview

# Memeriksa kualitas kode
npm run lint
```

---

## Rute Aplikasi

Aplikasi menggunakan `BrowserRouter`, `Routes`, dan `Route` dari React Router.

| Rute | Halaman | Keterangan |
| --- | --- | --- |
| `/` | Home | Daftar buku, pencarian, filter, dan aksi hapus. |
| `/books/new` | Form tambah buku | Menambahkan buku baru ke rak. |
| `/books/:bookId/edit` | Form edit buku | Mengubah data buku berdasarkan `bookId`. |
| `/stats` | Statistik | Ringkasan dan analisis koleksi. |
| `*` | NotFound | Halaman 404 untuk rute yang tidak valid. |

Navigasi dipertahankan di dalam komponen `Layout` menggunakan `NavLink`, sehingga status halaman aktif terlihat jelas.

---

## Struktur Folder

```text
dinaolivia_124140213_pertemuan3/
├── docs/
│   ├── screenshots/
│   │   ├── home.png
│   │   ├── stats.png
│   │   ├── form.png
│   │   ├── form-validation.png
│   │   └── test-report.png
│   ├── test-output.txt
│   └── test-report.html
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── BookCard/
│   │   │   ├── BookCard.jsx
│   │   │   └── BookCard.css
│   │   ├── BookFilter/
│   │   │   ├── BookFilter.jsx
│   │   │   └── BookFilter.css
│   │   ├── BookForm/
│   │   │   ├── BookForm.jsx
│   │   │   └── BookForm.css
│   │   ├── BookList/
│   │   │   ├── BookList.jsx
│   │   │   └── BookList.css
│   │   ├── ConfirmDialog/
│   │   ├── EmptyState/
│   │   ├── Icon/
│   │   ├── Layout/
│   │   └── StatusBadge/
│   ├── context/
│   │   ├── BookContext.jsx      # Provider Context API
│   │   └── useBookContext.js    # Context object + hook useBooks
│   ├── data/
│   │   └── initialBooks.js
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   └── useBookStats.js
│   ├── pages/
│   │   ├── BookFormPage/
│   │   ├── Home/
│   │   ├── NotFound/
│   │   └── Stats/
│   ├── test/
│   │   ├── setup.js
│   │   └── testUtils.jsx
│   ├── utils/
│   │   └── bookStatus.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

### Komponen reusable

1. **`BookForm`** — dipakai untuk halaman tambah dan edit, menerima `initialValues`, `mode`, dan `submitLabel`.
2. **`BookFilter`** — search box, filter status, pengurutan, dan jumlah hasil.
3. **`BookList`** — menampilkan grid `BookCard` atau empty state sesuai konteks.
4. **`BookCard`** — kartu buku dengan cover dekoratif, status, metadata, dan aksi edit/hapus.
5. **`ConfirmDialog`** — modal konfirmasi reusable dengan akses keyboard.
6. **`EmptyState`** — tampilan kosong reusable dengan ikon dan CTA.
7. **`StatusBadge`** dan **`Icon`** — komponen kecil yang dipakai di banyak halaman.

---

## Penjelasan Fitur React

### 1. Functional components dan Hooks

Seluruh komponen ditulis sebagai functional component. Hooks yang digunakan antara lain:

- `useState` untuk state form, filter, pencarian, dialog, dan toast.
- `useEffect` untuk menyimpan data, menyinkronkan judul halaman, timer toast, dan mendengarkan event `storage`.
- `useMemo` untuk perhitungan daftar filter dan statistik agar tidak dihitung ulang tanpa perlu.
- `useCallback` untuk menjaga referensi fungsi CRUD di Context.
- `useDeferredValue` untuk menunda pembaruan hasil pencarian saat pengguna mengetik.
- `useRef` untuk memfokuskan kolom pertama yang tidak valid dan tombol batal pada dialog.
- `useId` untuk ID unik pada atribut `aria-labelledby` dan `aria-describedby` dialog.

### 2. Context API

`BookProvider` di `src/context/BookContext.jsx` menyimpan:

```js
{
  books,
  addBook,
  updateBook,
  deleteBook,
  storageError
}
```

Komponen lain mengakses state tersebut melalui custom hook:

```js
const { books, addBook, updateBook, deleteBook } = useBooks()
```

Dengan cara ini, halaman Home, Stats, dan form tidak perlu melakukan prop drilling.

### 3. React Router

`App.jsx` mengatur seluruh rute. Halaman Home, Statistik, dan Form menggunakan layout yang sama melalui nested route `<Outlet />`. Tombol edit mengarah ke `/books/:bookId/edit`, sedangkan tombol tambah mengarah ke `/books/new`.

### 4. Custom hooks

#### `useLocalStorage`

Hook generik untuk membaca dan menulis state ke `localStorage`. Hook ini:

- Menggunakan initializer function agar data dibaca sekali saat mount.
- Menyimpan perubahan dengan `useEffect`.
- Menangani JSON rusak, localStorage diblokir, dan kuota penuh dengan `try/catch`.
- Mendengarkan event `storage` agar data tetap sinkron antar-tab.

#### `useBookStats`

Menghitung ringkasan koleksi dari array buku:

- Total buku.
- Jumlah buku per status.
- Persentase buku yang sedang dibaca.
- Jumlah penulis unik.
- Penulis teratas.
- Buku yang terakhir ditambahkan.

### 5. PropTypes

Seluruh komponen yang menerima props memiliki definisi `propTypes`, misalnya:

```jsx
BookForm.propTypes = {
  initialValues: PropTypes.shape({ ... }),
  onSubmit: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  submitLabel: PropTypes.string,
  mode: PropTypes.oneOf(['create', 'edit']),
}
```

Ini membantu mendeteksi kesalahan tipe data selama pengembangan.

---

## Penyimpanan localStorage

Data disimpan pada key:

```text
rak-buku.books.v1
```

Contoh bentuk data:

```json
[
  {
    "id": "seed-bumi-manusia",
    "title": "Bumi Manusia",
    "author": "Dina Olivia",
    "status": "owned",
    "year": "1980",
    "notes": "Novel sejarah yang ingin dibaca ulang pelan-pelan.",
    "createdAt": "2026-11-02T09:15:00.000Z"
  }
]
```

Status yang valid:

| Nilai | Label | Arti |
| --- | --- | --- |
| `owned` | Milikku | Buku sudah dimiliki. |
| `reading` | Sedang dibaca | Buku sedang aktif dibaca. |
| `wishlist` | Ingin dibeli | Buku masuk daftar buruan. |

Jika `localStorage` masih kosong, aplikasi menampilkan enam data contoh. Data contoh tersebut **bukan** data hardcode di komponen, melainkan nilai awal di `src/data/initialBooks.js`. Setelah pengguna mengubah data, isi `localStorage` yang menjadi sumber utama.

---

## Validasi dan Error Handling

Validasi diterapkan di `BookForm` sebelum data dikirim ke Context:

- **Judul buku** wajib diisi, minimal 2 karakter, maksimal 120 karakter.
- **Nama penulis** wajib diisi, minimal 2 karakter, maksimal 80 karakter.
- **Status buku** wajib dipilih dan harus salah satu dari tiga status yang tersedia.
- **Tahun terbit** opsional, tetapi jika diisi harus 4 digit antara 1000–2100.
- **Catatan pribadi** maksimal 300 karakter.

Feedback visual yang diberikan:

- Border dan background input berubah merah.
- Pesan error muncul tepat di bawah kolom.
- Atribut `aria-invalid` dan `aria-describedby` diisi untuk pembaca layar.
- Ringkasan error muncul di atas form dengan `role="alert"`.
- Fokus otomatis berpindah ke kolom pertama yang salah.
- Error pada satu kolom hilang setelah kolom tersebut diperbaiki.

Error handling lain:

- `useLocalStorage` menangkap kegagalan baca/tulis dan menampilkan banner peringatan di layout.
- Halaman edit menampilkan empty state jika ID buku tidak ditemukan.
- Halaman 404 disediakan untuk rute yang tidak valid.
- Dialog hapus bisa dibatalkan dengan tombol **Batal**, klik backdrop, atau tombol **Escape**.

---

## Testing

Unit test ditulis dengan **Vitest** dan **React Testing Library**. Konfigurasi berada di `vite.config.js` dan `src/test/setup.js`.

### Menjalankan test

```bash
npm run test:run
```

### Ringkasan hasil

| File test | Jumlah test | Cakupan utama |
| --- | ---: | --- |
| `src/utils/bookStatus.test.js` | 2 | Metadata status dan format tanggal. |
| `src/hooks/useLocalStorage.test.js` | 1 | Persistensi dan rehidrasi localStorage. |
| `src/hooks/useBookStats.test.js` | 2 | Perhitungan statistik dan data kosong. |
| `src/components/ConfirmDialog/ConfirmDialog.test.jsx` | 2 | Kondisi dialog, fokus, konfirmasi, dan Escape. |
| `src/context/BookContext.test.jsx` | 2 | Tambah, edit, hapus, dan persistensi Context. |
| `src/components/BookFilter/BookFilter.test.jsx` | 2 | Callback pencarian, filter, dan pengurutan. |
| `src/components/BookForm/BookForm.test.jsx` | 4 | Validasi, error visual, trim data, dan tahun. |
| `src/components/BookList/BookList.test.jsx` | 3 | Kartu buku, aksi, dan empty state. |
| `src/pages/Home/Home.test.jsx` | 2 | Pencarian/filter terintegrasi dan dialog hapus. |
| **Total** | **20** | **9 file test** |

Hasil eksekusi terakhir:

```text
Test Files  9 passed (9)
     Tests  20 passed (20)
  Duration  4.34s
```

![Laporan hasil unit test di terminal](docs/screenshots/test-report.png)

Output lengkap juga tersedia di [`docs/test-output.txt`](docs/test-output.txt), dan versi HTML-nya ada di [`docs/test-report.html`](docs/test-report.html).

---

## Screenshot Antarmuka

### 1. Beranda dan daftar buku

Menampilkan hero, ringkasan koleksi, pencarian, filter status, pengurutan, dan kartu buku.

![Beranda](docs/screenshots/home.png)

### 2. Halaman statistik

Menampilkan ringkasan status, persentase bacaan aktif, penulis favorit, dan buku terbaru.

![Statistik](docs/screenshots/stats.png)

### 3. Form tambah buku

Form reusable yang juga dipakai untuk halaman edit. Status buku dipilih melalui kartu radio.

![Form tambah buku](docs/screenshots/form.png)

### 4. Validasi form

Pesan error, border merah, ringkasan error, dan fokus otomatis ditampilkan saat kolom wajib belum diisi.

![Validasi form](docs/screenshots/form-validation.png)

---

## Catatan Teknis

- Data tidak dikirim ke server mana pun; semuanya berada di browser pengguna.
- Untuk mereset data ke contoh awal, hapus key `rak-buku.books.v1` dari Application → Local Storage di DevTools, lalu refresh halaman.
- Cover buku dibuat dengan CSS dan inisial judul, sehingga tidak membutuhkan gambar eksternal.
- Aplikasi dapat berjalan tanpa koneksi internet setelah dependensi terpasang.
- Tes menggunakan data seed yang diisolasi dengan `localStorage.clear()` pada `afterEach`, sehingga test tidak saling mempengaruhi.
