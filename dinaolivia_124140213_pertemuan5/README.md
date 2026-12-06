# Tugas Pertemuan 5 - Sistem Manajemen Perpustakaan Sederhana

**Nama:** Dina Olivia  
**NIM:** 124140213  
**Kelas Praktikum:** `[Isi Kelas Praktikum]`  
**Mata Kuliah:** Praktikum Pemrograman Berorientasi Objek  
**Folder:** `dinaolivia_124140213_pertemuan5`

Program ini merupakan simulasi sistem manajemen perpustakaan sederhana yang
dibangun dengan Python murni. Fokus implementasinya adalah empat pilar OOP,
yaitu **class/object**, **inheritance**, **encapsulation**, dan
**polymorphism**, serta penggunaan **abstract class** dan **property
decorator**.

---

## Daftar Isi

- [Struktur Folder](#struktur-folder)
- [Deskripsi Program](#deskripsi-program)
- [Penerapan Konsep OOP](#penerapan-konsep-oop)
- [Penjelasan Setiap Berkas](#penjelasan-setiap-berkas)
- [Fitur Program](#fitur-program)
- [Panduan Menjalankan Program](#panduan-menjalankan-program)
- [Screenshot Output](#screenshot-output)
- [Hasil Pengujian](#hasil-pengujian)
- [Catatan Implementasi](#catatan-implementasi)

---

## Struktur Folder

```text
dinaolivia_124140213_pertemuan5/
├── latihan/
│   ├── 01_everything_is_object.py
│   ├── 01_procedural_vs_oop.py
│   ├── 02_class_object.py
│   ├── 03_inheritance.py
│   ├── 04_encapsulation.py
│   ├── 05_polymorphism.py
│   └── 06_abstract_class.py
├── tugas_perpustakaan/
│   ├── library_item.py
│   ├── member.py
│   ├── library.py
│   └── main.py
├── docs/
│   ├── output.txt
│   ├── preview_bagian_1.html
│   ├── preview_bagian_2.html
│   └── screenshots/
│       ├── katalog_dan_pencarian.png
│       └── peminjaman_dan_polymorphism.png
├── README.md
└── .gitignore
```

> Folder `latihan/` berisi contoh kecil untuk setiap konsep OOP. Program
> utama tugas berada di folder `tugas_perpustakaan/`.

---

## Deskripsi Program

Sistem ini mensimulasikan aktivitas dasar sebuah perpustakaan:

1. **Menambahkan item** berupa buku (`Book`) dan majalah (`Magazine`) ke
   dalam koleksi perpustakaan.
2. **Menampilkan katalog** seluruh koleksi atau hanya item yang masih
   tersedia.
3. **Mencari item** berdasarkan ID atau potongan judul. Pencarian tidak
   membedakan huruf besar dan kecil.
4. **Mendaftarkan anggota** perpustakaan melalui class `Member`.
5. **Meminjam item** dan menampilkan status ketersediaan secara otomatis
   melalui property `is_dipinjam`.
6. **Mengembalikan item** dengan perhitungan denda yang berbeda untuk buku
   dan majalah.
7. **Mendemonstrasikan polymorphism** dengan memanggil `get_detail()` dan
   `hitung_denda()` pada objek-objek yang bertipe berbeda melalui tipe
   dasarnya (`LibraryItem`).

Alur eksekusi utama berada di `main.py`:

```text
main.py
  └── membuat objek Library("Perpustakaan Mini Dina")
        ├── menambahkan 3 Book dan 2 Magazine
        ├── menampilkan katalog
        ├── mencari item berdasarkan judul dan ID
        ├── mendaftarkan 2 Member
        ├── meminjam B002
        ├── menampilkan katalog item tersedia
        ├── mengembalikan B002 dengan denda 3 hari
        ├── menampilkan demonstrasi polymorphism
        └── menguji validasi data
```

---

## Penerapan Konsep OOP

### 1. Class dan Object

| Class | Peran |
| --- | --- |
| `LibraryItem` | Abstract class dasar untuk semua item perpustakaan. |
| `Book` | Subclass untuk item buku. |
| `Magazine` | Subclass untuk item majalah. |
| `Member` | Merepresentasikan anggota perpustakaan. |
| `Library` | Mengelola koleksi item dan anggota. |

Objek dibuat di `main.py`, misalnya:

```python
buku = Book("B001", "Python untuk Pemula", 2023, "Andi Wijaya", 320)
majalah = Magazine("M001", "Majalah Teknologi Nusantara", 2024, 12, "Media Nusa")
perpustakaan = Library("Perpustakaan Mini Dina")
```

### 2. Abstract Class dan Inheritance

`LibraryItem` mewarisi `ABC` dari modul `abc` dan memiliki dua abstract
method:

```python
@abstractmethod
def get_detail(self) -> str:
    ...

@abstractmethod
def hitung_denda(self, hari_terlambat: int) -> int:
    ...
```

`Book` dan `Magazine` mewarisi `LibraryItem` melalui `super().__init__()`
dan **wajib** mengimplementasikan kedua method tersebut. Karena
`LibraryItem` masih abstrak, objeknya tidak dapat dibuat secara langsung:

```python
LibraryItem("X", "Tidak jelas", 2024)  # TypeError
```

### 3. Encapsulation

Encapsulation diterapkan dengan access modifier Python:

- **Protected** (`_`) pada `LibraryItem`: `_id_item`, `_judul`,
  `_tahun_terbit`, `_dipinjam`, `_peminjam`, dan `_tanggal_pinjam`.
- **Private** (`__`) pada `Book` dan `Magazine`: `__penulis`,
  `__jumlah_halaman`, `__edisi`, dan `__penerbit`.
- **Private** (`__`) pada `Library`: `__koleksi`, `__anggota`, dan
  `__pinjaman_aktif`.
- **Private** (`__`) pada `Member`: `__id_anggota`, `__nama`, `__kelas`,
  `__aktif`, dan `__pinjaman`.

Data private/protected hanya diakses melalui property atau method resmi.
Contoh property yang digunakan:

```python
@property
def is_dipinjam(self) -> bool:
    """Status pinjam hanya dapat dibaca, tidak dapat diubah langsung."""
    return self._dipinjam


@property
def judul(self) -> str:
    return self._judul


@judul.setter
def judul(self, judul_baru: str) -> None:
    self._judul = self._validasi_teks(judul_baru, "Judul")
```

Koleksi juga dikembalikan sebagai `tuple` melalui property `semua_item`
agar kode di luar class tidak dapat menambah atau menghapus item secara
langsung. Perubahan hanya boleh melalui `tambah_item()`, `pinjam_item()`,
dan `kembalikan_item()`.

### 4. Polymorphism

Polymorphism terlihat ketika `Library.tampilkan_katalog()` memanggil
`item.get_detail()` untuk setiap item. Objek `Book` menjalankan versi
`get_detail()` milik `Book`, sedangkan objek `Magazine` menjalankan versi
milik `Magazine`.

Hal yang sama berlaku pada `hitung_denda()`:

| Tipe item | Denda per hari |
| --- | --- |
| `Book` | Rp1.000 |
| `Magazine` | Rp500 |

Contoh pemanggilan polimorfik di `main.py`:

```python
for item in perpustakaan.semua_item:
    print(item.get_detail())
    print(item.hitung_denda(2))
```

Meskipun variabel `item` bertipe `LibraryItem`, method yang dieksekusi
menyesuaikan class asli objek tersebut.

---

## Penjelasan Setiap Berkas

### `library_item.py`

Berisi:

- `LibraryItem(ABC)` sebagai abstract class dengan atribut protected,
  property `is_dipinjam`, `judul`, `id_item`, `tahun_terbit`, `peminjam`,
  serta method `pinjam()`, `kembalikan()`, `get_detail()`, dan
  `hitung_denda()`.
- `Book(LibraryItem)` dengan atribut `penulis`, `jumlah_halaman`, dan denda
  Rp1.000 per hari.
- `Magazine(LibraryItem)` dengan atribut `edisi`, `penerbit`, dan denda
  Rp500 per hari.

### `member.py`

Berisi class `Member` untuk menyimpan data anggota dan daftar pinjamannya.
Setiap anggota memiliki batas maksimal 3 item. Status anggota dan jumlah
pinjaman hanya dapat dibaca melalui property.

### `library.py`

Berisi class `Library` dengan atribut private `__koleksi`, `__anggota`, dan
`__pinjaman_aktif`. Method utamanya:

| Method | Fungsi |
| --- | --- |
| `tambah_item(item)` | Menambah item dengan validasi tipe dan ID unik. |
| `tambah_anggota(anggota)` | Mendaftarkan anggota baru. |
| `cari_item(kata_kunci)` | Mencari item berdasarkan ID atau judul. |
| `get_item(id_item)` | Mengambil item berdasarkan ID secara persis. |
| `cari_anggota(id_anggota)` | Mengambil anggota berdasarkan ID. |
| `pinjam_item(id_item, anggota)` | Meminjamkan item kepada anggota. |
| `kembalikan_item(id_item, hari_terlambat)` | Mengembalikan item dan menghitung denda. |
| `tampilkan_katalog(hanya_tersedia)` | Menampilkan katalog item. |
| `tampilkan_anggota()` | Menampilkan daftar anggota. |

### `main.py`

Skrip eksekusi yang mendemonstrasikan seluruh fitur:

1. Menambahkan 3 buku dan 2 majalah.
2. Menampilkan seluruh katalog.
3. Mencari item dengan kata kunci `python`, `B003`, `majalah`, dan
   `fisika kuantum` (contoh hasil kosong).
4. Mendaftarkan dua anggota.
5. Meminjam `B002`, menampilkan status, lalu mengembalikannya dengan denda
   tiga hari.
6. Menampilkan demonstrasi polymorphism.
7. Menampilkan demonstrasi encapsulation dan validasi data.
8. Membuktikan bahwa `LibraryItem` tidak dapat dibuat secara langsung karena
   merupakan abstract class.

### Folder `latihan/`

Berisi contoh terpisah untuk memahami konsep OOP:

| Berkas | Materi |
| --- | --- |
| `01_everything_is_object.py` | Semua nilai di Python adalah objek. |
| `01_procedural_vs_oop.py` | Perbandingan gaya prosedural dan OOP. |
| `02_class_object.py` | Membuat class dan objek. |
| `03_inheritance.py` | Pewarisan dan override method. |
| `04_encapsulation.py` | Atribut private dan property. |
| `05_polymorphism.py` | Method yang sama, perilaku berbeda. |
| `06_abstract_class.py` | Abstract class dan abstract method. |

---

## Fitur Program

- [x] Menambahkan item ke perpustakaan.
- [x] Menampilkan katalog seluruh item.
- [x] Menampilkan daftar item yang tersedia.
- [x] Mencari item berdasarkan ID.
- [x] Mencari item berdasarkan judul (case-insensitive).
- [x] Menampilkan status ketersediaan melalui property `is_dipinjam`.
- [x] Meminjam dan mengembalikan item.
- [x] Menghitung denda berbeda untuk buku dan majalah.
- [x] Mendaftarkan dan menampilkan anggota.
- [x] Validasi ID duplikat dan item yang sedang dipinjam.
- [x] Demonstrasi abstract class, inheritance, encapsulation, dan
      polymorphism.

---

## Panduan Menjalankan Program

Prasyarat: **Python 3.9 atau versi lebih baru**. Tidak ada library eksternal
yang perlu dipasang.

Buka terminal, lalu masuk ke folder program utama:

```bash
cd dinaolivia_124140213_pertemuan5/tugas_perpustakaan
python main.py
```

Jika perintah `python` tidak tersedia di Windows, gunakan `py`:

```bash
py main.py
```

Pada Linux/macOS, perintah `python3 main.py` juga dapat digunakan.

Untuk menjalankan contoh latihan:

```bash
cd ../latihan
python 03_inheritance.py
python 04_encapsulation.py
python 05_polymorphism.py
python 06_abstract_class.py
```

Seluruh output program utama juga tersimpan di `docs/output.txt`.

---

## Screenshot Output

### 1. Penambahan item, katalog, dan pencarian

Screenshot ini menunjukkan proses menambahkan 5 item, menampilkan seluruh
katalog, serta mencari item berdasarkan judul (`python`, `majalah`) dan ID
(`B003`).

![Screenshot katalog dan pencarian](docs/screenshots/katalog_dan_pencarian.png)

### 2. Status ketersediaan, peminjaman, denda, dan polymorphism

Screenshot ini menunjukkan status item sebelum/sesudah dipinjam, katalog
item yang tersedia, pengembalian dengan denda, demonstrasi polymorphism,
encapsulation, validasi data, dan pembuktian bahwa abstract class tidak
dapat dibuat objeknya secara langsung.

![Screenshot peminjaman dan polymorphism](docs/screenshots/peminjaman_dan_polymorphism.png)

---

## Hasil Pengujian

| Skenario | Hasil yang Diharapkan | Status |
| --- | --- | --- |
| Menambah 3 buku dan 2 majalah | Total item menjadi 5 | Berhasil |
| Menambah item dengan ID `B001` lagi | Ditolak dengan pesan ID sudah ada | Berhasil |
| Menampilkan katalog | 5 item tampil dengan detail masing-masing | Berhasil |
| Mencari `python` | Menemukan `B001` | Berhasil |
| Mencari `B003` | Menemukan `B003` | Berhasil |
| Mencari `majalah` | Menemukan `M001` dan `M002` | Berhasil |
| Mencari `fisika kuantum` | Tidak ada hasil | Berhasil |
| Meminjam `B002` | Status berubah menjadi dipinjam | Berhasil |
| Menampilkan katalog tersedia | `B002` tidak lagi tampil | Berhasil |
| Mengembalikan `B002` terlambat 3 hari | Denda buku Rp3.000 | Berhasil |
| Meminjam item yang sedang dipinjam | Ditolak dengan pesan validasi | Berhasil |
| Memanggil `hitung_denda(2)` pada buku | Rp2.000 | Berhasil |
| Memanggil `hitung_denda(2)` pada majalah | Rp1.000 | Berhasil |
| Membuat objek `LibraryItem` secara langsung | Ditolak dengan `TypeError` | Berhasil |

---

## Catatan Implementasi

- Seluruh class dan method penting memiliki docstring yang menjelaskan
  fungsi, parameter, dan nilai kembalian.
- Penamaan variabel, fungsi, dan method menggunakan `snake_case`, sedangkan
  class menggunakan `PascalCase`.
- Validasi dilakukan pada input teks, tahun terbit, jumlah halaman, edisi,
  ID duplikat, status peminjaman, dan batas jumlah pinjaman anggota.
- Denda buku dan majalah dibuat berbeda untuk memperlihatkan polymorphism
  yang benar-benar memengaruhi hasil, bukan hanya perbedaan tampilan.
- `Library` menyimpan data koleksi dan anggota dalam atribut private,
  sehingga data tidak dapat diubah sembarangan dari luar class.
- Program tidak memerlukan input interaktif agar hasil eksekusi dapat
  diuji secara konsisten dan didokumentasikan dalam screenshot.
