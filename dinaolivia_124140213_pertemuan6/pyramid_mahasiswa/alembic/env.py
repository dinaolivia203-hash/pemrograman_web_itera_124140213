"""Konfigurasi runtime Alembic untuk aplikasi Pyramid.

URL database diambil dari ``development.ini`` (atau file INI yang ditunjuk
environment variable ``PYRAMID_INI``). Environment variable ``DATABASE_URL``
dapat digunakan untuk menimpa URL tersebut saat pengujian.
"""

import os
import sys
from configparser import ConfigParser
from logging.config import fileConfig
from pathlib import Path

from alembic import context
from sqlalchemy import engine_from_config, pool

PROJECT_ROOT = Path(__file__).resolve().parents[2]
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

from pyramid_mahasiswa.models import Base  # noqa: E402,F401
import pyramid_mahasiswa.models  # noqa: E402,F401

config = context.config

if config.config_file_name is not None:
    fileConfig(config.config_file_name)

target_metadata = Base.metadata


def _load_database_url():
    """Menentukan URL database dari ENV atau file INI Pyramid."""
    database_url = os.environ.get("DATABASE_URL")

    ini_path = os.environ.get(
        "PYRAMID_INI", str(PROJECT_ROOT / "development.ini")
    )
    if not database_url and os.path.exists(ini_path):
        parser = ConfigParser()
        parser.read(ini_path)
        database_url = parser.get(
            "app:main", "sqlalchemy.url", raw=True, fallback=None
        )

    if not database_url:
        database_url = config.get_main_option("sqlalchemy.url")

    return database_url


def run_migrations_offline():
    """Menjalankan migrasi dalam mode offline (menghasilkan SQL saja)."""
    url = _load_database_url()
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
        compare_type=True,
    )

    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online():
    """Menjalankan migrasi langsung ke database."""
    configuration = config.get_section(config.config_ini_section, {})
    configuration["sqlalchemy.url"] = _load_database_url().replace("%", "%%")

    connectable = engine_from_config(
        configuration,
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )

    with connectable.connect() as connection:
        context.configure(
            connection=connection,
            target_metadata=target_metadata,
            compare_type=True,
        )

        with context.begin_transaction():
            context.run_migrations()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
