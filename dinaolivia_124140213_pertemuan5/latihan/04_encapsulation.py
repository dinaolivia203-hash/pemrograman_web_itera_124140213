"""Latihan 4: encapsulation dengan atribut private dan property."""


class RekeningBank:
    """Rekening bank dengan saldo yang dilindungi."""

    def __init__(self, pemilik: str, saldo_awal: int = 0) -> None:
        self.pemilik = pemilik
        self.__saldo = saldo_awal  # private attribute

    @property
    def saldo(self) -> int:
        """Saldo hanya dapat dibaca dari luar class (read-only)."""
        return self.__saldo

    def setor(self, nominal: int) -> None:
        """Menambah saldo dengan nominal positif."""
        if nominal <= 0:
            raise ValueError("Nominal setor harus lebih dari 0.")
        self.__saldo += nominal

    def tarik(self, nominal: int) -> None:
        """Mengurangi saldo jika nominal valid dan saldo mencukupi."""
        if nominal <= 0:
            raise ValueError("Nominal tarik harus lebih dari 0.")
        if nominal > self.__saldo:
            raise ValueError("Saldo tidak mencukupi.")
        self.__saldo -= nominal


def main() -> None:
    """Mendemonstrasikan proteksi data saldo."""
    rekening = RekeningBank("Dina Olivia", 100_000)
    print("ENCAPSULATION")
    print("-" * 50)
    print(f"Saldo awal       : Rp{rekening.saldo:,}".replace(",", "."))

    rekening.setor(50_000)
    print(f"Setelah setor    : Rp{rekening.saldo:,}".replace(",", "."))

    rekening.tarik(30_000)
    print(f"Setelah tarik    : Rp{rekening.saldo:,}".replace(",", "."))

    try:
        _ = rekening.__saldo  # sengaja mengakses atribut private
    except AttributeError:
        print("Akses langsung __saldo ditolak -> data terlindungi.")

    try:
        rekening.tarik(1_000_000)
    except ValueError as error:
        print(f"Validasi tarik   : {error}")


if __name__ == "__main__":
    main()
