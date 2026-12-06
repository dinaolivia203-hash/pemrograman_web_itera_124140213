"""Program sederhana untuk menghitung Body Mass Index (BMI).

Program meminta berat badan dan tinggi badan pengguna, menghitung nilai
BMI, lalu menampilkan nilai tersebut beserta kategori berat badannya.
"""


def hitung_bmi(berat_kg: float, tinggi_m: float) -> float:
    """Menghitung nilai BMI berdasarkan berat dan tinggi badan.

    Args:
        berat_kg: Berat badan dalam satuan kilogram.
        tinggi_m: Tinggi badan dalam satuan meter.

    Returns:
        Nilai BMI hasil perhitungan berat dibagi kuadrat tinggi badan.

    Raises:
        ValueError: Jika berat atau tinggi bukan bilangan positif.
    """
    if berat_kg <= 0:
        raise ValueError("Berat badan harus lebih dari 0 kg.")
    if tinggi_m <= 0:
        raise ValueError("Tinggi badan harus lebih dari 0 meter.")

    return berat_kg / (tinggi_m * tinggi_m)


def tentukan_kategori_bmi(bmi: float) -> str:
    """Menentukan kategori BMI dengan struktur if-elif-else.

    Args:
        bmi: Nilai BMI yang akan dikategorikan.

    Returns:
        Nama kategori berat badan sesuai nilai BMI.
    """
    if bmi < 18.5:
        return "Berat badan kurang"
    elif bmi < 25:
        return "Berat badan normal"
    elif bmi < 30:
        return "Berat badan berlebih"
    else:
        return "Obesitas"


def baca_angka_positif(prompt: str) -> float:
    """Membaca angka positif dari input pengguna.

    Args:
        prompt: Teks yang ditampilkan sebelum pengguna memasukkan angka.

    Returns:
        Bilangan floating-point positif yang dimasukkan pengguna.
    """
    while True:
        try:
            nilai = float(input(prompt))
            if nilai <= 0:
                print("Nilai harus lebih dari 0. Silakan coba lagi.")
                continue
            return nilai
        except ValueError:
            print("Input tidak valid. Masukkan angka, misalnya 65.5.")


def tampilkan_hasil_bmi(
    berat_kg: float,
    tinggi_m: float,
    bmi: float,
    kategori: str,
) -> None:
    """Menampilkan ringkasan hasil perhitungan BMI secara rapi.

    Args:
        berat_kg: Berat badan dalam kilogram.
        tinggi_m: Tinggi badan dalam meter.
        bmi: Nilai BMI hasil perhitungan.
        kategori: Kategori berat badan berdasarkan nilai BMI.

    Returns:
        None. Fungsi hanya mencetak hasil ke terminal.
    """
    garis = "=" * 46

    print()
    print(garis)
    print("HASIL PERHITUNGAN BMI".center(46))
    print(garis)
    print(f"Berat badan   : {berat_kg:.2f} kg")
    print(f"Tinggi badan  : {tinggi_m:.2f} m")
    print(f"Nilai BMI     : {bmi:.2f}")
    print(f"Kategori      : {kategori}")
    print(garis)


def main() -> None:
    """Menjalankan alur utama program penghitung BMI."""
    print("=" * 46)
    print("PROGRAM PENGHITUNG BMI".center(46))
    print("=" * 46)

    berat_kg = baca_angka_positif("Masukkan berat badan (kg)  : ")
    tinggi_m = baca_angka_positif("Masukkan tinggi badan (m)  : ")

    bmi = hitung_bmi(berat_kg, tinggi_m)
    kategori = tentukan_kategori_bmi(bmi)

    tampilkan_hasil_bmi(berat_kg, tinggi_m, bmi, kategori)


if __name__ == "__main__":
    main()
