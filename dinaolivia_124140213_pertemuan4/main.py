"""Program utama untuk menguji modul math_operations.

Program ini menggunakan dua cara import yang berbeda, yaitu import modul
secara utuh dan import nama fungsi/konstanta secara langsung.
"""

import math_operations
from math_operations import PI, celsius_ke_fahrenheit, celsius_ke_kelvin

LEBAR = 62


def cetak_judul(judul: str) -> None:
    """Mencetak judul bagian dengan garis pembatas.

    Args:
        judul: Teks judul yang akan ditampilkan.

    Returns:
        None. Fungsi hanya mencetak ke terminal.
    """
    print("=" * LEBAR)
    print(judul.center(LEBAR))
    print("=" * LEBAR)


def tampilkan_bangun_datar() -> None:
    """Menampilkan perhitungan luas dan keliling tiga bangun datar.

    Returns:
        None. Fungsi hanya mencetak hasil ke terminal.
    """
    sisi_persegi = 5
    panjang = 8
    lebar = 4
    jari_jari = 7

    print("\n1. PERSEGI")
    print(f"   Sisi                 : {sisi_persegi}")
    print(
        "   Luas                 : "
        f"{math_operations.luas_persegi(sisi_persegi):.2f}"
    )
    print(
        "   Keliling             : "
        f"{math_operations.keliling_persegi(sisi_persegi):.2f}"
    )

    print("\n2. PERSEGI PANJANG")
    print(f"   Panjang              : {panjang}")
    print(f"   Lebar                : {lebar}")
    print(
        "   Luas                 : "
        f"{math_operations.luas_persegi_panjang(panjang, lebar):.2f}"
    )
    print(
        "   Keliling             : "
        f"{math_operations.keliling_persegi_panjang(panjang, lebar):.2f}"
    )

    print("\n3. LINGKARAN")
    print(f"   Jari-jari            : {jari_jari}")
    print(f"   Konstanta PI         : {math_operations.PI}")
    print(
        "   Luas                 : "
        f"{math_operations.luas_lingkaran(jari_jari):.2f}"
    )
    print(
        "   Keliling             : "
        f"{math_operations.keliling_lingkaran(jari_jari):.2f}"
    )


def tampilkan_konversi_suhu() -> None:
    """Menampilkan tabel konversi suhu dari Celsius.

    Returns:
        None. Fungsi hanya mencetak tabel ke terminal.
    """
    daftar_celsius = [0, 25, 100]

    print("\n4. KONVERSI SUHU")
    print(f"   Konstanta PI         : {PI}")
    print("   " + "-" * 53)
    print(f"   {'Celsius':>10} | {'Fahrenheit':>14} | {'Kelvin':>12}")
    print("   " + "-" * 53)

    for celsius in daftar_celsius:
        fahrenheit = celsius_ke_fahrenheit(celsius)
        kelvin = celsius_ke_kelvin(celsius)
        print(f"   {celsius:>10.2f} | {fahrenheit:>14.2f} | {kelvin:>12.2f}")

    print("   " + "-" * 53)


def main() -> None:
    """Menjalankan seluruh pengujian fungsi modul matematika."""
    cetak_judul("PROGRAM MODUL MATEMATIKA")

    print("\nCara import yang digunakan:")
    print("1. import math_operations")
    print("2. from math_operations import PI, celsius_ke_fahrenheit, ...")
    print(f"\nKonstanta PI dari modul: {math_operations.PI}")

    tampilkan_bangun_datar()
    tampilkan_konversi_suhu()

    print()
    print("=" * LEBAR)
    print("SELURUH FUNGSI MODUL BERHASIL DIJALANKAN".center(LEBAR))
    print("=" * LEBAR)


if __name__ == "__main__":
    main()
