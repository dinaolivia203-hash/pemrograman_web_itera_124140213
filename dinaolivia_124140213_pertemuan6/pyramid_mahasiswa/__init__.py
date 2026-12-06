"""Titik masuk utama aplikasi Pyramid RESTful API.

Aplikasi menyediakan CRUD data mahasiswa dan mata kuliah. Koneksi database
diambil dari ``sqlalchemy.url`` pada file INI, tetapi dapat ditimpa dengan
environment variable ``DATABASE_URL`` agar mudah diuji di lingkungan lain.
"""

import os

from pyramid.config import Configurator
from sqlalchemy import engine_from_config
from sqlalchemy.orm import sessionmaker
from zope.sqlalchemy import register as register_session


def get_tm_session(session_factory, transaction_manager):
    """Membuat session SQLAlchemy yang terikat pada transaksi Pyramid.

    Args:
        session_factory: Factory ``sessionmaker`` milik aplikasi.
        transaction_manager: Transaction manager dari ``pyramid_tm``.

    Returns:
        sqlalchemy.orm.Session: Session yang otomatis commit/rollback.
    """
    dbsession = session_factory()
    register_session(dbsession, transaction_manager=transaction_manager)
    return dbsession


def main(global_config, **settings):
    """Membangun dan mengembalikan aplikasi Pyramid (WSGI)."""
    settings = dict(settings or {})

    database_url = os.environ.get("DATABASE_URL")
    if database_url:
        settings["sqlalchemy.url"] = database_url

    config = Configurator(settings=settings)
    config.include("pyramid_tm")

    engine = engine_from_config(
        settings,
        prefix="sqlalchemy.",
        pool_pre_ping=True,
    )
    session_factory = sessionmaker(bind=engine)
    config.registry["dbsession_factory"] = session_factory

    def dbsession(request):
        return get_tm_session(session_factory, request.tm)

    config.add_request_method(dbsession, "dbsession", reify=True)

    config.include(".routes")
    config.scan(".views")

    return config.make_wsgi_app()
