"""Metadata dan dependensi paket pyramid_mahasiswa."""

from setuptools import find_packages, setup

requires = [
    "pyramid>=2.0",
    "pyramid_tm>=2.6",
    "SQLAlchemy>=2.0",
    "alembic>=1.13",
    "zope.sqlalchemy>=3.1",
    "pg8000>=1.30",
    "waitress>=3.0",
]

setup(
    name="pyramid_mahasiswa",
    version="1.0.0",
    description=(
        "RESTful API manajemen mahasiswa dan mata kuliah berbasis Pyramid"
    ),
    author="Dina Olivia",
    author_email="124140213@student.itera.ac.id",
    packages=find_packages(),
    include_package_data=True,
    zip_safe=False,
    install_requires=requires,
    entry_points={
        "paste.app_factory": [
            "main = pyramid_mahasiswa:main",
        ],
    },
)
