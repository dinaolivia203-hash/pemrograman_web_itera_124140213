"""Latihan 1b: membandingkan pendekatan prosedural dan OOP."""


# ----------------------------------------------------------------------
# Pendekatan prosedural: data dan fungsi dipisah.
# ----------------------------------------------------------------------
def hitung_total_prosedural(daftar_produk: list) -> int:
    """Menghitung total harga dari list dictionary."""
    return sum(produk["harga"] * produk["jumlah"] for produk in daftar_produk)


# ----------------------------------------------------------------------
# Pendekatan OOP: data dan perilaku dibungkus dalam class.
# ----------------------------------------------------------------------
class Produk:
    """Produk dengan nama, harga, dan jumlah."""

    def __init__(self, nama: str, harga: int, jumlah: int) -> None:
        self.nama = nama
        self.harga = harga
        self.jumlah = jumlah

    @property
    def total(self) -> int:
        """Total harga produk."""
        return self.harga * self.jumlah


def main() -> None:
    """Menjalankan kedua pendekatan dan membandingkan hasilnya."""
    data_prosedural = [
        {"nama": "Buku", "harga": 50_000, "jumlah": 2},
        {"nama": "Pena", "harga": 15_000, "jumlah": 3},
    ]

    daftar_oop = [
        Produk("Buku", 50_000, 2),
        Produk("Pena", 15_000, 3),
    ]

    total_prosedural = hitung_total_prosedural(data_prosedural)
    total_oop = sum(produk.total for produk in daftar_oop)

    print("PROCEDURAL VS OOP")
    print("-" * 40)
    print(f"Total prosedural : Rp{total_prosedural:,}".replace(",", "."))
    print(f"Total OOP        : Rp{total_oop:,}".replace(",", "."))
    print(f"Hasil sama       : {total_prosedural == total_oop}")


if __name__ == "__main__":
    main()
