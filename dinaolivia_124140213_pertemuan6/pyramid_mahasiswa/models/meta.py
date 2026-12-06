"""Konfigurasi dasar SQLAlchemy ORM.

Modul ini menyediakan ``Base`` yang menjadi induk seluruh model. Alembic
menggunakan ``Base.metadata`` sebagai target autogenerate.
"""

from sqlalchemy.orm import declarative_base

Base = declarative_base()
