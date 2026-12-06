"""Program pengelolaan data nilai mahasiswa.

Program menyimpan data beberapa mahasiswa dalam list berisi dictionary,
menghitung nilai akhir berdasarkan bobot UTS, UAS, dan tugas, menentukan
grade, lalu menampilkan tabel nilai beserta nilai tertinggi dan terendah.
"""

BOBOT_UTS = 0.30
BOBOT_UAS = 0.40
BOBOT_TUGAS = 0.30

DATA_MAHASISWA = [
    {
        "nama": "Andi Pratama",
        "nim": "124140201",
        "nilai_uts": 82,
        "nilai_uas": 78,
        "nilai_tugas": 85,
    },
    {
        "nama": "Budi Santoso",
        "nim": "124140202",
        "nilai_uts": 75,
        "nilai_uas": 68,
        "nilai_tugas": 80,
    },
    {
        "nama": "Citra Lestari",
        "nim": "124140203",
        "nilai_uts": 90,
        "nilai_uas": 92,
        "nilai_tugas": 88,
    },
    {
        "nama": "Dimas Saputra",
        "nim": "124140204",
        "nilai_uts": 65,
        "nilai_uas": 72,
        "nilai_tugas": 70,
    },
    {
        "nama": "Eka Putri",
        "nim": "124140205",
        "nilai_uts": 55,
        "nilai_uas": 48,
        "nilai_tugas": 60,
    },
    {
        "nama": "Fajar Nugroho",
        "nim": "124140206",
        "nilai_uts": 45,
        "nilai_uas": 35,
        "nilai_tugas": 50,
    },
]

LEBAR_KOLOM = (3, 16, 9, 6, 6, 6, 7, 5)
GARIS_TABEL = (
    "+" + "+".join("-" * (lebar + 2) for lebar in LEBAR_KOLOM) + "+"
)


def hitung_nilai_akhir(mahasiswa: dict) -> float:
    """Menghitung nilai akhir seorang mahasiswa.

    Nilai akhir diperoleh dari 30% UTS, 40% UAS, dan 30% tugas.

    Args:
        mahasiswa: Dictionary yang memuat nilai_uts, nilai_uas, dan
            nilai_tugas.

    Returns:
        Nilai akhir dalam bentuk float.
    """
    nilai_akhir = (
        BOBOT_UTS * mahasiswa["nilai_uts"]
        + BOBOT_UAS * mahasiswa["nilai_uas"]
        + BOBOT_TUGAS * mahasiswa["nilai_tugas"]
    )
    return nilai_akhir


def tentukan_grade(nilai_akhir: float) -> str:
    """Menentukan grade berdasarkan rentang nilai akhir.

    Args:
        nilai_akhir: Nilai akhir mahasiswa.

    Returns:
        Huruf grade, yaitu A, B, C, D, atau E.
    """
    if nilai_akhir >= 80:
        return "A"
    elif nilai_akhir >= 70:
        return "B"
    elif nilai_akhir >= 60:
        return "C"
    elif nilai_akhir >= 50:
        return "D"
    else:
        return "E"


def buat_baris_tabel(
    nomor: int,
    mahasiswa: dict,
    nilai_akhir: float,
    grade: str,
) -> str:
    """Membuat satu baris tabel untuk data seorang mahasiswa.

    Args:
        nomor: Nomor urut mahasiswa pada tabel.
        mahasiswa: Dictionary berisi data mahasiswa.
        nilai_akhir: Nilai akhir mahasiswa.
        grade: Grade mahasiswa.

    Returns:
        String satu baris tabel yang sudah terformat.
    """
    return (
        f"| {nomor:^{LEBAR_KOLOM[0]}} "
        f"| {mahasiswa['nama']:<{LEBAR_KOLOM[1]}} "
        f"| {mahasiswa['nim']:<{LEBAR_KOLOM[2]}} "
        f"| {mahasiswa['nilai_uts']:>{LEBAR_KOLOM[3]}.2f} "
        f"| {mahasiswa['nilai_uas']:>{LEBAR_KOLOM[4]}.2f} "
        f"| {mahasiswa['nilai_tugas']:>{LEBAR_KOLOM[5]}.2f} "
        f"| {nilai_akhir:>{LEBAR_KOLOM[6]}.2f} "
        f"| {grade:^{LEBAR_KOLOM[7]}} |"
    )


def tampilkan_tabel_nilai(data_mahasiswa: list) -> None:
    """Menampilkan seluruh data mahasiswa dalam bentuk tabel.

    Args:
        data_mahasiswa: List yang berisi dictionary data mahasiswa.

    Returns:
        None. Fungsi hanya mencetak tabel ke terminal.
    """
    print("=" * len(GARIS_TABEL))
    print("DATA NILAI MAHASISWA".center(len(GARIS_TABEL)))
    print("Bobot: UTS 30% | UAS 40% | Tugas 30%".center(len(GARIS_TABEL)))
    print("=" * len(GARIS_TABEL))
    print(GARIS_TABEL)
    print(
        f"| {'No':^{LEBAR_KOLOM[0]}} "
        f"| {'Nama':<{LEBAR_KOLOM[1]}} "
        f"| {'NIM':<{LEBAR_KOLOM[2]}} "
        f"| {'UTS':>{LEBAR_KOLOM[3]}} "
        f"| {'UAS':>{LEBAR_KOLOM[4]}} "
        f"| {'Tugas':>{LEBAR_KOLOM[5]}} "
        f"| {'Akhir':>{LEBAR_KOLOM[6]}} "
        f"| {'Grade':^{LEBAR_KOLOM[7]}} |"
    )
    print(GARIS_TABEL)

    for nomor, mahasiswa in enumerate(data_mahasiswa, start=1):
        nilai_akhir = hitung_nilai_akhir(mahasiswa)
        grade = tentukan_grade(nilai_akhir)
        print(buat_baris_tabel(nomor, mahasiswa, nilai_akhir, grade))

    print(GARIS_TABEL)


def cari_nilai_tertinggi(data_mahasiswa: list) -> float:
    """Mencari nilai akhir tertinggi dari seluruh mahasiswa.

    Args:
        data_mahasiswa: List yang berisi dictionary data mahasiswa.

    Returns:
        Nilai akhir tertinggi.

    Raises:
        ValueError: Jika data mahasiswa kosong.
    """
    if not data_mahasiswa:
        raise ValueError("Data mahasiswa tidak boleh kosong.")

    return max(hitung_nilai_akhir(mahasiswa) for mahasiswa in data_mahasiswa)


def cari_nilai_terendah(data_mahasiswa: list) -> float:
    """Mencari nilai akhir terendah dari seluruh mahasiswa.

    Args:
        data_mahasiswa: List yang berisi dictionary data mahasiswa.

    Returns:
        Nilai akhir terendah.

    Raises:
        ValueError: Jika data mahasiswa kosong.
    """
    if not data_mahasiswa:
        raise ValueError("Data mahasiswa tidak boleh kosong.")

    return min(hitung_nilai_akhir(mahasiswa) for mahasiswa in data_mahasiswa)


def tampilkan_nilai_ekstrem(data_mahasiswa: list) -> None:
    """Menampilkan mahasiswa dengan nilai akhir tertinggi dan terendah.

    Args:
        data_mahasiswa: List yang berisi dictionary data mahasiswa.

    Returns:
        None. Fungsi hanya mencetak ringkasan ke terminal.
    """
    nilai_tertinggi = cari_nilai_tertinggi(data_mahasiswa)
    nilai_terendah = cari_nilai_terendah(data_mahasiswa)

    mahasiswa_tertinggi = [
        mahasiswa
        for mahasiswa in data_mahasiswa
        if hitung_nilai_akhir(mahasiswa) == nilai_tertinggi
    ]
    mahasiswa_terendah = [
        mahasiswa
        for mahasiswa in data_mahasiswa
        if hitung_nilai_akhir(mahasiswa) == nilai_terendah
    ]

    print()
    print("=" * len(GARIS_TABEL))
    print("RINGKASAN NILAI AKHIR".center(len(GARIS_TABEL)))
    print("=" * len(GARIS_TABEL))

    for mahasiswa in mahasiswa_tertinggi:
        print(
            f"Nilai tertinggi : {nilai_tertinggi:.2f} | "
            f"{mahasiswa['nama']} ({mahasiswa['nim']})"
        )

    for mahasiswa in mahasiswa_terendah:
        print(
            f"Nilai terendah  : {nilai_terendah:.2f} | "
            f"{mahasiswa['nama']} ({mahasiswa['nim']})"
        )


def main() -> None:
    """Menjalankan alur utama program pengelolaan nilai mahasiswa."""
    tampilkan_tabel_nilai(DATA_MAHASISWA)
    tampilkan_nilai_ekstrem(DATA_MAHASISWA)


if __name__ == "__main__":
    main()
