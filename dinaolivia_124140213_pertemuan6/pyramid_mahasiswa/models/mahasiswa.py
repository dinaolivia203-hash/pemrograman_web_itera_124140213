"""Model ORM untuk data mahasiswa."""

from sqlalchemy import Column, Integer, Text

from pyramid_mahasiswa.models.meta import Base


class Mahasiswa(Base):
    """Merepresentasikan satu baris data mahasiswa pada tabel ``mahasiswa``.

    Attributes:
        id: Kunci utama yang bertambah otomatis.
        nama: Nama lengkap mahasiswa.
        nim: Nomor Induk Mahasiswa yang unik.
        jurusan: Nama program studi.
        angkatan: Tahun angkatan mahasiswa.
    """

    __tablename__ = "mahasiswa"

    id = Column(Integer, primary_key=True, autoincrement=True)
    nama = Column(Text, nullable=False)
    nim = Column(Text, unique=True, nullable=False)
    jurusan = Column(Text, nullable=False)
    angkatan = Column(Integer, nullable=False)

    def to_dict(self):
        """Mengubah objek mahasiswa menjadi dictionary siap JSON.

        Returns:
            dict: Data mahasiswa dengan nama field yang ramah API.
        """
        return {
            "id": self.id,
            "nama": self.nama,
            "nim": self.nim,
            "jurusan": self.jurusan,
            "angkatan": self.angkatan,
        }

    def __repr__(self):
        """Menampilkan representasi singkat objek untuk debugging."""
        return (
            "<Mahasiswa(id={0}, nim='{1}', nama='{2}')>"
            .format(self.id, self.nim, self.nama)
        )
