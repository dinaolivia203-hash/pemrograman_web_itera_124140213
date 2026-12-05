# CampusFlow — Personal Dashboard

**Nama:** Dina Olivia  
**NIM:** 124140213  
**Program Studi:** Teknik Informatika  
**Mata Kuliah:** Praktikum Pemrograman Web

CampusFlow adalah personal dashboard untuk mahasiswa yang menggabungkan pengelolaan tugas, jadwal kuliah mingguan, papan catatan, timer fokus 25 menit, cuaca kampus, dan kutipan harian dalam satu halaman. Seluruh data tersimpan di perangkat pengguna melalui `localStorage`, sehingga dashboard tetap siap dipakai setelah halaman dimuat ulang tanpa memerlukan akun atau server basis data.

Aplikasi dibuat murni dengan **HTML, CSS, dan JavaScript** tanpa framework maupun proses build. Tampilan menggunakan sidebar hijau hutan, aksen lime, latar krem, dan tipografi Fraunces + Plus Jakarta Sans, dengan tata letak responsif untuk desktop, tablet, dan ponsel.

---

## Daftar Isi

1. [Fitur Utama](#fitur-utama)
2. [Tangkapan Layar](#tangkapan-layar)
3. [Fitur ES6+ dan Referensi Baris](#fitur-es6-dan-referensi-baris)
4. [Arsitektur Aplikasi](#arsitektur-aplikasi)
5. [Penyimpanan localStorage](#penyimpanan-localstorage)
6. [Integrasi API](#integrasi-api)
7. [Cara Menjalankan](#cara-menjalankan)
8. [Pengujian Manual](#pengujian-manual)
9. [Struktur Folder](#struktur-folder)

---

## Fitur Utama

### 1. Manajemen tugas (CRUD penuh)

- Menambah, mengedit, menghapus, dan menandai tugas selesai.
- Setiap tugas memiliki judul, mata kuliah, tenggat, prioritas (tinggi/sedang/rendah), status, dan catatan singkat.
- Filter **Semua**, **Hari ini**, **Mendatang**, dan **Selesai**.
- Pencarian real-time berdasarkan judul, mata kuliah, dan deskripsi.
- Penanda tenggat otomatis: *Terlambat*, *Hari ini*, *Besok*, *Lusa*, atau tanggal singkat.
- Pengurutan otomatis: tugas belum selesai lebih dulu, lalu tenggat terdekat, lalu prioritas.
- Progress bar persentase seluruh tugas dan penghitung tugas aktif di sidebar.

### 2. Jadwal kuliah mingguan (CRUD penuh)

- Menambah, mengedit, dan menghapus kelas.
- Data hari, jam mulai, jam selesai, dan ruang.
- Validasi jam selesai harus setelah jam mulai.
- Pengurutan kelas per hari berdasarkan jam mulai.
- Hari ini ditandai otomatis, plus ringkasan kelas berikutnya.
- Total sesi kuliah tampil di kartu statistik.

### 3. Papan catatan (CRUD penuh)

- Menambah, mengedit, dan menghapus catatan.
- Empat warna kartu: *sage*, *butter*, *peach*, dan *sky*.
- Catatan terbaru tampil paling atas.
- Tanggal pembuatan ditampilkan pada setiap kartu.

### 4. Timer fokus 25 menit

- Tombol mulai, jeda, dan reset.
- Hitungan mundur dengan cincin progres.
- Status *SIAP*, *FOKUS*, *JEDA*, dan *SELESAI*.
- Timer dapat dimulai dari kartu fokus atau dari tombol di sidebar.

### 5. Ringkasan harian

- Salam otomatis sesuai waktu: pagi, siang, sore, atau malam.
- Jam digital dan tanggal panjang dalam format Indonesia.
- Statistik jumlah tugas selesai, tugas yang perlu perhatian, kelas minggu ini, dan catatan aktif.
- Ringkasan agenda pada kartu hero dan sidebar.

### 6. Cuaca kampus dan kutipan harian

- Cuaca terkini ITERA, Lampung Selatan, dari **Open-Meteo**.
- Menampilkan suhu, suhu terasa, kelembapan, kecepatan angin, dan kondisi cuaca.
- Kutipan acak dari **DummyJSON** saat tombol refresh ditekan.
- Kutipan lokal berbahasa Indonesia dipakai sebagai nilai awal; kutipan API otomatis diambil bila cache sudah lebih dari 8 jam.
- Jika API gagal, aplikasi tetap berjalan dan menampilkan pesan yang ramah.

### 7. Penyimpanan dan sinkronisasi

- Semua tugas, jadwal, catatan, kutipan, dan cuaca disimpan di `localStorage`.
- Perubahan langsung tersimpan setiap kali CRUD dilakukan.
- Perubahan dari tab lain langsung tercermin melalui event `storage`.
- Data awal contoh disiapkan agar dashboard tidak kosong saat pertama kali dibuka.

### 8. Aksesibilitas dan responsivitas

- Struktur semantik: `aside`, `nav`, `main`, `section`, `article`, `footer`.
- Form menggunakan `label`, teks bantuan, dan atribut `required`.
- Dialog memakai elemen native `<dialog>` dengan `showModal()`.
- `aria-live` pada daftar tugas, jadwal, catatan, dan toast.
- Navigasi keyboard, fokus otomatis pada input pertama, dan tombol dengan `aria-label`.
- Layout menyesuaikan dari sidebar desktop menjadi susunan satu kolom di layar kecil.

---

## Tangkapan Layar

### 1. Dashboard utama — desktop 1440 px

![Dashboard utama CampusFlow](screenshots/01-dashboard-utama.png)

Menampilkan sidebar, sapaan, jam, kutipan, cuaca kampus, timer fokus, statistik, daftar tugas, jadwal kuliah, dan papan catatan.

### 2. Form tambah tugas

![Form tambah tugas CampusFlow](screenshots/02-form-tugas.png)

Dialog tugas dengan input judul, mata kuliah, tenggat, prioritas, status, dan catatan singkat.

### 3. Tampilan mobile — 500 px

![Tampilan mobile CampusFlow](screenshots/03-tampilan-mobile.png)

Layout satu kolom dengan navigasi yang tetap mudah dijangkau dan kartu yang menyesuaikan lebar layar.

---

## Fitur ES6+ dan Referensi Baris

Seluruh referensi di bawah mengacu pada `script.js` versi final. Nomor baris dapat dilihat langsung di editor.

| Fitur ES6+ | Penerapan | Referensi baris |
|---|---|---|
| `const` untuk nilai yang tidak diubah | Kunci penyimpanan, URL API, daftar hari, warna, metadata prioritas/cuaca, ikon SVG | `script.js:8–14`, `script.js:16–57` |
| `let` untuk variabel yang berubah | Penghitung `offset` pada pencarian kelas berikutnya | `script.js:906` |
| Arrow function | Helper `pad`, `localDateISO`, `formatDueDate`, `escapeHTML`, `createId`, `getGreeting`, `getWeatherMeta`; callback `filter`, `sort`, `map` | `script.js:63`, `65`, `84`, `124`, `132`, `141`, `700`, `931`, `942`, `950` |
| Template literal | Pesan tenggat, markup baris tugas, empty state, kartu jadwal, ringkasan kelas berikutnya, kartu catatan, toast | `script.js:86`, `961`, `1018`, `1051`, `1066`, `1092`, `1108`, `1461` |
| Class | Model data `TaskItem`, `ScheduleItem`, `NoteItem`, dan controller `DashboardApp` | `script.js:153`, `208`, `241`, `282` |
| Constructor + getter + static method | Getter `overdue`, `dueToday`, `dueSoon`, `priorityLabel`, `dateLabel`; `toJSON()` dan `static fromJSON()` | `script.js:154–205`, `209–238`, `242–275` |
| Destructuring object pada parameter | Konstruktor model menerima objek; `openConfirm({ title, message, ... })` | `script.js:154`, `209`, `242`, `1381` |
| Destructuring object dari respons API | `const { current } = data` dan `const { quote, author } = data` | `script.js:717`, `757` |
| Destructuring event | `({ target })` pada input pencarian dan delegasi klik | `script.js:594`, `599`, `608`, `616`, `627` |
| Destructuring array | `const [hours, minutes] = time.split(':').map(Number)` | `script.js:120` |
| Spread operator | Menggabungkan state, menyalin objek cuaca/kutipan, menyalin array sebelum sort, membuat objek tugas baru, menambah data ke array | `script.js:12`, `722–728`, `760–768`, `942`, `1172–1177`, `1189–1194`, `1275–1280`, `1348–1353` |
| Default parameter | `date = new Date()`, `prefix = 'item'`, `showToast = false`, `confirmLabel = 'Hapus'` | `script.js:65`, `71`, `124`, `132`, `707`, `747`, `1381` |
| Async function + `await` | `loadRemoteData()`, `fetchWeather()`, `fetchQuote()` | `script.js:690`, `707`, `747` |
| Promise combinasi | `Promise.allSettled()` agar satu API gagal tidak membatalkan API lain | `script.js:700` |
| Optional chaining dan nullish coalescing | `data.quote?.text`, `meta.nightLabel ?? meta.label`, `task?.id ?? ''` | `script.js:142`, `187`, `427`, `1132` |
| `Intl.DateTimeFormat` | Format tanggal, jam, dan nama hari Indonesia | `script.js:79`, `97`, `104`, `113`, `257`, `683` |
| `Object.hasOwn` | Validasi nilai prioritas | `script.js:168` |
| `Array.prototype` modern | `map`, `filter`, `find`, `sort`, `join`, `includes`, `some` | `script.js:418–425`, `843–848`, `931–950`, `1042–1057`, `1101` |
| Event `storage` | Sinkronisasi antar-tab | `script.js:664` |

### Ringkasan pemenuhan ketentuan

| Ketentuan | Status | Bukti |
|---|---|---|
| Menambah, mengedit, menghapus data | Terpenuhi | Tugas `1147–1219`, jadwal `1241–1306`, catatan `1325–1379` |
| `localStorage` | Terpenuhi | `readStorage()` `408`, `persist()` `437`, `JSON.parse` `413`, `JSON.stringify` `447` |
| `let` dan `const` | Terpenuhi | `const` `8–14`; `let` `906`; tidak ada `var` |
| Minimal 3 arrow function | Terpenuhi (lebih dari 10) | `63`, `65`, `84`, `124`, `132`, `141`, `700`, `931`, `942`, `950` |
| Template literal | Terpenuhi | `86`, `961`, `1018`, `1051`, `1066`, `1092`, `1108`, `1461` |
| Async/await atau promise | Terpenuhi | `690`, `700`, `707`, `747` |
| Class | Terpenuhi | `TaskItem` `153`, `ScheduleItem` `208`, `NoteItem` `241`, `DashboardApp` `282` |
| Destructuring | Terpenuhi | Parameter `154`, `209`, `242`, `1381`; API `717`, `757`; event `594` |
| Spread operator | Terpenuhi | `722–728`, `942`, `1172–1177`, `1275–1280`, `1348–1353` |

---

## Arsitektur Aplikasi

Aplikasi memisahkan struktur halaman, tampilan, dan logika ke dalam tiga berkas.

### `index.html`

Berisi struktur semantik dashboard:

- Sidebar navigasi dan kartu profil Dina Olivia.
- Header dengan sapaan, jam, dan tombol tugas baru.
- Hero grid: kutipan, cuaca, dan timer fokus.
- Statistik produktivitas.
- Panel tugas, jadwal, dan catatan.
- Empat dialog: tugas, jadwal, catatan, dan konfirmasi hapus.
- Container toast.

### `style.css`

Berisi seluruh desain visual:

- Variabel warna dan tipografi pada `:root`.
- Layout grid responsif dengan breakpoint untuk tablet dan ponsel.
- Gaya kartu, tombol, form, dialog, toast, dan animasi.
- State visual: `is-active`, `is-complete`, `is-overdue`, `is-invalid`, `is-spinning`.
- Penyesuaian kontras teks agar mudah dibaca.

### `script.js`

Berisi seluruh logika dengan pembagian berikut.

#### 1. Utility functions

Fungsi bantu untuk tanggal, waktu, format, escape HTML, pembuatan ID, salam, dan metadata cuaca. Semuanya menggunakan arrow function agar ringkas dan konsisten.

#### 2. Data model

| Class | Tanggung jawab |
|---|---|
| `TaskItem` | Menyimpan data tugas, menghitung status `overdue`, `dueToday`, `dueSoon`, serta menyediakan `toJSON()` dan `fromJSON()`. |
| `ScheduleItem` | Menyimpan data kelas dan memvalidasi hari serta format jam. |
| `NoteItem` | Menyimpan catatan, warna, dan label tanggal. |
| `DashboardApp` | Controller utama: state, event, render, CRUD, timer, API, dan localStorage. |

#### 3. Controller `DashboardApp`

Alur utama saat halaman dibuka:

1. `constructor()` menyiapkan state awal dan timer (`script.js:283`).
2. `readStorage()` membaca data lama; jika tidak ada, `createDefaultState()` membuat data contoh (`script.js:299`, `312`, `408`).
3. `cacheElements()` menyimpan referensi elemen DOM (`script.js:454`).
4. `bindEvents()` memasang seluruh event listener (`script.js:548`).
5. `renderAll()` merender semua bagian dashboard (`script.js:784`).
6. `startClock()` menjalankan jam dan pembaruan salam (`script.js:674`).
7. `loadRemoteData()` memuat cuaca dan kutipan secara asynchronous (`script.js:690`).

Setiap operasi CRUD mengikuti pola yang sama:

```js
this.state = {
  ...this.state,
  tasks: /* array baru hasil map/filter atau penambahan */
};

this.persist();
this.renderAll();
this.showToast('Pesan berhasil.', 'success');
```

Pola ini membuat state selalu berupa objek baru, sehingga perubahan mudah dilacak dan tidak mengubah objek lama secara langsung.

---

## Penyimpanan localStorage

- **Kunci penyimpanan:** `campusflow:v1` (`script.js:8`).
- **Format:** JSON string dari objek state.
- **Kapan disimpan:** setelah tambah, edit, hapus, toggle tugas, pembaruan cuaca, dan pembaruan kutipan.
- **Kapan dibaca:** saat aplikasi pertama kali dimuat.
- **Fallback:** bila data rusak atau tidak lengkap, aplikasi memakai data default dan menampilkan peringatan di console tanpa menghentikan halaman.

Contoh struktur data:

```json
{
  "tasks": [
    {
      "id": "task-mf3k2a-x9d1p",
      "title": "Revisi laporan praktikum Pemrograman Web",
      "course": "Pemrograman Web",
      "dueDate": "2026-12-05",
      "priority": "tinggi",
      "completed": false,
      "description": "Rapikan bagian pembahasan dan daftar pustaka.",
      "createdAt": "2026-12-05T13:20:00.000Z"
    }
  ],
  "schedules": [
    {
      "id": "class-mf3k2b-a1b2c",
      "course": "Pemrograman Web",
      "day": "Senin",
      "start": "08:00",
      "end": "10:30",
      "room": "Lab Komputer 3"
    }
  ],
  "notes": [
    {
      "id": "note-mf3k2c-c3d4e",
      "title": "Target minggu ini",
      "content": "Selesaikan tiga tugas utama sebelum Jumat.",
      "color": "sage",
      "createdAt": "2026-12-05T13:20:00.000Z"
    }
  ],
  "quote": {
    "text": "Satu langkah kecil hari ini lebih baik daripada rencana besar yang tak pernah dimulai.",
    "author": "CampusFlow",
    "source": "local",
    "fetchedAt": "2026-12-05T13:20:00.000Z"
  },
  "weather": null,
  "meta": {
    "createdAt": "2026-12-05T13:20:00.000Z"
  }
}
```

### Sinkronisasi antar-tab

Listener `storage` (`script.js:664`) mendeteksi perubahan kunci `campusflow:v1` dari tab lain. Data dibaca ulang, lalu seluruh tampilan dirender kembali. Dengan begitu, menambah tugas di satu tab langsung terlihat di tab lain pada perangkat yang sama.

### Mengosongkan data

Buka DevTools → **Application** → **Local Storage** → pilih origin aplikasi → hapus kunci `campusflow:v1`, lalu muat ulang halaman. Data contoh akan dibuat kembali.

---

## Integrasi API

### 1. Open-Meteo — cuaca kampus

- Endpoint: `https://api.open-meteo.com/v1/forecast`
- Koordinat: ITERA, Lampung Selatan (`latitude=-5.36`, `longitude=105.31`).
- Parameter: suhu, kelembapan, suhu terasa, kondisi siang/malam, kode cuaca, dan kecepatan angin.
- Zona waktu: `Asia/Jakarta`.
- Fungsi: `fetchWeather()` (`script.js:707`).
- Data disimpan ke state dan `localStorage`, sehingga cuaca terakhir tetap tampil saat offline.
- Tombol refresh memaksa pengambilan data baru.
- Kode cuaca diterjemahkan ke label dan ikon melalui `WEATHER_META` (`script.js:22–51`).

### 2. DummyJSON — kutipan acak

- Endpoint: `https://dummyjson.com/quotes/random`.
- Fungsi: `fetchQuote()` (`script.js:747`).
- Kutipan disimpan bersama waktu pengambilan (`fetchedAt`).
- Saat halaman dibuka, kutipan hanya diambil otomatis jika cache lebih dari 8 jam (`script.js:690–705`).
- Tombol refresh selalu mengambil kutipan baru.
- Bila gagal, kutipan lama tetap ditampilkan dan pengguna mendapat toast error.

### Penanganan kegagalan

Kedua fungsi API memakai `try...catch...finally`:

- `try` menjalankan `fetch`, memeriksa `response.ok`, lalu memproses JSON.
- `catch` mencatat error, menampilkan pesan yang ramah, dan tidak menghentikan aplikasi.
- `finally` selalu menghentikan indikator loading.

`Promise.allSettled()` pada `loadRemoteData()` memastikan kegagalan salah satu API tidak membatalkan API lainnya.

---

## Cara Menjalankan

### Opsi 1 — server lokal (disarankan)

Jalankan dari folder proyek:

```bash
python -m http.server 4173
```

Lalu buka:

```text
http://localhost:4173/
```

Alternatif:

- VS Code + ekstensi **Live Server** → klik **Go Live**.
- Node.js: `npx serve .`

Server lokal disarankan agar `fetch` ke API berjalan dengan origin yang konsisten dan `localStorage` tersimpan per origin.

### Opsi 2 — buka langsung

Buka `index.html` di browser modern. Aplikasi tetap berjalan, tetapi beberapa browser membatasi `fetch` atau `localStorage` pada protokol `file://`. Jika cuaca/kutipan tidak muncul, gunakan Opsi 1.

### Browser yang didukung

- Chrome / Edge versi terbaru
- Firefox versi terbaru
- Safari versi terbaru

Fitur yang dipakai: `<dialog>`, `localStorage`, `fetch`, `Intl`, class, dan optional chaining.

---

## Pengujian Manual

Pengujian dilakukan pada Chrome dengan server lokal `http://127.0.0.1:4173/`.

| Skenario | Langkah | Hasil |
|---|---|---|
| Tambah tugas | Klik **Tugas baru**, isi judul dan tenggat, simpan | Tugas muncul di urutan yang sesuai, statistik dan progress bar berubah |
| Edit tugas | Klik ikon pensil, ubah judul/prioritas, simpan | Perubahan langsung terlihat dan tersimpan |
| Hapus tugas | Klik ikon hapus, konfirmasi | Tugas hilang dan toast muncul |
| Toggle selesai | Centang checkbox tugas | Tugas pindah ke status selesai, progress bertambah |
| Filter dan pencarian | Klik chip filter, ketik kata kunci | Daftar tersaring sesuai filter dan kata kunci |
| Tambah jadwal | Isi mata kuliah, hari, jam, ruang | Kelas muncul di hari yang benar |
| Validasi jadwal | Isi jam selesai lebih awal dari jam mulai | Form menolak dan menampilkan pesan kesalahan |
| Edit/hapus jadwal | Gunakan tombol pensil/hapus | Data berubah dan ringkasan kelas berikutnya ikut diperbarui |
| Tambah catatan | Isi judul, isi, pilih warna | Kartu catatan muncul dengan warna yang dipilih |
| Edit/hapus catatan | Gunakan tombol pada kartu | Perubahan tersimpan dan tampilan diperbarui |
| Persistensi | Muat ulang halaman setelah CRUD | Semua data tetap ada |
| Sinkronisasi tab | Buka dua tab, ubah data di salah satu tab | Tab lain ikut memperbarui |
| Timer fokus | Mulai, jeda, reset | Hitungan mundur dan status berjalan benar |
| Cuaca | Muat halaman, klik refresh | Data Open-Meteo tampil; kegagalan ditangani dengan pesan |
| Kutipan | Klik refresh | Kutipan DummyJSON berubah dan tersimpan |
| Responsif | Perkecil lebar jendela hingga 500 px | Layout satu kolom, tidak ada overflow horizontal |
| Aksesibilitas | Navigasi keyboard, periksa label dan kontras | Dialog dapat ditutup, input fokus otomatis, teks terbaca |

### Pemeriksaan tambahan

- Tidak ada error JavaScript di console saat pemuatan normal.
- Tidak ada `var`; hanya `const` dan satu `let` yang memang diperlukan.
- Data awal: 5 tugas, 8 jadwal, dan 4 catatan.
- Setelah pengujian, data dikembalikan ke kondisi awal.

---

## Struktur Folder

```text
dinaolivia_124140213_pertemuan2/
├── index.html
├── style.css
├── script.js
├── README.md
└── screenshots/
    ├── 01-dashboard-utama.png
    ├── 02-form-tugas.png
    └── 03-tampilan-mobile.png
```

---

## Catatan Desain

- **Warna:** hijau hutan `#143c34` untuk sidebar, lime `#c6f36b` sebagai aksen, krem `#f5f1e8` untuk latar.
- **Tipografi:** Fraunces untuk judul dan Plus Jakarta Sans untuk teks antarmuka.
- **Hierarki:** satu aksi utama per area, tombol sekunder dibuat lebih tenang.
- **Konsistensi:** semua kartu memakai radius, bayangan, dan spasi yang sama.
- **Micro-interaction:** hover, transisi, spinner refresh, dan toast memberi umpan balik tanpa berlebihan.
- **Aksesibilitas:** kontras teks diperiksa, tombol ikon memiliki label, dan dialog memakai elemen native yang mendukung keyboard.

---

Dibuat oleh **Dina Olivia** · NIM **124140213** · Teknik Informatika.
