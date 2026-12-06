"""Membuat tabel dan mengisi data awal aplikasi.

Jalankan dari root folder pertemuan setelah migrasi Alembic::

    python -m pyramid_mahasiswa.scripts.initialize_db development.ini

Skrip ini idempoten: data hanya ditambahkan jika tabel masih kosong.
"""

import os
import sys

from pyramid.paster import get_appsettings
from sqlalchemy import create_engine, select
from sqlalchemy.orm import sessionmaker

from pyramid_mahasiswa.models import Base, Mahasiswa, Matakuliah

MAHASISWA_AWAL = [
    {
        "nama": "Dina Olivia",
        "nim": "124140213",
        "jurusan": "Teknik Informatika",
        "angkatan": 2024,
    },
    {
        "nama": "Rina Kusuma",
        "nim": "124140001",
        "jurusan": "Teknik Informatika",
        "angkatan": 2024,
    },
    {
        "nama": "Fajar Nugroho",
        "nim": "124140002",
        "jurusan": "Sistem Informasi",
        "angkatan": 2023,
    },
]

MATAKULIAH_AWAL = [
    {
        "kode_mk": "IF2110",
        "nama_mk": "Pemrograman Web",
        "sks": 3,
        "semester": 3,
    },
    {
        "kode_mk": "IF3140",
        "nama_mk": "Basis Data",
        "sks": 3,
        "semester": 5,
    },
    {
        "kode_mk": "IF2230",
        "nama_mk": "Sistem Operasi",
        "sks": 4,
        "semester": 4,
    },
]


def seed_mahasiswa(session):
    """Menambahkan data mahasiswa awal jika tabel masih kosong."""
    sudah_ada = session.execute(select(Mahasiswa.id).limit(1)).first()
    if sudah_ada:
        print("[SKIP] Tabel mahasiswa sudah berisi data.")
        return

    session.add_all(Mahasiswa(**data) for data in MAHASISWA_AWAL)
    session.commit()
    print(f"[OK]   {len(MAHASISWA_AWAL)} data mahasiswa ditambahkan.")


def seed_matakuliah(session):
    """Menambahkan data mata kuliah awal jika tabel masih kosong."""
    sudah_ada = session.execute(select(Matakuliah.id).limit(1)).first()
    if sudah_ada:
        print("[SKIP] Tabel matakuliah sudah berisi data.")
        return

    session.add_all(Matakuliah(**data) for data in MATAKULIAH_AWAL)
    session.commit()
    print(f"[OK]   {len(MATAKULIAH_AWAL)} data mata kuliah ditambahkan.")


def main(argv=None):
    """Menjalankan pembuatan tabel dan seeding data awal."""
    argv = list(sys.argv[1:] if argv is None else argv)
    config_uri = argv[0] if argv else "development.ini"

    settings = get_appsettings(config_uri)
    database_url = os.environ.get(
        "DATABASE_URL", settings["sqlalchemy.url"]
    )

    engine = create_engine(database_url, pool_pre_ping=True)
    Base.metadata.create_all(engine)

    session = sessionmaker(bind=engine)()
    try:
        seed_mahasiswa(session)
        seed_matakuliah(session)
    finally:
        session.close()

    print("[OK]   Inisialisasi database selesai.")


if __name__ == "__main__":
    main()
