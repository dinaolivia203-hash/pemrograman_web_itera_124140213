# KasirKita — Mini POS Kantin Kampus

Aplikasi web kasir & keranjang belanja sederhana untuk kantin atau toko kampus. Dibuat sebagai
Tugas Praktikum Pertemuan 1 mata kuliah Pemrograman Web, mencakup tiga kompetensi dasar:
**validasi form**, **kalkulator perhitungan otomatis**, dan **manajemen keranjang berbasis `localStorage`**.

---

## 1. Identitas

| Keterangan | Data |
| --- | --- |
| Nama Lengkap | **Dina Olivia** |
| NIM | **123140213** |
| Kelas Praktikum | `[Isi Kelas Praktikum]` |
| Mata Kuliah | Pemrograman Web |
| Pertemuan | 1 (satu) |
| Repository | [github.com/dinaolivia203-hash/pemrograman_web_itera_123140213](https://github.com/dinaolivia203-hash/pemrograman_web_itera_123140213) |
| Folder Proyek | `dinaolivia_123140213_pertemuan1/` |

---

## 2. Deskripsi Aplikasi

**KasirKita** adalah aplikasi *Mini Point of Sale* (POS) yang dipakai kasir kantin kampus untuk
mencatat barang belanjaan pelanggan, menghitung total secara otomatis, menerapkan diskon, serta
menghitung uang kembalian.

**Studi kasus:** kasir kantin kampus melayani pembeli yang membeli beberapa barang sekaligus
(misalnya buku tulis, air mineral, dan kotak pensil). Kasir perlu menambahkan barang satu per satu,
melihat total belanja, memberi diskon bila belanja mencapai nominal tertentu, lalu menghitung
kembalian dari uang yang diterima.

**Tujuan pembuatan:**

1. Menerapkan validasi input form di sisi klien (JavaScript) beserta pesan error yang jelas.
2. Menerapkan logika perhitungan otomatis (subtotal, total, diskon, total akhir, kembalian).
3. Menerapkan pengelolaan data keranjang belanja yang persisten dengan `localStorage`
   (`JSON.stringify()` untuk menyimpan dan `JSON.parse()` untuk memuat).
4. Melatih pembuatan antarmuka yang rapi, mudah dibaca, dan responsif hanya dengan HTML, CSS, dan JavaScript murni (tanpa framework).

---

## 3. Struktur Folder

```text
pemrograman_web_itera_123140213/          <- root repository GitHub
└── dinaolivia_123140213_pertemuan1/
    ├── index.html                          <- struktur halaman aplikasi
    ├── style.css                           <- seluruh styling antarmuka
    ├── script.js                           <- logika validasi, kalkulasi, localStorage
    ├── README.md                           <- dokumentasi ini
    ├── screenshots/
    │   ├── 01-tampilan-utama.png
    │   ├── 02-validasi-error.png
    │   └── 03-kalkulasi-dan-riwayat.png
    └── modul/                              <- latihan selama mengikuti materi praktikum
        ├── latihan1_validasi_form.html
        ├── latihan2_kalkulator_belanja.html
        └── latihan3_localstorage.html
```

---

## 4. Panduan Menjalankan

Aplikasi tidak memerlukan instalasi, *build tool*, atau koneksi internet.

**Cara 1 — Live Server (disarankan, sesuai materi praktikum):**

1. Buka folder proyek di **Visual Studio Code** (`File → Open Folder`).
2. Pasang ekstensi **Live Server** (Ritwick Dey) dari panel Extensions.
3. Klik kanan `index.html` → **Open with Live Server**.
4. Browser terbuka otomatis di `http://127.0.0.1:5500/.../index.html`.

**Cara 2 — Langsung dibuka di browser:**

1. Klik dua kali file `index.html`, atau klik kanan → *Open with* → browser pilihan Anda.
2. Aplikasi langsung berjalan (localStorage tetap bekerja pada protokol `file://` di Chrome/Edge/Firefox).

**Cara 3 — Server lokal sederhana (opsional):**

```bash
# Python 3
python -m http.server 8000

# lalu buka http://localhost:8000/dinaolivia_123140213_pertemuan1/
```

**Cara mencoba alur lengkap:**

1. Isi form: nama `Buku Tulis`, harga `7500`, qty `2` → klik **Tambah ke Keranjang**.
2. Tambah lagi: `Kotak Pensil`, `25000`, qty `2` → total melewati Rp 50.000 dan diskon 10% otomatis muncul.
3. Isi **Uang Bayar** `100000` → kembalian langsung dihitung.
4. Klik **Selesaikan & Simpan** → transaksi masuk ke tabel riwayat dan keranjang dikosongkan.
5. Refresh halaman → data keranjang/riwayat tetap ada karena tersimpan di `localStorage`.

---

## 5. Daftar Fitur

### a. Validasi Form Input Barang
- [x] Nama barang wajib diisi dan minimal **3 karakter** (spasi berlebih otomatis dirapikan).
- [x] Harga satuan wajib berupa angka positif, **minimal Rp 500**; nilai `0`, negatif, huruf, dan kosong ditolak.
- [x] Qty wajib berupa **bilangan bulat minimal 1**; angka desimal seperti `1.5` ditolak (tidak dibulatkan).
- [x] Pesan error berwarna **merah** muncul tepat di bawah input yang salah (dengan ikon ⚠ dan atribut `role="alert"`).
- [x] Border input yang salah berubah merah, dan pesan hilang otomatis saat input diperbaiki.
- [x] Barang **tidak masuk** ke keranjang selama data belum valid.
- [x] Form otomatis **di-reset** dan fokus kembali ke input nama setelah data berhasil ditambahkan.
- [x] Mendukung format ribuan `5.000` maupun `5000`, serta awalan `Rp`.

### b. Kalkulator & Perhitungan Otomatis
- [x] **Subtotal** per baris dihitung otomatis: `harga satuan × qty`.
- [x] **Total belanja** menjumlahkan seluruh subtotal secara otomatis.
- [x] **Diskon otomatis 10%** bila total belanja ≥ **Rp 50.000**.
- [x] **Kode promo `HEMAT10`** sebagai alternatif diskon 10% (dapat dipakai walau total < Rp 50.000).
- [x] Nominal diskon dan **total akhir** yang harus dibayar selalu ditampilkan.
- [x] **Uang bayar** → **kembalian** dihitung otomatis (`uang bayar − total akhir`).
- [x] Jika uang kurang, muncul peringatan *"Uang belum mencukupi. Kurang Rp …"* dan transaksi tidak dapat diselesaikan.
- [x] Tombol nominal cepat: **Uang Pas**, Rp 20.000, Rp 50.000, Rp 100.000.
- [x] Semua angka diformat Rupiah (`Rp 12.500`) memakai `toLocaleString('id-ID')`.

### c. Manajemen Keranjang & LocalStorage
- [x] Tabel keranjang dengan kolom **No, Nama Barang, Harga Satuan, Qty, Subtotal, Aksi**.
- [x] Tombol **Hapus** per baris; total, diskon, dan kembalian langsung dihitung ulang.
- [x] Barang dengan nama & harga sama otomatis digabung (qty ditambahkan).
- [x] Keranjang disimpan ke `localStorage` dengan `JSON.stringify()` dan dimuat dengan `JSON.parse()`
      (key: `minipos:keranjang`, `minipos:promo`, `minipos:riwayat`).
- [x] Isi keranjang **tidak hilang** saat halaman di-refresh atau browser ditutup.
- [x] Data yang rusak/tidak valid di `localStorage` dibersihkan lewat fungsi sanitasi saat dimuat.
- [x] Tombol **Transaksi Baru / Reset** mengosongkan keranjang **dan** menghapus data keranjang di `localStorage`.
- [x] **Selesaikan & Simpan** menyimpan struk ke tabel riwayat transaksi (juga persisten), lalu mengosongkan keranjang.
- [x] Sinkronisasi antar tab: perubahan `localStorage` di tab lain ikut memperbarui tampilan (`storage` event).

### d. Antarmuka (UI/UX)
- [x] Layout dua kolom (form di kiri, keranjang di kanan) yang otomatis menjadi satu kolom di layar kecil.
- [x] Tabel bisa digeser horizontal pada layar sempit (tanpa merusak layout).
- [x] Angka rata kanan dengan *tabular numerals* agar mudah dibaca.
- [x] Notifikasi *toast* untuk umpan balik setiap aksi (tambah, hapus, promo, transaksi).
- [x] Badge jumlah jenis barang, badge diskon, dan *empty state* yang informatif.
- [x] Mendukung navigasi keyboard, `aria-label`, `aria-live`, serta *skip link*.

---

## 6. Tangkapan Layar

### 6.1 Tampilan form input utama

![Tampilan utama aplikasi](screenshots/01-tampilan-utama.png)

Tampilan awal: form input barang di sebelah kiri, keranjang belanja, ringkasan pembayaran, dan
riwayat transaksi. Form diisi contoh `Buku Tulis`, harga `7500`, qty `2`.

### 6.2 Tampilan saat validasi error muncul

![Validasi error pada form](screenshots/02-validasi-error.png)

Contoh input tidak valid: nama `Ab` (kurang dari 3 karakter), harga `abc` (bukan angka), dan qty `0`.
Pesan error merah tampil di bawah masing-masing input dan barang **tidak** masuk ke keranjang.

### 6.3 Tampilan hasil perhitungan dan tabel riwayat

![Hasil perhitungan dan riwayat](screenshots/03-kalkulasi-dan-riwayat.png)

Keranjang berisi 3 barang dengan total belanja **Rp 80.500**. Karena melewati Rp 50.000, diskon 10%
(**Rp 8.050**) otomatis diterapkan sehingga total akhir **Rp 72.450**. Uang bayar **Rp 100.000**
menghasilkan kembalian **Rp 27.550**. Tabel riwayat menampilkan transaksi yang sudah disimpan.

---

## 7. Penjelasan Teknis Singkat

### 7.1 Alur validasi input (`validasiBarang`)

1. Event `submit` pada `#form-barang` ditangkap dengan `event.preventDefault()` agar halaman tidak reload.
2. Nilai ketiga input dibaca dan dibersihkan (`trim`, spasi ganda dirapikan).
3. Setiap field diperiksa berurutan; pesan disimpan pada objek `errors`:

   ```js
   if (!namaBersih)            errors.nama  = 'Nama barang wajib diisi.';
   else if (namaBersih.length < 3) errors.nama = 'Nama barang minimal 3 karakter.';

   if (Number.isNaN(hargaAngka))          errors.harga = 'Harga satuan harus berupa angka...';
   else if (hargaAngka < 500)             errors.harga = 'Harga satuan minimal Rp 500.';
   ```

4. `parseAngka()` hanya menerima digit murni atau titik sebagai pemisah ribuan
   (`5.000` → `5000`), sedangkan `parseQty()` hanya menerima digit sehingga `1.5` ditolak.
5. `tampilkanSemuaError()` menulis pesan ke elemen `#error-<field>`, menambahkan class
   `.is-invalid` pada pembungkus input, dan memfokuskan input pertama yang salah.
6. Jika `Object.keys(errors).length === 0`, barang dikirim ke `tambahKeKeranjang()`, lalu
   `form.reset()` dipanggil agar form kembali kosong.

### 7.2 Algoritma kalkulator keuangan

```text
subtotal(item)   = harga × qty
totalBelanja     = Σ subtotal(item)
diskon           = 10% × totalBelanja   jika totalBelanja ≥ 50.000  atau promo HEMAT10 aktif
totalAkhir       = totalBelanja − diskon
kembalian        = uangBayar − totalAkhir     (jika uangBayar ≥ totalAkhir)
```

- Fungsi murni `hitungSubtotal()`, `hitungTotalBelanja()`, `hitungDiskon()`, dan `hitungRingkasan()`
  memisahkan logika hitung dari manipulasi DOM.
- Setiap perubahan state (tambah, hapus, promo, uang bayar) memanggil `renderSemua()` sehingga
  tabel, ringkasan, dan kembalian selalu konsisten — tidak ada angka yang dihitung manual di HTML.
- Kembalian dihitung ulang setiap kali input `#uang-bayar` berubah (`input` event). Jika hasilnya
  negatif, ditampilkan status *"Kurang Rp …"* dan tombol simpan menolak transaksi.
- Pembulatan memakai `Math.round()` agar tidak muncul pecahan sen pada Rupiah.

### 7.3 Mekanisme serialisasi `localStorage`

```js
// Simpan: array objek -> string JSON
localStorage.setItem('minipos:keranjang', JSON.stringify(keranjang));

// Muat: string JSON -> array objek
const data = JSON.parse(localStorage.getItem('minipos:keranjang'));
```

- Tiga key yang dipakai: `minipos:keranjang` (array item), `minipos:promo` (boolean status promo),
  dan `minipos:riwayat` (array transaksi selesai).
- `bacaStorage()` membungkus `JSON.parse()` dengan `try/catch`; bila data kosong, rusak, atau bukan
  JSON valid, aplikasi kembali ke nilai default tanpa error di console.
- `sanitasiKeranjang()` memvalidasi ulang setiap item hasil `JSON.parse()` (nama berupa string,
  harga ≥ 500, qty bilangan bulat ≥ 1) agar data lama/rusak tidak merusak perhitungan.
- `tulisStorage()` menangani kegagalan penulisan (misalnya kuota penuh atau mode privat) dan
  menampilkan toast error.
- `hapusStorageKeranjang()` dipanggil oleh tombol **Transaksi Baru** untuk menghapus data keranjang
  sekaligus status promo, sedangkan riwayat transaksi tetap disimpan sampai dihapus manual.

### 7.4 Daftar fungsi utama pada `script.js`

| Kelompok | Fungsi |
| --- | --- |
| Utilitas | `formatRupiah`, `parseAngka`, `parseQty`, `buatId`, `escapeHtml`, `tampilkanToast` |
| Penyimpanan | `bacaStorage`, `tulisStorage`, `simpanKeranjang`, `simpanRiwayat`, `muatState`, `sanitasiKeranjang` |
| Validasi | `validasiBarang`, `terapkanError`, `tampilkanSemuaError` |
| Keranjang | `tambahKeKeranjang`, `hapusItem`, `kosongkanKeranjang`, `tanganiSubmitBarang` |
| Perhitungan | `hitungSubtotal`, `hitungTotalBelanja`, `hitungDiskon`, `hitungRingkasan`, `hitungKembalian` |
| Render | `renderKeranjang`, `renderRingkasan`, `renderKembalian`, `renderRiwayat`, `renderSemua` |
| Transaksi | `terapkanPromo`, `isiNominalCepat`, `selesaikanTransaksi`, `resetTransaksi`, `hapusRiwayat` |

---

## 8. Hasil Pengujian Manual

| Skenario | Input | Hasil yang diharapkan | Status |
| --- | --- | --- | --- |
| Nama terlalu pendek | `Ab` | Error "Nama barang minimal 3 karakter" | ✅ |
| Harga bukan angka | `abc` | Error "Harga satuan harus berupa angka" | ✅ |
| Harga di bawah minimum | `400` | Error "Harga satuan minimal Rp 500" | ✅ |
| Qty nol | `0` | Error "Jumlah minimal 1" | ✅ |
| Qty desimal | `1.5` | Ditolak, bukan dibulatkan menjadi 15 | ✅ |
| Data valid | `Buku Tulis`, `7500`, `2` | Masuk keranjang, subtotal Rp 15.000, form reset | ✅ |
| Diskon otomatis | total Rp 50.500 | Diskon 10% = Rp 5.050, total akhir Rp 45.450 | ✅ |
| Uang kurang | bayar Rp 40.000 | "Uang belum mencukupi. Kurang Rp 5.450" | ✅ |
| Kembalian | bayar Rp 50.000 | Kembalian Rp 4.550 | ✅ |
| Hapus item | hapus 1 baris | Total & diskon langsung dihitung ulang | ✅ |
| Kode promo | `HEMAT10` | Diskon 10% aktif walau total < Rp 50.000 | ✅ |
| Persistensi | refresh halaman | Keranjang & riwayat tetap tampil | ✅ |
| Reset | tombol Transaksi Baru | Keranjang kosong, `localStorage` keranjang terhapus | ✅ |

---

## 9. Teknologi

- HTML5 (semantik, `aria-*`, form `novalidate` untuk validasi kustom)
- CSS3 (CSS variables, Grid, Flexbox, media query responsif, gaya cetak)
- JavaScript ES6+ (DOM API, event delegation, `Intl`/`toLocaleString`, `localStorage`, `crypto.randomUUID`)

Tanpa framework, tanpa dependensi eksternal, tanpa CDN.

---

## 10. Catatan

- Folder `modul/` berisi latihan terpisah yang dikerjakan saat mengikuti materi praktikum:
  1. `latihan1_validasi_form.html` — validasi nama & umur.
  2. `latihan2_kalkulator_belanja.html` — kalkulator subtotal, diskon, dan total.
  3. `latihan3_localstorage.html` — daftar catatan persisten dengan `JSON.stringify`/`JSON.parse`.
- Data `localStorage` bersifat per-browser dan per-origin. Jika ingin memulai dari keadaan kosong,
  buka DevTools → **Application → Local Storage** lalu hapus key `minipos:*`, atau klik **Transaksi Baru**.
