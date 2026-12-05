/**
 * Data awal hanya dipakai saat localStorage masih kosong.
 * Tujuannya agar pengguna baru langsung melihat contoh tampilan rak buku.
 */
const initialBooks = [
  {
    id: 'seed-bumi-manusia',
    title: 'Bumi Manusia',
    author: 'Dina Olivia',
    status: 'owned',
    year: '1980',
    notes: 'Novel sejarah yang ingin dibaca ulang pelan-pelan.',
    createdAt: '2026-11-02T09:15:00.000Z',
  },
  {
    id: 'seed-filosofi-teras',
    title: 'Filosofi Teras',
    author: 'Hanung Akbar Pramusintho',
    status: 'reading',
    year: '2018',
    notes: 'Bab tentang mengelola hal yang di luar kendali.',
    createdAt: '2026-11-08T13:40:00.000Z',
  },
  {
    id: 'seed-atomic-habits',
    title: 'Atomic Habits',
    author: 'Nazhifa',
    status: 'owned',
    year: '2018',
    notes: 'Buku pegangan untuk membangun kebiasaan kecil.',
    createdAt: '2026-11-12T07:30:00.000Z',
  },
  {
    id: 'seed-laut-bercerita',
    title: 'Laut Bercerita',
    author: 'Tarisa Menova',
    status: 'wishlist',
    year: '2017',
    notes: 'Banyak yang merekomendasikan, tunggu diskon.',
    createdAt: '2026-11-18T16:05:00.000Z',
  },
  {
    id: 'seed-pulang',
    title: 'Pulang',
    author: 'Tarisa Menova',
    status: 'reading',
    year: '2012',
    notes: 'Lanjutan bacaan setelah Laut Bercerita.',
    createdAt: '2026-11-23T10:20:00.000Z',
  },
  {
    id: 'seed-midnight-library',
    title: 'The Midnight Library',
    author: 'Dina Olivia',
    status: 'wishlist',
    year: '2020',
    notes: 'Tertarik dengan premis perpustakaan di antara hidup dan mati.',
    createdAt: '2026-11-28T19:45:00.000Z',
  },
]

export default initialBooks
