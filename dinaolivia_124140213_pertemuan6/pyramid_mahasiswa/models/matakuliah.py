"""Model ORM untuk data mata kuliah."""

from sqlalchemy import Column, Integer, Text

from pyramid_mahasiswa.models.meta import Base


class Matakuliah(Base):
    """Merepresentasikan satu baris data mata kuliah.

    Attributes:
        id: Kunci utama yang bertambah otomatis.
        kode_mk: Kode mata kuliah yang unik, misalnya ``IF2110``.
        nama_mk: Nama mata kuliah, misalnya ``Pemrograman Web``.
        sks: Jumlah satuan kredit semester.
        semester: Semester penawaran mata kuliah.
    """

    __tablename__ = "matakuliah"

    id = Column(Integer, primary_key=True, autoincrement=True)
    kode_mk = Column(Text, unique=True, nullable=False)
    nama_mk = Column(Text, nullable=False)
    sks = Column(Integer, nullable=False)
    semester = Column(Integer, nullable=False)

    def to_dict(self):
        """Mengubah objek mata kuliah menjadi dictionary siap JSON.

        Returns:
            dict: Data mata kuliah dengan nama field yang ramah API.
        """
        return {
            "id": self.id,
            "kode_mk": self.kode_mk,
            "nama_mk": self.nama_mk,
            "sks": self.sks,
            "semester": self.semester,
        }

    def __repr__(self):
        """Menampilkan representasi singkat objek untuk debugging."""
        return (
            "<Matakuliah(id={0}, kode_mk='{1}', nama_mk='{2}')>"
            .format(self.id, self.kode_mk, self.nama_mk)
        )
