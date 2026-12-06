"""Latihan 6: abstract class dan abstract method."""

from abc import ABC, abstractmethod
from math import pi


class Bentuk(ABC):
    """Abstract class yang menjadi dasar semua bangun datar."""

    def __init__(self, nama: str) -> None:
        self.nama = nama

    @abstractmethod
    def luas(self) -> float:
        """Wajib diimplementasikan oleh subclass."""
        raise NotImplementedError

    @abstractmethod
    def keliling(self) -> float:
        """Wajib diimplementasikan oleh subclass."""
        raise NotImplementedError

    def tampilkan(self) -> None:
        """Menampilkan hasil perhitungan."""
        print(
            f"{self.nama:<10} | Luas: {self.luas():>8.2f} "
            f"| Keliling: {self.keliling():>8.2f}"
        )


class Persegi(Bentuk):
    """Bangun datar persegi."""

    def __init__(self, sisi: float) -> None:
        super().__init__("Persegi")
        self.sisi = sisi

    def luas(self) -> float:
        return self.sisi * self.sisi

    def keliling(self) -> float:
        return 4 * self.sisi


class Lingkaran(Bentuk):
    """Bangun datar lingkaran."""

    def __init__(self, jari_jari: float) -> None:
        super().__init__("Lingkaran")
        self.jari_jari = jari_jari

    def luas(self) -> float:
        return pi * self.jari_jari ** 2

    def keliling(self) -> float:
        return 2 * pi * self.jari_jari


def main() -> None:
    """Menampilkan perhitungan dari subclass abstract class."""
    daftar_bentuk = [Persegi(5), Lingkaran(7)]

    print("ABSTRACT CLASS")
    print("-" * 50)
    for bentuk in daftar_bentuk:
        bentuk.tampilkan()

    try:
        Bentuk("Tidak jelas")  # type: ignore[abstract]
    except TypeError:
        print("\nBentuk() tidak dapat dibuat langsung karena abstract class.")


if __name__ == "__main__":
    main()
