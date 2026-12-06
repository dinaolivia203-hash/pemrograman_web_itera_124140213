"""Latihan 2: membuat class dan objek sederhana."""


class Mahasiswa:
    """Merepresentasikan data mahasiswa."""

    kampus = "Universitas Contoh"  # class attribute, dimiliki semua objek

    def __init__(self, nama: str, nim: str, nilai: float) -> None:
        """Menginisialisasi data mahasiswa."""
        self.nama = nama
        self.nim = nim
        self.nilai = nilai

    def status_kelulusan(self) -> str:
        """Mengembalikan status kelulusan berdasarkan nilai."""
        return "Lulus" if self.nilai >= 60 else "Belum lulus"

    def __str__(self) -> str:
        """Representasi mahasiswa saat dicetak."""
        return (
            f"{self.nama} ({self.nim}) - {self.kampus} - "
            f"Nilai: {self.nilai} - {self.status_kelulusan()}"
        )


def main() -> None:
    """Membuat beberapa objek Mahasiswa dan menampilkannya."""
    mahasiswa_1 = Mahasiswa("Dina Olivia", "124140213", 88.5)
    mahasiswa_2 = Mahasiswa("Rina Kusuma", "124140214", 55.0)

    print("CLASS DAN OBJECT")
    print("-" * 60)
    print(mahasiswa_1)
    print(mahasiswa_2)
    print(f"Class attribute kampus: {Mahasiswa.kampus}")


if __name__ == "__main__":
    main()
