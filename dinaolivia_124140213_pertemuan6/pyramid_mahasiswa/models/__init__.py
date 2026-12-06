"""Registrasi seluruh model SQLAlchemy pada aplikasi.

Modul ini wajib diimpor oleh Alembic dan skrip inisialisasi agar semua model
terdaftar pada ``Base.metadata``.
"""

from pyramid_mahasiswa.models.mahasiswa import Mahasiswa
from pyramid_mahasiswa.models.matakuliah import Matakuliah
from pyramid_mahasiswa.models.meta import Base

__all__ = ["Base", "Mahasiswa", "Matakuliah"]
