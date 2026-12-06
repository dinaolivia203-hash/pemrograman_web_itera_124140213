"""Latihan 1a: menunjukkan bahwa hampir semua nilai di Python adalah objek."""


class Contoh:
    """Class sederhana untuk menunjukkan objek buatan sendiri."""


def fungsi_contoh() -> str:
    """Fungsi sederhana yang juga merupakan objek."""
    return "Halo dari fungsi"


def tampilkan_info(nama: str, objek: object) -> None:
    """Menampilkan tipe dan ID sebuah objek."""
    print(
        f"{nama:<12} | tipe: {type(objek).__name__:<12} "
        f"| isinstance(object): {isinstance(objek, object)} | id: {id(objek)}"
    )


def main() -> None:
    """Menjalankan demonstrasi."""
    print("DEMONSTRASI: EVERYTHING IS OBJECT")
    print("-" * 78)
    tampilkan_info("integer", 42)
    tampilkan_info("string", "Python")
    tampilkan_info("list", [1, 2, 3])
    tampilkan_info("dict", {"nama": "Dina"})
    tampilkan_info("function", fungsi_contoh)
    tampilkan_info("instance", Contoh())


if __name__ == "__main__":
    main()
