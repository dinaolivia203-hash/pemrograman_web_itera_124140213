# Tugas Pertemuan 6 - RESTful API Manajemen Mahasiswa & Mata Kuliah

**Nama:** Dina Olivia  
**NIM:** 124140213  
**Kelas Praktikum:** `[Isi Kelas Praktikum]`  
**Mata Kuliah:** Praktikum Pemrograman Web  
**Folder:** `dinaolivia_124140213_pertemuan6`

Aplikasi ini merupakan RESTful API berbasis **Pyramid** dan **PostgreSQL** untuk
mengelola data **mahasiswa** dan **mata kuliah**. Aplikasi menerapkan model
data SQLAlchemy ORM, migrasi database Alembic, URL dispatch Pyramid, serta view
controller CRUD yang mengembalikan response JSON.

---

## Daftar Isi

- [Deskripsi Aplikasi](#deskripsi-aplikasi)
- [Fitur](#fitur)
- [Struktur Repositori](#struktur-repositori)
- [Prasyarat](#prasyarat)
- [Instalasi](#instalasi)
- [Konfigurasi Database PostgreSQL](#konfigurasi-database-postgresql)
- [Migrasi Database dengan Alembic](#migrasi-database-dengan-alembic)
- [Seeding Data Awal](#seeding-data-awal)
- [Menjalankan Server](#menjalankan-server)
- [Daftar Endpoint](#daftar-endpoint)
- [Contoh Pengujian cURL](#contoh-pengujian-curl)
- [Status Code dan Format Response](#status-code-dan-format-response)
- [Aturan Validasi](#aturan-validasi)
- [Hasil Pengujian](#hasil-pengujian)
- [Screenshot Bukti Pengujian](#screenshot-bukti-pengujian)
- [Catatan Implementasi](#catatan-implementasi)

---

## Deskripsi Aplikasi

Aplikasi menyediakan dua modul utama:

1. **Manajemen Mahasiswa** - CRUD data mahasiswa (nama, NIM, jurusan, dan
   angkatan).
2. **Manajemen Mata Kuliah** - CRUD data mata kuliah (kode mata kuliah, nama
   mata kuliah, SKS, dan semester).

Seluruh endpoint mengembalikan JSON. Data disimpan pada PostgreSQL melalui
SQLAlchemy ORM. Perubahan skema database dikelola dengan Alembic, sedangkan
data awal diisi melalui skrip seeding yang idempoten.

Arsitektur aplikasi:

```text
HTTP Request
    │
    ▼
routes.py (URL dispatch + request_method)
    │
    ▼
views/*.py (validasi + view controller)
    │
    ▼
models/*.py (SQLAlchemy ORM)
    │
    ▼
PostgreSQL
```

### Skema Tabel `matakuliah`

| Kolom | Tipe | Constraint | Keterangan |
| --- | --- | --- | --- |
| `id` | Integer | Primary Key, autoincrement | ID mata kuliah |
| `kode_mk` | Text | Unique, Not Null | Contoh: `IF2110` |
| `nama_mk` | Text | Not Null | Contoh: `Pemrograman Web` |
| `sks` | Integer | Not Null | Jumlah SKS (> 0) |
| `semester` | Integer | Not Null | Semester (> 0) |

### Skema Tabel `mahasiswa`

| Kolom | Tipe | Constraint | Keterangan |
| --- | --- | --- | --- |
| `id` | Integer | Primary Key, autoincrement | ID mahasiswa |
| `nama` | Text | Not Null | Nama lengkap |
| `nim` | Text | Unique, Not Null | Nomor Induk Mahasiswa |
| `jurusan` | Text | Not Null | Program studi |
| `angkatan` | Integer | Not Null | Tahun angkatan (> 0) |

---

## Fitur

- [x] Model ORM `Mahasiswa` dan `Matakuliah` dengan method `to_dict()`.
- [x] Migrasi Alembic untuk tabel `mahasiswa` dan `matakuliah`.
- [x] Seeding minimal 3 data mahasiswa dan 3 data mata kuliah.
- [x] CRUD lengkap untuk mahasiswa dan mata kuliah.
- [x] Routing dengan predikat `request_method` untuk setiap operasi.
- [x] Validasi field wajib, tipe data, nilai positif, dan keunikan
      `nim`/`kode_mk`.
- [x] Response JSON dengan status code `200`, `400`, dan `404`.
- [x] Dokumentasi endpoint, contoh cURL, dan bukti pengujian.

---

## Struktur Repositori

```text
dinaolivia_124140213_pertemuan6/
├── development.ini
├── production.ini
├── setup.py
├── alembic.ini
├── README.md
├── .gitignore
├── docs/
│   ├── curl_results.txt
│   ├── migration_results.txt
│   └── screenshots/
│       ├── mahasiswa_crud.png
│       ├── matakuliah_crud.png
│       └── migrasi_dan_seeding.png
└── pyramid_mahasiswa/
    ├── __init__.py
    ├── routes.py
    ├── alembic/
    │   ├── env.py
    │   ├── script.py.mako
    │   └── versions/
    │       ├── 20261112_create_mahasiswa_table.py
    │       └── 20261112_create_matakuliah_table.py
    ├── models/
    │   ├── __init__.py
    │   ├── meta.py
    │   ├── mahasiswa.py
    │   └── matakuliah.py
    ├── scripts/
    │   ├── __init__.py
    │   └── initialize_db.py
    └── views/
        ├── __init__.py
        ├── default.py
        ├── helpers.py
        ├── mahasiswa.py
        └── matakuliah.py
```

---

## Prasyarat

- Python 3.9 atau lebih baru
- PostgreSQL 13 atau lebih baru
- `pip` dan virtual environment
- cURL atau Postman untuk pengujian

Dependensi Python yang digunakan tercantum pada `setup.py`:

- Pyramid 2.x
- pyramid_tm
- SQLAlchemy 2.x
- Alembic
- zope.sqlalchemy
- pg8000 (driver PostgreSQL murni Python)
- waitress

---

## Instalasi

### 1. Masuk ke folder pertemuan

```bash
cd dinaolivia_124140213_pertemuan6
```

### 2. Buat dan aktifkan virtual environment

Windows (Command Prompt):

```bat
python -m venv venv
venv\Scripts\activate
```

Windows (PowerShell):

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

Linux/macOS:

```bash
python3 -m venv venv
source venv/bin/activate
```

### 3. Pasang dependensi

```bash
pip install --upgrade pip
pip install -e .
```

Perintah `pip install -e .` memasang paket `pyramid_mahasiswa` dalam mode
editable sehingga entry point `pserve` dapat menemukan aplikasi.

---

## Konfigurasi Database PostgreSQL

### 1. Buat database

Masuk ke PostgreSQL, lalu buat database baru:

```sql
CREATE DATABASE pyramid_mahasiswa;
```

Atau melalui terminal:

```bash
createdb -U postgres pyramid_mahasiswa
```

### 2. Sesuaikan URL database

URL database berada pada `development.ini` dan `production.ini`:

```ini
sqlalchemy.url = postgresql+pg8000://postgres:postgres@localhost:5432/pyramid_mahasiswa
```

Format umum:

```text
postgresql+pg8000://USER:PASSWORD@HOST:PORT/NAMA_DATABASE
```

Sesuaikan `USER`, `PASSWORD`, `HOST`, `PORT`, dan `NAMA_DATABASE` dengan
konfigurasi PostgreSQL masing-masing. Jika memakai driver `psycopg2`, pasang
`psycopg2-binary` dan ubah skema URL menjadi `postgresql+psycopg2://...`.

URL juga dapat ditimpa sementara melalui environment variable
`DATABASE_URL`, misalnya:

```bash
export DATABASE_URL="postgresql+pg8000://postgres:postgres@localhost:5432/pyramid_mahasiswa"
```

---

## Migrasi Database dengan Alembic

Jalankan dari root folder pertemuan (lokasi `alembic.ini`).

### 1. Terapkan seluruh migrasi

```bash
alembic upgrade head
```

Migrasi akan membuat tabel `mahasiswa` dan `matakuliah`.

### 2. Periksa revisi aktif

```bash
alembic current
```

Contoh output:

```text
20261112_matakuliah (head)
```

### 3. Melihat riwayat migrasi

```bash
alembic history --verbose
```

### 4. Membuat migrasi baru (opsional)

Jika model diubah, buat revisi baru dengan autogenerate:

```bash
alembic revision --autogenerate -m "create matakuliah table"
alembic upgrade head
```

### 5. Rollback (opsional)

```bash
alembic downgrade -1
```

Catatan: `alembic/env.py` membaca URL database dari `development.ini`. Untuk
menggunakan file INI lain, set environment variable `PYRAMID_INI`, misalnya
`PYRAMID_INI=production.ini`.

---

## Seeding Data Awal

Setelah migrasi berhasil, jalankan skrip inisialisasi:

```bash
python -m pyramid_mahasiswa.scripts.initialize_db development.ini
```

Output yang diharapkan:

```text
[OK]   3 data mahasiswa ditambahkan.
[OK]   3 data mata kuliah ditambahkan.
[OK]   Inisialisasi database selesai.
```

Skrip aman dijalankan berulang. Jika tabel sudah berisi data, skrip akan
menampilkan `[SKIP]` dan tidak menambahkan data ganda.

Data awal yang ditambahkan:

| Mahasiswa | NIM | Jurusan | Angkatan |
| --- | --- | --- | --- |
| Dina Olivia | 124140213 | Teknik Informatika | 2024 |
| Rina Kusuma | 124140001 | Teknik Informatika | 2024 |
| Fajar Nugroho | 124140002 | Sistem Informasi | 2023 |

| Kode MK | Nama Mata Kuliah | SKS | Semester |
| --- | --- | --- | --- |
| IF2110 | Pemrograman Web | 3 | 3 |
| IF3140 | Basis Data | 3 | 5 |
| IF2230 | Sistem Operasi | 4 | 4 |

---

## Menjalankan Server

Jalankan server pengembangan dengan `pserve`:

```bash
pserve development.ini --reload
```

Server berjalan pada:

```text
http://localhost:6543
```

Halaman root (`GET /`) menampilkan informasi aplikasi dan daftar endpoint.

Untuk mode produksi:

```bash
pserve production.ini
```

Hentikan server dengan `Ctrl+C`.

---

## Daftar Endpoint

### Mahasiswa

| Method | URL | Fungsi | Status sukses |
| --- | --- | --- | --- |
| GET | `/api/mahasiswa` | Menampilkan seluruh mahasiswa | 200 |
| GET | `/api/mahasiswa/{id}` | Menampilkan detail mahasiswa | 200 |
| POST | `/api/mahasiswa` | Menambahkan mahasiswa baru | 200 |
| PUT | `/api/mahasiswa/{id}` | Memperbarui data mahasiswa | 200 |
| DELETE | `/api/mahasiswa/{id}` | Menghapus data mahasiswa | 200 |

### Mata Kuliah

| Method | URL | Fungsi | Status sukses |
| --- | --- | --- | --- |
| GET | `/api/matakuliah` | Menampilkan seluruh mata kuliah | 200 |
| GET | `/api/matakuliah/{id}` | Menampilkan detail mata kuliah | 200 |
| POST | `/api/matakuliah` | Menambahkan mata kuliah baru | 200 |
| PUT | `/api/matakuliah/{id}` | Memperbarui data mata kuliah | 200 |
| DELETE | `/api/matakuliah/{id}` | Menghapus data mata kuliah | 200 |

Semua route didaftarkan pada `pyramid_mahasiswa/routes.py` dengan predikat
`request_method` yang sesuai.

---

## Contoh Pengujian cURL

Contoh di bawah menggunakan bash/Git Bash. Untuk PowerShell, gunakan
`curl.exe` dan sesuaikan quoting JSON (misalnya dengan `--data-binary @body.json`).

### 1. Menampilkan seluruh mahasiswa

```bash
curl -i http://localhost:6543/api/mahasiswa
```

### 2. Menampilkan detail mahasiswa

```bash
curl -i http://localhost:6543/api/mahasiswa/1
```

### 3. Menambahkan mahasiswa

```bash
curl -i -X POST http://localhost:6543/api/mahasiswa \
  -H "Content-Type: application/json" \
  -d '{"nama":"Sari Wulandari","nim":"124140099","jurusan":"Teknik Informatika","angkatan":2024}'
```

### 4. Memperbarui mahasiswa

```bash
curl -i -X PUT http://localhost:6543/api/mahasiswa/4 \
  -H "Content-Type: application/json" \
  -d '{"nama":"Sari Wulandari Putri","jurusan":"Sistem Informasi","angkatan":2023}'
```

### 5. Menghapus mahasiswa

```bash
curl -i -X DELETE http://localhost:6543/api/mahasiswa/4
```

### 6. Menampilkan seluruh mata kuliah

```bash
curl -i http://localhost:6543/api/matakuliah
```

### 7. Menampilkan detail mata kuliah

```bash
curl -i http://localhost:6543/api/matakuliah/1
```

### 8. Menambahkan mata kuliah

```bash
curl -i -X POST http://localhost:6543/api/matakuliah \
  -H "Content-Type: application/json" \
  -d '{"kode_mk":"IF4001","nama_mk":"Kecerdasan Buatan","sks":3,"semester":6}'
```

### 9. Memperbarui mata kuliah

```bash
curl -i -X PUT http://localhost:6543/api/matakuliah/4 \
  -H "Content-Type: application/json" \
  -d '{"nama_mk":"Kecerdasan Buatan Lanjut","sks":4,"semester":6}'
```

### 10. Menghapus mata kuliah

```bash
curl -i -X DELETE http://localhost:6543/api/matakuliah/4
```

### 11. Contoh validasi gagal

```bash
# Field wajib tidak lengkap -> 400
curl -i -X POST http://localhost:6543/api/matakuliah \
  -H "Content-Type: application/json" \
  -d '{"nama_mk":"Tanpa Kode","sks":3,"semester":6}'

# SKS negatif -> 400
curl -i -X POST http://localhost:6543/api/matakuliah \
  -H "Content-Type: application/json" \
  -d '{"kode_mk":"IF4002","nama_mk":"SKS Tidak Valid","sks":-2,"semester":6}'

# ID tidak ditemukan -> 404
curl -i http://localhost:6543/api/matakuliah/999
```

Seluruh output pengujian tersimpan pada `docs/curl_results.txt`.

---

## Status Code dan Format Response

| Status | Arti | Contoh kasus |
| --- | --- | --- |
| 200 | OK | GET, POST, PUT, atau DELETE berhasil |
| 400 | Bad Request | Field wajib hilang, tipe salah, nilai ≤ 0, duplikat |
| 404 | Not Found | ID tidak ditemukan atau route tidak cocok |

Contoh response sukses:

```json
{
  "status": "success",
  "total": 3,
  "data": [
    {
      "id": 1,
      "kode_mk": "IF2110",
      "nama_mk": "Pemrograman Web",
      "sks": 3,
      "semester": 3
    }
  ]
}
```

Contoh response error:

```json
{
  "status": "error",
  "message": "Field 'kode_mk' wajib diisi."
}
```

---

## Aturan Validasi

### Mahasiswa

- `nama`, `nim`, `jurusan`, dan `angkatan` wajib diisi.
- `nama`, `nim`, dan `jurusan` harus berupa teks tidak kosong.
- `angkatan` harus bilangan bulat positif.
- `nim` harus unik.

### Mata Kuliah

- `kode_mk`, `nama_mk`, `sks`, dan `semester` wajib diisi.
- `kode_mk` dan `nama_mk` harus berupa teks tidak kosong.
- `sks` dan `semester` harus bilangan bulat **lebih besar dari nol**.
- `kode_mk` harus unik.
- Nilai string numerik seperti `"3"` tetap diterima dan dikonversi menjadi
  integer.
- Nilai boolean, pecahan, nol, negatif, dan teks non-angka ditolak.

Pada operasi `PUT`, semua field yang dikirim akan divalidasi. Field yang tidak
dikirim tetap memakai nilai lama (partial update).

---

## Hasil Pengujian

Pengujian dilakukan menggunakan cURL terhadap server `pserve`.

| No | Skenario | Hasil yang Diharapkan | Hasil |
| --- | --- | --- | --- |
| 1 | GET `/api/mahasiswa` | 200, seluruh data tampil | Berhasil |
| 2 | GET `/api/mahasiswa/1` | 200, detail mahasiswa | Berhasil |
| 3 | GET `/api/mahasiswa/999` | 404, data tidak ditemukan | Berhasil |
| 4 | POST `/api/mahasiswa` valid | 200, data ditambahkan | Berhasil |
| 5 | POST `/api/mahasiswa` tanpa `nim` | 400, pesan validasi | Berhasil |
| 6 | PUT `/api/mahasiswa/4` | 200, data diperbarui | Berhasil |
| 7 | DELETE `/api/mahasiswa/4` | 200, data dihapus | Berhasil |
| 8 | DELETE `/api/mahasiswa/4` lagi | 404, data tidak ditemukan | Berhasil |
| 9 | GET `/api/matakuliah` | 200, seluruh data tampil | Berhasil |
| 10 | GET `/api/matakuliah/1` | 200, detail mata kuliah | Berhasil |
| 11 | GET `/api/matakuliah/999` | 404, data tidak ditemukan | Berhasil |
| 12 | POST `/api/matakuliah` valid | 200, data ditambahkan | Berhasil |
| 13 | POST tanpa `kode_mk` | 400, pesan validasi | Berhasil |
| 14 | POST `sks` negatif | 400, pesan validasi | Berhasil |
| 15 | POST `semester` nol | 400, pesan validasi | Berhasil |
| 16 | POST `kode_mk` duplikat | 400, pesan validasi | Berhasil |
| 17 | PUT `/api/matakuliah/4` | 200, data diperbarui | Berhasil |
| 18 | DELETE `/api/matakuliah/4` | 200, data dihapus | Berhasil |
| 19 | DELETE `/api/matakuliah/4` lagi | 404, data tidak ditemukan | Berhasil |
| 20 | Predikat `request_method` | Method tidak sesuai tidak masuk ke view | Berhasil |

---

## Screenshot Bukti Pengujian

### 1. CRUD Mahasiswa

Screenshot ini menampilkan pengujian GET list, GET detail, POST, PUT, DELETE,
serta response 404 untuk data yang tidak ditemukan.

![Bukti pengujian CRUD mahasiswa](docs/screenshots/mahasiswa_crud.png)

### 2. CRUD Mata Kuliah

Screenshot ini menampilkan pengujian seluruh endpoint mata kuliah, termasuk
validasi field wajib, SKS/semester tidak valid, dan kode mata kuliah duplikat.

![Bukti pengujian CRUD mata kuliah](docs/screenshots/matakuliah_crud.png)

### 3. Migrasi Alembic dan Seeding

Screenshot ini menampilkan proses `alembic upgrade head`, pengecekan revisi,
dan eksekusi skrip seeding data awal.

![Bukti migrasi dan seeding](docs/screenshots/migrasi_dan_seeding.png)

---

## Catatan Implementasi

- Model `Matakuliah` berada di `pyramid_mahasiswa/models/matakuliah.py` dan
  didaftarkan pada `pyramid_mahasiswa/models/__init__.py`.
- Method `to_dict()` digunakan untuk serialisasi objek ORM menjadi JSON.
- Session database dikelola oleh `pyramid_tm` dan `zope.sqlalchemy` sehingga
  commit/rollback mengikuti siklus request.
- Setiap route CRUD menggunakan predikat `request_method` yang eksplisit.
- Validasi dipisahkan pada `views/helpers.py` agar kode view lebih ringkas dan
  konsisten.
- Kode mengikuti PEP 8: indentasi 4 spasi, nama variabel `snake_case`, nama
  class `PascalCase`, baris maksimal 79 karakter, dan docstring pada fungsi
  penting.
- File `venv/`, database SQLite lokal, `__pycache__/`, dan `*.pyc` sudah
  tercantum pada `.gitignore`.
- Folder `alembic/versions/` berisi dua revisi: pembuatan tabel mahasiswa dan
  pembuatan tabel matakuliah.
