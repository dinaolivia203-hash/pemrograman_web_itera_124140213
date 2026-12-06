"""Modul item perpustakaan.

Modul ini berisi abstract class ``LibraryItem`` sebagai fondasi seluruh item
perpustakaan, serta dua subclass konkret, yaitu ``Book`` dan ``Magazine``.

Konsep OOP yang diterapkan:
- Abstract class : ``LibraryItem`` mewarisi ``ABC`` dan memiliki abstract
  method ``get_detail()`` serta ``hitung_denda()``.
- Inheritance    : ``Book`` dan ``Magazine`` mewarisi ``LibraryItem``.
- Encapsulation  : atribut penting disimpan sebagai protected (``_``) atau
  private (``__``) dan diakses melalui property/method.
- Polymorphism   : setiap subclass mengimplementasikan ``get_detail()`` dan
  ``hitung_denda()`` dengan perilaku yang berbeda.
"""

from abc import ABC, abstractmethod
from datetime import date
from typing import Optional


class LibraryItem(ABC):
    """Kelas abstrak yang merepresentasikan satu item di perpustakaan.

    Kelas ini tidak dapat dibuat objeknya secara langsung. Subclass wajib
    mengimplementasikan ``get_detail()`` dan ``hitung_denda()``.

    Attributes:
        _id_item: ID unik item (protected).
        _judul: Judul item (protected).
        _tahun_terbit: Tahun terbit item (protected).
        _dipinjam: Status peminjaman (protected).
        _peminjam: Nama peminjam aktif (protected).
        _tanggal_pinjam: Tanggal item dipinjam (protected).
    """

    def __init__(self, id_item: str, judul: str, tahun_terbit: int) -> None:
        """Menginisialisasi data dasar yang dimiliki semua item.

        Args:
            id_item: ID unik item, misalnya ``"B001"``.
            judul: Judul buku atau majalah.
            tahun_terbit: Tahun terbit dalam rentang 1900 sampai tahun ini.

        Raises:
            ValueError: Jika ID/judul kosong atau tahun terbit tidak valid.
        """
        self._id_item = self._validasi_teks(id_item, "ID item").upper()
        self._judul = self._validasi_teks(judul, "Judul")
        self._tahun_terbit = self._validasi_tahun(tahun_terbit)

        # Status peminjaman hanya boleh diubah lewat method pinjam/kembalikan.
        self._dipinjam: bool = False
        self._peminjam: Optional[str] = None
        self._tanggal_pinjam: Optional[date] = None

    # ------------------------------------------------------------------
    # Property: akses terkontrol ke atribut protected/private
    # ------------------------------------------------------------------
    @property
    def id_item(self) -> str:
        """Mengembalikan ID item (read-only)."""
        return self._id_item

    @property
    def judul(self) -> str:
        """Mengembalikan judul item."""
        return self._judul

    @judul.setter
    def judul(self, judul_baru: str) -> None:
        """Mengubah judul melalui property dengan validasi."""
        self._judul = self._validasi_teks(judul_baru, "Judul")

    @property
    def tahun_terbit(self) -> int:
        """Mengembalikan tahun terbit item (read-only)."""
        return self._tahun_terbit

    @property
    def is_dipinjam(self) -> bool:
        """Mengembalikan ``True`` jika item sedang dipinjam.

        Property ini bersifat read-only. Perubahan status hanya dapat
        dilakukan melalui method ``pinjam()`` dan ``kembalikan()`` agar
        data tetap konsisten.
        """
        return self._dipinjam

    @property
    def peminjam(self) -> Optional[str]:
        """Mengembalikan nama peminjam, atau ``None`` jika tersedia."""
        return self._peminjam

    @property
    def tanggal_pinjam(self) -> Optional[date]:
        """Mengembalikan tanggal pinjam, atau ``None`` jika tersedia."""
        return self._tanggal_pinjam

    # ------------------------------------------------------------------
    # Method konkret yang diwariskan ke semua subclass
    # ------------------------------------------------------------------
    def pinjam(self, nama_peminjam: str) -> None:
        """Meminjam item kepada seorang peminjam.

        Args:
            nama_peminjam: Nama orang yang meminjam item.

        Raises:
            ValueError: Jika item sudah dipinjam atau nama peminjam kosong.
        """
        if self._dipinjam:
            raise ValueError(
                f"Item '{self._judul}' sedang dipinjam oleh {self._peminjam}."
            )

        self._peminjam = self._validasi_teks(nama_peminjam, "Nama peminjam")
        self._dipinjam = True
        self._tanggal_pinjam = date.today()

    def kembalikan(self, hari_terlambat: int = 0) -> int:
        """Mengembalikan item dan menghitung dendanya.

        Args:
            hari_terlambat: Jumlah hari keterlambatan (default 0).

        Returns:
            Besar denda dalam rupiah sesuai aturan subclass.

        Raises:
            ValueError: Jika item tidak sedang dipinjam atau jumlah hari
                keterlambatan negatif.
        """
        if not self._dipinjam:
            raise ValueError(f"Item '{self._judul}' tidak sedang dipinjam.")

        # Memanggil method abstract yang diimplementasikan subclass
        # (polymorphism): denda buku dan majalah bisa berbeda.
        denda = self.hitung_denda(hari_terlambat)

        self._dipinjam = False
        self._peminjam = None
        self._tanggal_pinjam = None
        return denda

    # ------------------------------------------------------------------
    # Abstract method: wajib diimplementasikan oleh setiap subclass
    # ------------------------------------------------------------------
    @abstractmethod
    def get_detail(self) -> str:
        """Mengembalikan deskripsi lengkap item dalam bentuk teks."""
        raise NotImplementedError

    @abstractmethod
    def hitung_denda(self, hari_terlambat: int) -> int:
        """Menghitung denda berdasarkan jumlah hari keterlambatan.

        Args:
            hari_terlambat: Jumlah hari keterlambatan.

        Returns:
            Besar denda dalam rupiah.
        """
        raise NotImplementedError

    # ------------------------------------------------------------------
    # Helper protected: hanya dipakai class ini dan subclass
    # ------------------------------------------------------------------
    @staticmethod
    def _validasi_teks(nilai: str, nama_field: str) -> str:
        """Memastikan nilai berupa teks yang tidak kosong."""
        if not isinstance(nilai, str) or not nilai.strip():
            raise ValueError(f"{nama_field} harus berupa teks dan tidak boleh kosong.")
        return nilai.strip()

    @staticmethod
    def _validasi_tahun(tahun: int) -> int:
        """Memastikan tahun terbit berupa bilangan bulat yang masuk akal."""
        tahun_sekarang = date.today().year
        if (
            not isinstance(tahun, int)
            or isinstance(tahun, bool)
            or not 1900 <= tahun <= tahun_sekarang
        ):
            raise ValueError(
                f"Tahun terbit harus bilangan bulat antara 1900 dan {tahun_sekarang}."
            )
        return tahun

    @staticmethod
    def _validasi_hari(hari_terlambat: int) -> int:
        """Memastikan jumlah hari keterlambatan adalah bilangan >= 0."""
        if (
            not isinstance(hari_terlambat, int)
            or isinstance(hari_terlambat, bool)
            or hari_terlambat < 0
        ):
            raise ValueError("Hari terlambat harus bilangan bulat >= 0.")
        return hari_terlambat

    def __str__(self) -> str:
        """Representasi singkat item saat dicetak dengan ``print()``."""
        return self.get_detail()

    def __repr__(self) -> str:
        """Representasi teknis item untuk keperluan debugging."""
        return (
            f"{type(self).__name__}(id_item={self._id_item!r}, "
            f"judul={self._judul!r})"
        )


class Book(LibraryItem):
    """Subclass ``LibraryItem`` untuk item berupa buku.

    Menambahkan atribut khusus buku, yaitu penulis dan jumlah halaman.
    Denda buku adalah Rp1.000 per hari keterlambatan.
    """

    DENDA_PER_HARI = 1_000

    def __init__(
        self,
        id_item: str,
        judul: str,
        tahun_terbit: int,
        penulis: str,
        jumlah_halaman: int,
    ) -> None:
        """Membuat objek buku.

        Args:
            id_item: ID unik buku.
            judul: Judul buku.
            tahun_terbit: Tahun terbit buku.
            penulis: Nama penulis buku.
            jumlah_halaman: Jumlah halaman buku (harus > 0).

        Raises:
            ValueError: Jika data buku tidak valid.
        """
        super().__init__(id_item, judul, tahun_terbit)

        # Private attribute: hanya dapat diakses lewat property di class ini.
        self.__penulis = self._validasi_teks(penulis, "Penulis")
        self.__jumlah_halaman = self._validasi_halaman(jumlah_halaman)

    @property
    def penulis(self) -> str:
        """Mengembalikan nama penulis buku (read-only)."""
        return self.__penulis

    @property
    def jumlah_halaman(self) -> int:
        """Mengembalikan jumlah halaman buku (read-only)."""
        return self.__jumlah_halaman

    def get_detail(self) -> str:
        """Mengimplementasikan method abstract untuk detail buku."""
        status = (
            f"Dipinjam: {self.peminjam}" if self.is_dipinjam else "Tersedia"
        )
        return (
            f"[BUKU] {self.id_item} | {self.judul} | {self.__penulis} | "
            f"{self.__jumlah_halaman} hlm | {self.tahun_terbit} | {status}"
        )

    def hitung_denda(self, hari_terlambat: int) -> int:
        """Menghitung denda buku: Rp1.000 x jumlah hari terlambat."""
        hari = self._validasi_hari(hari_terlambat)
        return hari * self.DENDA_PER_HARI

    @staticmethod
    def _validasi_halaman(jumlah_halaman: int) -> int:
        """Memastikan jumlah halaman berupa bilangan bulat positif."""
        if (
            not isinstance(jumlah_halaman, int)
            or isinstance(jumlah_halaman, bool)
            or jumlah_halaman <= 0
        ):
            raise ValueError("Jumlah halaman harus bilangan bulat > 0.")
        return jumlah_halaman


class Magazine(LibraryItem):
    """Subclass ``LibraryItem`` untuk item berupa majalah.

    Menambahkan atribut khusus majalah, yaitu edisi dan penerbit.
    Denda majalah adalah Rp500 per hari keterlambatan.
    """

    DENDA_PER_HARI = 500

    def __init__(
        self,
        id_item: str,
        judul: str,
        tahun_terbit: int,
        edisi: int,
        penerbit: str,
    ) -> None:
        """Membuat objek majalah.

        Args:
            id_item: ID unik majalah.
            judul: Judul majalah.
            tahun_terbit: Tahun terbit majalah.
            edisi: Nomor edisi majalah (harus > 0).
            penerbit: Nama penerbit majalah.

        Raises:
            ValueError: Jika data majalah tidak valid.
        """
        super().__init__(id_item, judul, tahun_terbit)

        self.__edisi = self._validasi_edisi(edisi)
        self.__penerbit = self._validasi_teks(penerbit, "Penerbit")

    @property
    def edisi(self) -> int:
        """Mengembalikan nomor edisi majalah (read-only)."""
        return self.__edisi

    @property
    def penerbit(self) -> str:
        """Mengembalikan nama penerbit majalah (read-only)."""
        return self.__penerbit

    def get_detail(self) -> str:
        """Mengimplementasikan method abstract untuk detail majalah."""
        status = (
            f"Dipinjam: {self.peminjam}" if self.is_dipinjam else "Tersedia"
        )
        return (
            f"[MAJALAH] {self.id_item} | {self.judul} | Edisi {self.__edisi} | "
            f"{self.__penerbit} | {self.tahun_terbit} | {status}"
        )

    def hitung_denda(self, hari_terlambat: int) -> int:
        """Menghitung denda majalah: Rp500 x jumlah hari terlambat."""
        hari = self._validasi_hari(hari_terlambat)
        return hari * self.DENDA_PER_HARI

    @staticmethod
    def _validasi_edisi(edisi: int) -> int:
        """Memastikan nomor edisi berupa bilangan bulat positif."""
        if (
            not isinstance(edisi, int)
            or isinstance(edisi, bool)
            or edisi <= 0
        ):
            raise ValueError("Edisi harus bilangan bulat > 0.")
        return edisi
