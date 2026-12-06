"""Modul operasi matematika untuk luas, keliling, dan konversi suhu.

Modul ini menyediakan fungsi bangun datar persegi, persegi panjang, dan
lingkaran, serta fungsi konversi suhu dari Celsius.
"""

PI = 3.14159
KELVIN_OFFSET = 273.15


def _validasi_positif(nama_nilai: str, nilai: float) -> None:
    """Memastikan nilai yang digunakan dalam perhitungan bernilai positif.

    Args:
        nama_nilai: Nama nilai untuk ditampilkan pada pesan kesalahan.
        nilai: Nilai numerik yang akan diperiksa.

    Returns:
        None.

    Raises:
        ValueError: Jika nilai kurang dari atau sama dengan nol.
    """
    if nilai <= 0:
        raise ValueError(f"{nama_nilai} harus lebih dari 0.")


def luas_persegi(sisi: float) -> float:
    """Menghitung luas persegi.

    Args:
        sisi: Panjang sisi persegi.

    Returns:
        Luas persegi dalam satuan kuadrat.

    Raises:
        ValueError: Jika sisi bukan bilangan positif.
    """
    _validasi_positif("Sisi", sisi)
    return sisi * sisi


def keliling_persegi(sisi: float) -> float:
    """Menghitung keliling persegi.

    Args:
        sisi: Panjang sisi persegi.

    Returns:
        Keliling persegi dalam satuan panjang.

    Raises:
        ValueError: Jika sisi bukan bilangan positif.
    """
    _validasi_positif("Sisi", sisi)
    return 4 * sisi


def luas_persegi_panjang(panjang: float, lebar: float) -> float:
    """Menghitung luas persegi panjang.

    Args:
        panjang: Panjang persegi panjang.
        lebar: Lebar persegi panjang.

    Returns:
        Luas persegi panjang dalam satuan kuadrat.

    Raises:
        ValueError: Jika panjang atau lebar bukan bilangan positif.
    """
    _validasi_positif("Panjang", panjang)
    _validasi_positif("Lebar", lebar)
    return panjang * lebar


def keliling_persegi_panjang(panjang: float, lebar: float) -> float:
    """Menghitung keliling persegi panjang.

    Args:
        panjang: Panjang persegi panjang.
        lebar: Lebar persegi panjang.

    Returns:
        Keliling persegi panjang dalam satuan panjang.

    Raises:
        ValueError: Jika panjang atau lebar bukan bilangan positif.
    """
    _validasi_positif("Panjang", panjang)
    _validasi_positif("Lebar", lebar)
    return 2 * (panjang + lebar)


def luas_lingkaran(jari_jari: float) -> float:
    """Menghitung luas lingkaran menggunakan konstanta PI.

    Args:
        jari_jari: Panjang jari-jari lingkaran.

    Returns:
        Luas lingkaran dalam satuan kuadrat.

    Raises:
        ValueError: Jika jari-jari bukan bilangan positif.
    """
    _validasi_positif("Jari-jari", jari_jari)
    return PI * jari_jari * jari_jari


def keliling_lingkaran(jari_jari: float) -> float:
    """Menghitung keliling lingkaran menggunakan konstanta PI.

    Args:
        jari_jari: Panjang jari-jari lingkaran.

    Returns:
        Keliling lingkaran dalam satuan panjang.

    Raises:
        ValueError: Jika jari-jari bukan bilangan positif.
    """
    _validasi_positif("Jari-jari", jari_jari)
    return 2 * PI * jari_jari


def celsius_ke_fahrenheit(celsius: float) -> float:
    """Mengonversi suhu dari Celsius ke Fahrenheit.

    Args:
        celsius: Suhu dalam derajat Celsius.

    Returns:
        Suhu hasil konversi dalam derajat Fahrenheit.
    """
    return (celsius * 9 / 5) + 32


def celsius_ke_kelvin(celsius: float) -> float:
    """Mengonversi suhu dari Celsius ke Kelvin.

    Args:
        celsius: Suhu dalam derajat Celsius.

    Returns:
        Suhu hasil konversi dalam Kelvin.
    """
    return celsius + KELVIN_OFFSET
