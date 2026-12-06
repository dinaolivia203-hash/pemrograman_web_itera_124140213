"""Latihan 3: inheritance (pewarisan) antar class."""


class Orang:
    """Class induk yang menyimpan data dasar seseorang."""

    def __init__(self, nama: str, umur: int) -> None:
        self.nama = nama
        self.umur = umur

    def perkenalan(self) -> str:
        """Perkenalan dasar yang dapat diwariskan."""
        return f"Halo, nama saya {self.nama}, umur {self.umur} tahun."


class Mahasiswa(Orang):
    """Subclass Orang dengan tambahan NIM dan program studi."""

    def __init__(self, nama: str, umur: int, nim: str, prodi: str) -> None:
        super().__init__(nama, umur)  # memanggil constructor parent
        self.nim = nim
        self.prodi = prodi

    def perkenalan(self) -> str:
        """Override method parent dengan informasi tambahan."""
        dasar = super().perkenalan()
        return f"{dasar} Saya mahasiswa {self.prodi} dengan NIM {self.nim}."


class Dosen(Orang):
    """Subclass Orang dengan tambahan mata kuliah yang diampu."""

    def __init__(self, nama: str, umur: int, mata_kuliah: str) -> None:
        super().__init__(nama, umur)
        self.mata_kuliah = mata_kuliah

    def perkenalan(self) -> str:
        """Override method parent dengan informasi tambahan."""
        dasar = super().perkenalan()
        return f"{dasar} Saya mengampu mata kuliah {self.mata_kuliah}."


def main() -> None:
    """Menampilkan contoh pewarisan dan override method."""
    orang = Orang("Budi", 40)
    mahasiswa = Mahasiswa("Dina Olivia", 20, "124140213", "Informatika")
    dosen = Dosen("Pak Andi", 45, "Pemrograman Berorientasi Objek")

    print("INHERITANCE")
    print("-" * 70)
    for sosok in (orang, mahasiswa, dosen):
        print(f"[{type(sosok).__name__}] {sosok.perkenalan()}")


if __name__ == "__main__":
    main()
