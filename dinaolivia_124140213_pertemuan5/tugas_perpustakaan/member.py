"""Modul anggota perpustakaan.

Berisi class ``Member`` yang merepresentasikan anggota perpustakaan.
Data anggota dilindungi dengan atribut private dan diakses melalui property.
Class ini juga menyimpan daftar item yang sedang dipinjam oleh anggota.
"""

from typing import List, Tuple

from library_item import LibraryItem


class Member:
    """Anggota perpustakaan yang dapat meminjam item.

    Attributes:
        MAKS_PINJAMAN: Batas jumlah item yang boleh dipinjam bersamaan.
        __id_anggota: ID unik anggota (private).
        __nama: Nama lengkap anggota (private).
        __kelas: Kelas praktikum anggota (private).
        __aktif: Status keaktifan anggota (private).
        __pinjaman: Daftar item yang sedang dipinjam (private).
    """

    MAKS_PINJAMAN = 3

    def __init__(self, id_anggota: str, nama: str, kelas: str) -> None:
        """Membuat objek anggota baru.

        Args:
            id_anggota: ID unik anggota, misalnya ``"M001"``.
            nama: Nama lengkap anggota.
            kelas: Kelas praktikum anggota.

        Raises:
            ValueError: Jika ada data yang kosong.
        """
        self.__id_anggota = self._validasi_teks(id_anggota, "ID anggota").upper()
        self.__nama = self._validasi_teks(nama, "Nama anggota")
        self.__kelas = self._validasi_teks(kelas, "Kelas")
        self.__aktif = True
        self.__pinjaman: List[LibraryItem] = []

    # ------------------------------------------------------------------
    # Property: membaca data private secara terkontrol
    # ------------------------------------------------------------------
    @property
    def id_anggota(self) -> str:
        """Mengembalikan ID anggota (read-only)."""
        return self.__id_anggota

    @property
    def nama(self) -> str:
        """Mengembalikan nama anggota (read-only)."""
        return self.__nama

    @property
    def kelas(self) -> str:
        """Mengembalikan kelas anggota (read-only)."""
        return self.__kelas

    @property
    def is_aktif(self) -> bool:
        """Mengembalikan ``True`` jika anggota masih aktif."""
        return self.__aktif

    @property
    def jumlah_pinjaman(self) -> int:
        """Mengembalikan jumlah item yang sedang dipinjam."""
        return len(self.__pinjaman)

    @property
    def daftar_pinjaman(self) -> Tuple[LibraryItem, ...]:
        """Mengembalikan daftar pinjaman sebagai tuple (read-only)."""
        return tuple(self.__pinjaman)

    @property
    def bisa_meminjam(self) -> bool:
        """Mengembalikan ``True`` jika anggota masih boleh meminjam item."""
        return self.__aktif and self.jumlah_pinjaman < self.MAKS_PINJAMAN

    # ------------------------------------------------------------------
    # Operasi peminjaman
    # ------------------------------------------------------------------
    def tambah_pinjaman(self, item: LibraryItem) -> None:
        """Mencatat item yang baru dipinjam oleh anggota.

        Args:
            item: Objek turunan ``LibraryItem`` yang dipinjam.

        Raises:
            TypeError: Jika item bukan turunan ``LibraryItem``.
            ValueError: Jika anggota nonaktif, batas pinjaman tercapai, atau
                item yang sama sudah tercatat.
        """
        if not isinstance(item, LibraryItem):
            raise TypeError("Item pinjaman harus turunan LibraryItem.")
        if not self.__aktif:
            raise ValueError(f"Anggota {self.__nama} sudah tidak aktif.")
        if item in self.__pinjaman:
            raise ValueError(f"Item '{item.judul}' sudah tercatat pada anggota ini.")
        if self.jumlah_pinjaman >= self.MAKS_PINJAMAN:
            raise ValueError(
                f"Anggota {self.__nama} telah mencapai batas "
                f"{self.MAKS_PINJAMAN} item."
            )

        self.__pinjaman.append(item)

    def hapus_pinjaman(self, item: LibraryItem) -> None:
        """Menghapus item dari daftar pinjaman anggota.

        Args:
            item: Item yang dikembalikan.

        Raises:
            ValueError: Jika item tidak ada dalam daftar pinjaman.
        """
        if item not in self.__pinjaman:
            raise ValueError(f"Item '{item.judul}' tidak ada pada daftar pinjaman.")

        self.__pinjaman.remove(item)

    def nonaktifkan(self) -> None:
        """Menonaktifkan anggota.

        Raises:
            ValueError: Jika anggota masih memiliki pinjaman aktif.
        """
        if self.__pinjaman:
            raise ValueError(
                f"Anggota {self.__nama} masih memiliki {self.jumlah_pinjaman} pinjaman."
            )
        self.__aktif = False

    def get_detail(self) -> str:
        """Mengembalikan deskripsi anggota dalam bentuk teks."""
        status = "Aktif" if self.__aktif else "Nonaktif"
        return (
            f"[ANGGOTA] {self.__id_anggota} | {self.__nama} | "
            f"Kelas: {self.__kelas} | Status: {status} | "
            f"Pinjaman: {self.jumlah_pinjaman}/{self.MAKS_PINJAMAN}"
        )

    @staticmethod
    def _validasi_teks(nilai: str, nama_field: str) -> str:
        """Memastikan nilai berupa teks yang tidak kosong."""
        if not isinstance(nilai, str) or not nilai.strip():
            raise ValueError(f"{nama_field} harus berupa teks dan tidak boleh kosong.")
        return nilai.strip()

    def __str__(self) -> str:
        """Representasi anggota saat dicetak dengan ``print()``."""
        return self.get_detail()

    def __repr__(self) -> str:
        """Representasi teknis anggota untuk debugging."""
        return f"Member(id_anggota={self.__id_anggota!r}, nama={self.__nama!r})"
