"""Modul pengelola koleksi perpustakaan.

Class ``Library`` menyimpan seluruh item di dalam atribut private
``__koleksi`` dan data anggota di ``__anggota``. Akses terhadap data tersebut
hanya dilakukan melalui method publik seperti ``tambah_item()``,
``cari_item()``, ``pinjam_item()``, dan ``tampilkan_katalog()``.
"""

from typing import Dict, Iterator, List, Optional, Tuple

from library_item import LibraryItem
from member import Member


class Library:
    """Mengelola koleksi item dan anggota perpustakaan.

    Attributes:
        __nama: Nama perpustakaan (private).
        __koleksi: List item perpustakaan (private).
        __anggota: List anggota perpustakaan (private).
        __pinjaman_aktif: Pemetaan ID item ke anggota yang meminjam (private).
    """

    def __init__(self, nama: str = "Perpustakaan Kampus") -> None:
        """Membuat objek perpustakaan kosong.

        Args:
            nama: Nama perpustakaan yang akan ditampilkan.

        Raises:
            ValueError: Jika nama kosong.
        """
        if not isinstance(nama, str) or not nama.strip():
            raise ValueError("Nama perpustakaan tidak boleh kosong.")

        self.__nama = nama.strip()

        # Data private: hanya bisa diakses dari dalam class Library.
        self.__koleksi: List[LibraryItem] = []
        self.__anggota: List[Member] = []
        self.__pinjaman_aktif: Dict[str, Member] = {}

    # ------------------------------------------------------------------
    # Property untuk membaca data tanpa membuka akses modifikasi
    # ------------------------------------------------------------------
    @property
    def nama(self) -> str:
        """Mengembalikan nama perpustakaan (read-only)."""
        return self.__nama

    @property
    def jumlah_item(self) -> int:
        """Mengembalikan jumlah seluruh item di perpustakaan."""
        return len(self.__koleksi)

    @property
    def jumlah_tersedia(self) -> int:
        """Mengembalikan jumlah item yang belum dipinjam."""
        return sum(1 for item in self.__koleksi if not item.is_dipinjam)

    @property
    def jumlah_anggota(self) -> int:
        """Mengembalikan jumlah anggota yang terdaftar."""
        return len(self.__anggota)

    @property
    def semua_item(self) -> Tuple[LibraryItem, ...]:
        """Mengembalikan salinan koleksi item sebagai tuple (read-only)."""
        return tuple(self.__koleksi)

    @property
    def semua_anggota(self) -> Tuple[Member, ...]:
        """Mengembalikan salinan daftar anggota sebagai tuple (read-only)."""
        return tuple(self.__anggota)

    # ------------------------------------------------------------------
    # Pengelolaan item
    # ------------------------------------------------------------------
    def tambah_item(self, item: LibraryItem) -> None:
        """Menambahkan satu item ke koleksi perpustakaan.

        Args:
            item: Objek turunan ``LibraryItem`` (Book/Magazine).

        Raises:
            TypeError: Jika objek bukan turunan ``LibraryItem``.
            ValueError: Jika ID item sudah digunakan.
        """
        if not isinstance(item, LibraryItem):
            raise TypeError("Item harus berupa objek turunan LibraryItem.")

        if self.__cari_berdasarkan_id(item.id_item) is not None:
            raise ValueError(f"Item dengan ID '{item.id_item}' sudah ada.")

        self.__koleksi.append(item)

    def cari_item(self, kata_kunci: str) -> List[LibraryItem]:
        """Mencari item berdasarkan ID atau potongan judul.

        Pencarian tidak membedakan huruf besar/kecil. Contoh:
        ``cari_item("B001")`` mencari berdasarkan ID, sedangkan
        ``cari_item("python")`` mencari berdasarkan judul.

        Args:
            kata_kunci: ID atau potongan judul yang dicari.

        Returns:
            List item yang cocok. List kosong jika tidak ada hasil.

        Raises:
            ValueError: Jika kata kunci kosong atau bukan teks.
        """
        if not isinstance(kata_kunci, str) or not kata_kunci.strip():
            raise ValueError("Kata kunci pencarian tidak boleh kosong.")

        kunci = kata_kunci.strip().lower()
        hasil: List[LibraryItem] = []

        for item in self.__koleksi:
            cocok_id = item.id_item.lower() == kunci
            cocok_judul = kunci in item.judul.lower()
            if cocok_id or cocok_judul:
                hasil.append(item)

        return hasil

    def get_item(self, id_item: str) -> LibraryItem:
        """Mengambil satu item berdasarkan ID secara persis.

        Args:
            id_item: ID item yang dicari.

        Returns:
            Objek item yang sesuai.

        Raises:
            LookupError: Jika ID tidak ditemukan.
        """
        item = self.__cari_berdasarkan_id(id_item)
        if item is None:
            raise LookupError(f"Item dengan ID '{id_item}' tidak ditemukan.")
        return item

    # ------------------------------------------------------------------
    # Pengelolaan anggota
    # ------------------------------------------------------------------
    def tambah_anggota(self, anggota: Member) -> None:
        """Mendaftarkan anggota baru ke perpustakaan.

        Args:
            anggota: Objek ``Member`` yang akan didaftarkan.

        Raises:
            TypeError: Jika objek bukan ``Member``.
            ValueError: Jika ID anggota sudah terdaftar.
        """
        if not isinstance(anggota, Member):
            raise TypeError("Anggota harus berupa objek Member.")

        if self.__cari_anggota_by_id(anggota.id_anggota) is not None:
            raise ValueError(
                f"Anggota dengan ID '{anggota.id_anggota}' sudah terdaftar."
            )

        self.__anggota.append(anggota)

    def cari_anggota(self, id_anggota: str) -> Member:
        """Mencari anggota berdasarkan ID.

        Args:
            id_anggota: ID anggota yang dicari.

        Returns:
            Objek anggota yang sesuai.

        Raises:
            LookupError: Jika ID anggota tidak ditemukan.
        """
        anggota = self.__cari_anggota_by_id(id_anggota)
        if anggota is None:
            raise LookupError(f"Anggota dengan ID '{id_anggota}' tidak ditemukan.")
        return anggota

    # ------------------------------------------------------------------
    # Operasi peminjaman dan pengembalian
    # ------------------------------------------------------------------
    def pinjam_item(self, id_item: str, anggota: Member) -> LibraryItem:
        """Meminjamkan item kepada seorang anggota.

        Args:
            id_item: ID item yang akan dipinjam.
            anggota: Objek anggota yang meminjam.

        Returns:
            Objek item yang berhasil dipinjam.

        Raises:
            TypeError: Jika ``anggota`` bukan objek ``Member``.
            LookupError: Jika ID item tidak ditemukan.
            ValueError: Jika item sudah dipinjam atau anggota tidak memenuhi
                syarat peminjaman.
        """
        if not isinstance(anggota, Member):
            raise TypeError("Peminjam harus berupa objek Member.")
        if not anggota.is_aktif:
            raise ValueError(f"Anggota {anggota.nama} sudah tidak aktif.")
        if not anggota.bisa_meminjam:
            raise ValueError(
                f"Anggota {anggota.nama} telah mencapai batas peminjaman."
            )

        item = self.get_item(id_item)

        # Method pinjam() melakukan validasi status item.
        item.pinjam(anggota.nama)

        try:
            anggota.tambah_pinjaman(item)
        except ValueError:
            # Batalkan status pinjam jika pencatatan pada anggota gagal.
            item.kembalikan(0)
            raise

        self.__pinjaman_aktif[item.id_item] = anggota
        return item

    def kembalikan_item(self, id_item: str, hari_terlambat: int = 0) -> int:
        """Menerima pengembalian item dan menghitung denda.

        Args:
            id_item: ID item yang dikembalikan.
            hari_terlambat: Jumlah hari keterlambatan (default 0).

        Returns:
            Besar denda dalam rupiah.

        Raises:
            LookupError: Jika ID tidak ditemukan.
            ValueError: Jika item tidak sedang dipinjam.
        """
        item = self.get_item(id_item)
        denda = item.kembalikan(hari_terlambat)

        anggota = self.__pinjaman_aktif.pop(item.id_item, None)
        if anggota is not None:
            anggota.hapus_pinjaman(item)

        return denda

    # ------------------------------------------------------------------
    # Tampilan katalog
    # ------------------------------------------------------------------
    def tampilkan_katalog(self, hanya_tersedia: bool = True) -> None:
        """Menampilkan katalog item ke terminal.

        Method ini memanggil ``get_detail()`` milik setiap objek. Karena
        objeknya bisa ``Book`` atau ``Magazine``, method yang dieksekusi
        menyesuaikan tipe objek (polymorphism).

        Args:
            hanya_tersedia: Jika ``True``, tampilkan item yang belum dipinjam
                saja. Jika ``False``, tampilkan seluruh koleksi.
        """
        if hanya_tersedia:
            daftar = [item for item in self.__koleksi if not item.is_dipinjam]
            judul_katalog = "ITEM YANG TERSEDIA"
        else:
            daftar = list(self.__koleksi)
            judul_katalog = "SELURUH KOLEKSI"

        print(f"\n  {judul_katalog} - {self.__nama}")
        print("  " + "-" * 100)

        if not daftar:
            print("  (Tidak ada item yang dapat ditampilkan.)")
        else:
            for nomor, item in enumerate(daftar, start=1):
                print(f"  {nomor}. {item.get_detail()}")

        print("  " + "-" * 100)
        print(
            f"  Total: {len(daftar)} item ditampilkan | "
            f"{self.jumlah_tersedia} tersedia dari {self.jumlah_item} item."
        )

    def tampilkan_anggota(self) -> None:
        """Menampilkan seluruh anggota perpustakaan."""
        print(f"\n  DAFTAR ANGGOTA - {self.__nama}")
        print("  " + "-" * 100)

        if not self.__anggota:
            print("  (Belum ada anggota terdaftar.)")
        else:
            for nomor, anggota in enumerate(self.__anggota, start=1):
                print(f"  {nomor}. {anggota.get_detail()}")

        print("  " + "-" * 100)

    # ------------------------------------------------------------------
    # Helper private
    # ------------------------------------------------------------------
    def __cari_berdasarkan_id(self, id_item: str) -> Optional[LibraryItem]:
        """Mencari item berdasarkan ID (private, name-mangled)."""
        if not isinstance(id_item, str):
            return None

        kunci = id_item.strip().upper()
        for item in self.__koleksi:
            if item.id_item == kunci:
                return item
        return None

    def __cari_anggota_by_id(self, id_anggota: str) -> Optional[Member]:
        """Mencari anggota berdasarkan ID (private, name-mangled)."""
        if not isinstance(id_anggota, str):
            return None

        kunci = id_anggota.strip().upper()
        for anggota in self.__anggota:
            if anggota.id_anggota == kunci:
                return anggota
        return None

    # ------------------------------------------------------------------
    # Dunder method agar objek Library ramah digunakan
    # ------------------------------------------------------------------
    def __len__(self) -> int:
        """Mengembalikan jumlah item, sehingga ``len(library)`` valid."""
        return len(self.__koleksi)

    def __iter__(self) -> Iterator[LibraryItem]:
        """Memungkinkan iterasi ``for item in library``."""
        return iter(self.__koleksi)
