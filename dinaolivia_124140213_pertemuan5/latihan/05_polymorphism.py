"""Latihan 5: polymorphism dengan method yang di-override."""


class Hewan:
    """Class dasar yang memiliki method bersuara."""

    def __init__(self, nama: str) -> None:
        self.nama = nama

    def bersuara(self) -> str:
        """Suara default untuk hewan yang tidak diketahui."""
        return "..."

    def tampilkan_suara(self) -> None:
        """Memanggil method bersuara() milik objek aktual."""
        print(f"{self.nama:<8} : {self.bersuara()}")


class Kucing(Hewan):
    """Kucing dengan suara khas."""

    def bersuara(self) -> str:
        return "Meong!"


class Anjing(Hewan):
    """Anjing dengan suara khas."""

    def bersuara(self) -> str:
        return "Guk guk!"


class Sapi(Hewan):
    """Sapi dengan suara khas."""

    def bersuara(self) -> str:
        return "Mooo!"


def main() -> None:
    """Memanggil method yang sama pada objek berbeda tipe."""
    daftar_hewan = [Kucing("Milo"), Anjing("Bruno"), Sapi("Sapi"), Hewan("Makhluk")]

    print("POLYMORPHISM")
    print("-" * 30)
    for hewan in daftar_hewan:
        hewan.tampilkan_suara()


if __name__ == "__main__":
    main()
