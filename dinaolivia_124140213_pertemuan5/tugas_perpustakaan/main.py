"""Program utama Sistem Manajemen Perpustakaan Sederhana.

Program ini mendemonstrasikan seluruh konsep OOP yang diterapkan:
1. Membuat objek dari abstract class melalui subclass Book dan Magazine.
2. Menambahkan item dan anggota ke dalam class Library.
3. Menampilkan katalog, mencari item berdasarkan judul/ID, serta melihat
   status ketersediaan.
4. Meminjam dan mengembalikan item beserta perhitungan denda.
5. Menunjukkan polymorphism melalui pemanggilan get_detail() dan
   hitung_denda() pada objek-objek yang berbeda tipe.
"""

from library import Library
from library_item import Book, LibraryItem, Magazine
from member import Member

LEBAR = 108


def format_rupiah(nilai: int) -> str:
    """Mengubah bilangan bulat menjadi format rupiah dengan pemisah titik.

    Args:
        nilai: Nominal uang dalam rupiah.

    Returns:
        Teks nominal, misalnya ``3.000``.
    """
    return f"{nilai:,}".replace(",", ".")


def cetak_judul(judul: str) -> None:
    """Mencetak judul utama dengan garis pembatas."""
    print("=" * LEBAR)
    print(judul.center(LEBAR))
    print("=" * LEBAR)


def cetak_subjudul(judul: str) -> None:
    """Mencetak subjudul bagian program."""
    print("\n" + "-" * LEBAR)
    print(judul)
    print("-" * LEBAR)


def tampilkan_hasil_pencarian(kata_kunci: str, hasil: list) -> None:
    """Menampilkan hasil pencarian item.

    Args:
        kata_kunci: Kata kunci yang digunakan.
        hasil: List item hasil pencarian.
    """
    print(f"\n  Pencarian dengan kata kunci '{kata_kunci}': {len(hasil)} hasil")
    if not hasil:
        print("    (Item tidak ditemukan.)")
        return

    for item in hasil:
        print(f"    -> {item.get_detail()}")


def buat_data_contoh() -> list:
    """Membuat daftar item contoh untuk pengujian program.

    Returns:
        List berisi objek Book dan Magazine.
    """
    return [
        Book("B001", "Python untuk Pemula", 2023, "Andi Wijaya", 320),
        Book("B002", "Algoritma dan Struktur Data", 2022, "Rina Kusuma", 450),
        Book("B003", "Basis Data Modern", 2024, "Dewi Lestari", 380),
        Magazine("M001", "Majalah Teknologi Nusantara", 2024, 12, "Media Nusa"),
        Magazine("M002", "Majalah Sains Populer", 2023, 8, "Sains Ceria"),
    ]


def main() -> None:
    """Menjalankan seluruh skenario pengujian sistem perpustakaan."""
    cetak_judul("SISTEM MANAJEMEN PERPUSTAKAAN SEDERHANA")
    print("  Nama : Dina Olivia")
    print("  NIM  : 124140213")

    perpustakaan = Library("Perpustakaan Mini Dina")

    # ------------------------------------------------------------------
    # 1. Menambahkan item ke perpustakaan
    # ------------------------------------------------------------------
    cetak_subjudul("1. MENAMBAHKAN ITEM KE PERPUSTAKAAN")
    for item in buat_data_contoh():
        perpustakaan.tambah_item(item)
        print(f"  + {item.id_item} | {item.judul} ({type(item).__name__})")

    print(f"\n  Berhasil menambahkan {perpustakaan.jumlah_item} item.")

    # ------------------------------------------------------------------
    # 2. Menampilkan seluruh katalog
    # ------------------------------------------------------------------
    cetak_subjudul("2. MENAMPILKAN KATALOG ITEM")
    perpustakaan.tampilkan_katalog(hanya_tersedia=False)

    # ------------------------------------------------------------------
    # 3. Mencari item berdasarkan judul dan ID
    # ------------------------------------------------------------------
    cetak_subjudul("3. MENCARI ITEM BERDASARKAN JUDUL ATAU ID")
    for kata_kunci in ("python", "B003", "majalah", "fisika kuantum"):
        hasil = perpustakaan.cari_item(kata_kunci)
        tampilkan_hasil_pencarian(kata_kunci, hasil)

    # ------------------------------------------------------------------
    # 4. Menambahkan anggota dan meminjam item
    # ------------------------------------------------------------------
    cetak_subjudul("4. STATUS KETERSEDIAAN DAN PEMINJAMAN")
    anggota = Member("M001", "Rina Kusuma", "IF-2A")
    anggota_lain = Member("M002", "Fajar Nugroho", "IF-2B")
    perpustakaan.tambah_anggota(anggota)
    perpustakaan.tambah_anggota(anggota_lain)
    perpustakaan.tampilkan_anggota()

    buku = perpustakaan.get_item("B002")
    status_awal = "Dipinjam" if buku.is_dipinjam else "Tersedia"
    print(f"\n  Status awal {buku.id_item}: {status_awal}")

    perpustakaan.pinjam_item("B002", anggota)
    print(f"  {anggota.nama} meminjam '{buku.judul}'.")
    print(
        f"  Status {buku.id_item} sekarang: "
        f"{'Dipinjam' if buku.is_dipinjam else 'Tersedia'} "
        f"| Peminjam: {buku.peminjam}"
    )

    # Katalog hanya menampilkan item yang masih tersedia.
    perpustakaan.tampilkan_katalog(hanya_tersedia=True)

    # ------------------------------------------------------------------
    # 5. Mengembalikan item dan menghitung denda
    # ------------------------------------------------------------------
    cetak_subjudul("5. PENGEMBALIAN ITEM DAN PERHITUNGAN DENDA")
    denda = perpustakaan.kembalikan_item("B002", hari_terlambat=3)
    print("  B002 dikembalikan dengan keterlambatan 3 hari.")
    print(f"  Denda buku (Rp1.000/hari) : Rp{format_rupiah(denda)}")
    print(
        f"  Status {buku.id_item} setelah dikembalikan: "
        f"{'Dipinjam' if buku.is_dipinjam else 'Tersedia'}"
    )
    print(f"  Pinjaman aktif {anggota.nama}: {anggota.jumlah_pinjaman} item")

    # ------------------------------------------------------------------
    # 6. Demonstrasi polymorphism
    # ------------------------------------------------------------------
    cetak_subjudul("6. DEMONSTRASI POLYMORPHISM")
    print("  Method get_detail() dan hitung_denda() dipanggil pada objek")
    print("  Book dan Magazine melalui tipe LibraryItem yang sama.\n")

    for item in perpustakaan.semua_item:
        print(f"  {item.get_detail()}")
        denda_dua_hari = item.hitung_denda(2)
        print(f"      -> Denda 2 hari: Rp{format_rupiah(denda_dua_hari)}")

    # ------------------------------------------------------------------
    # 7. Demonstrasi encapsulation dan validasi
    # ------------------------------------------------------------------
    cetak_subjudul("7. DEMONSTRASI ENCAPSULATION")
    print(f"  ID item diakses lewat property      : {buku.id_item}")
    print(f"  Status dipinjam lewat property      : {buku.is_dipinjam}")
    print(f"  Jumlah item lewat property          : {perpustakaan.jumlah_item}")

    try:
        # Baris ini sengaja mencoba mengakses atribut private dari luar class.
        _ = perpustakaan.__koleksi
    except AttributeError:
        print("  Akses langsung __koleksi ditolak -> data terlindungi.")

    cetak_subjudul("8. VALIDASI DATA")
    try:
        perpustakaan.tambah_item(
            Book("B001", "Buku Duplikat", 2024, "Penulis Lain", 100)
        )
    except ValueError as error:
        print(f"  [VALID] {error}")

    perpustakaan.pinjam_item("B002", anggota)
    print(f"  [INFO]  B002 dipinjam kembali oleh {anggota.nama} untuk uji validasi.")

    try:
        perpustakaan.pinjam_item("B002", anggota_lain)
    except ValueError as error:
        print(f"  [VALID] {error}")

    # Kembalikan item agar seluruh pinjaman bersih pada akhir program.
    perpustakaan.kembalikan_item("B002")

    cetak_subjudul("9. DEMONSTRASI ABSTRACT CLASS")
    try:
        # LibraryItem adalah abstract class, sehingga tidak dapat dibuat
        # objeknya secara langsung.
        LibraryItem("X001", "Item Abstrak", 2024)
    except TypeError:
        print("  LibraryItem tidak dapat dibuat langsung karena abstract class.")
    print("  Objek harus dibuat dari subclass konkret: Book atau Magazine.")

    print("\n" + "=" * LEBAR)
    print("SELURUH FITUR BERHASIL DIJALANKAN".center(LEBAR))
    print("=" * LEBAR)


if __name__ == "__main__":
    main()
