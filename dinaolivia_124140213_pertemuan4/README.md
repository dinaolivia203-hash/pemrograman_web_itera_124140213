# Tugas Pertemuan 4 - Dasar Pemrograman Python

**Nama:** Dina Olivia  
**NIM:** 124140213  
**Tugas:** Praktikum Dasar Pemrograman Python  
**Nama folder:** `dinaolivia_124140213_pertemuan4`

Repositori ini berisi tiga tugas Python, yaitu program penghitung BMI,
pengelolaan data nilai mahasiswa, serta pembuatan dan penggunaan modul
matematika kustom. Seluruh program menggunakan Python murni tanpa
dependensi eksternal.

---

## Daftar Isi

- [Struktur Folder](#struktur-folder)
- [Persiapan dan Cara Menjalankan](#persiapan-dan-cara-menjalankan)
- [Soal 1 - Program Penghitung BMI](#soal-1---program-penghitung-bmi)
- [Soal 2 - Pengelolaan Data Nilai Mahasiswa](#soal-2---pengelolaan-data-nilai-mahasiswa)
- [Soal 3 - Modul Matematika dan Program Utama](#soal-3---modul-matematika-dan-program-utama)
- [Catatan Implementasi](#catatan-implementasi)

---

## Struktur Folder

```text
dinaolivia_124140213_pertemuan4/
├── .gitignore
├── README.md
├── tugas1_bmi.py
├── tugas2_nilai_mahasiswa.py
├── math_operations.py
├── main.py
└── docs/
    └── screenshots/
        ├── tugas1_bmi.png
        ├── tugas2_nilai_mahasiswa.png
        └── tugas3_main.png
```

---

## Persiapan dan Cara Menjalankan

Prasyarat: **Python 3.9 atau versi yang lebih baru**. Tidak ada paket
tambahan yang perlu dipasang.

Buka terminal, lalu masuk ke folder tugas:

```bash
cd dinaolivia_124140213_pertemuan4
```

Jalankan setiap program dengan perintah berikut.

**Soal 1 - BMI**

```bash
python tugas1_bmi.py
```

Saat diminta, masukkan berat badan dalam kg dan tinggi badan dalam meter.
Contoh: `65` dan `1.70`.

**Soal 2 - Nilai mahasiswa**

```bash
python tugas2_nilai_mahasiswa.py
```

**Soal 3 - Modul matematika**

```bash
python main.py
```

Jika perintah `python` tidak tersedia di Windows, gunakan `py`:

```bash
py tugas1_bmi.py
py tugas2_nilai_mahasiswa.py
py main.py
```

Pada Linux/macOS, perintah `python3` juga dapat digunakan.

---

## Soal 1 - Program Penghitung BMI

Berkas: `tugas1_bmi.py`

Program meminta berat badan dan tinggi badan, menghitung BMI dengan rumus:

```text
BMI = berat / (tinggi * tinggi)
```

Setelah itu, program menentukan kategori menggunakan percabangan
`if-elif-else`:

| Rentang BMI | Kategori |
| --- | --- |
| BMI < 18.5 | Berat badan kurang |
| 18.5 <= BMI < 25 | Berat badan normal |
| 25 <= BMI < 30 | Berat badan berlebih |
| BMI >= 30 | Obesitas |

Alur kerja dan fungsi utama:

1. `baca_angka_positif()` membaca input serta menolak input kosong, bukan
   angka, atau nilai yang tidak lebih dari nol.
2. `hitung_bmi()` menghitung nilai BMI dari berat dan tinggi.
3. `tentukan_kategori_bmi()` menentukan kategori dengan `if-elif-else`.
4. `tampilkan_hasil_bmi()` mencetak hasil dengan format dua angka desimal
   menggunakan f-string.

Contoh hasil untuk berat `65` kg dan tinggi `1.70` m adalah
**BMI 22.49** dengan kategori **Berat badan normal**.

![Screenshot hasil eksekusi tugas 1](docs/screenshots/tugas1_bmi.png)

---

## Soal 2 - Pengelolaan Data Nilai Mahasiswa

Berkas: `tugas2_nilai_mahasiswa.py`

Program menyimpan **6 data mahasiswa** dalam list. Setiap data merupakan
dictionary dengan kunci `nama`, `nim`, `nilai_uts`, `nilai_uas`, dan
`nilai_tugas`.

Nilai akhir dihitung dengan bobot berikut:

```text
Nilai Akhir = (30% * UTS) + (40% * UAS) + (30% * Tugas)
```

Grade ditentukan dari nilai akhir:

| Rentang nilai akhir | Grade |
| --- | --- |
| Nilai >= 80 | A |
| 70 <= nilai < 80 | B |
| 60 <= nilai < 70 | C |
| 50 <= nilai < 60 | D |
| Nilai < 50 | E |

Alur kerja dan fungsi utama:

1. `DATA_MAHASISWA` menyimpan seluruh data mahasiswa.
2. `hitung_nilai_akhir()` menghitung nilai akhir berdasarkan bobot.
3. `tentukan_grade()` mengubah nilai akhir menjadi grade A-E.
4. `tampilkan_tabel_nilai()` mencetak tabel dengan perataan f-string tanpa
   library tambahan.
5. `cari_nilai_tertinggi()` dan `cari_nilai_terendah()` mencari nilai
   ekstrem dari seluruh data.
6. `tampilkan_nilai_ekstrem()` menampilkan mahasiswa dengan nilai akhir
   tertinggi dan terendah, termasuk jika terdapat nilai yang sama.

Pada data contoh, nilai tertinggi adalah **90.20** atas nama Citra Lestari
dan nilai terendah adalah **42.50** atas nama Fajar Nugroho.

![Screenshot hasil eksekusi tugas 2](docs/screenshots/tugas2_nilai_mahasiswa.png)

---

## Soal 3 - Modul Matematika dan Program Utama

Berkas modul: `math_operations.py`  
Berkas program utama: `main.py`

Modul `math_operations.py` menyediakan:

- Konstanta `PI = 3.14159` dan `KELVIN_OFFSET = 273.15`.
- `luas_persegi()` dan `keliling_persegi()`.
- `luas_persegi_panjang()` dan `keliling_persegi_panjang()`.
- `luas_lingkaran()` dan `keliling_lingkaran()`.
- `celsius_ke_fahrenheit()` dan `celsius_ke_kelvin()`.

Program `main.py` menggunakan **dua cara import**:

```python
# Cara 1: mengimpor modul secara utuh.
import math_operations

# Cara 2: mengimpor fungsi dan konstanta secara langsung.
from math_operations import PI, celsius_ke_fahrenheit, celsius_ke_kelvin
```

Seluruh fungsi modul dipanggil dengan nilai pengujian, lalu hasil luas,
keliling, dan konversi suhu ditampilkan dalam format yang terstruktur.
Nilai pengujian yang digunakan adalah persegi dengan sisi 5, persegi
panjang berukuran 8 x 4, lingkaran berjari-jari 7, serta suhu 0, 25, dan
100 derajat Celsius.

![Screenshot hasil eksekusi tugas 3](docs/screenshots/tugas3_main.png)

---

## Catatan Implementasi

- Setiap fungsi memiliki docstring yang menjelaskan parameter, nilai
  kembalian, dan kemungkinan error.
- Penamaan variabel dan fungsi menggunakan `snake_case`.
- Indentasi menggunakan 4 spasi secara konsisten.
- Program menggunakan f-string untuk format keluaran dan tidak memerlukan
  library eksternal.
- Validasi input diterapkan pada program BMI dan modul matematika agar
  perhitungan tidak menggunakan nilai yang tidak valid.
- Screenshot disimpan di folder `docs/screenshots/` dan ditampilkan pada
  bagian masing-masing soal di atas.
