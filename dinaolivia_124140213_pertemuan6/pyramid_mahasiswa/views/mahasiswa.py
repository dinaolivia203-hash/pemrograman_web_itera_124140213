"""View controller CRUD untuk data mahasiswa."""

from pyramid.httpexceptions import HTTPNotFound
from pyramid.view import view_config
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError

from pyramid_mahasiswa.models.mahasiswa import Mahasiswa
from pyramid_mahasiswa.views.helpers import (
    error_response,
    get_json_object,
    parse_positive_int,
    require_text,
    success_response,
)

TEXT_FIELDS = ("nama", "nim", "jurusan")


def _validate_payload(payload, partial=False):
    """Memvalidasi payload mahasiswa dan mengembalikan nilai bersihnya.

    Args:
        payload: Dictionary body request.
        partial: Jika ``True``, hanya field yang dikirim yang divalidasi.

    Returns:
        dict: Field yang sudah divalidasi.

    Raises:
        ValueError: Jika ada field wajib yang hilang atau tidak valid.
    """
    values = {}

    for field in TEXT_FIELDS:
        if field in payload:
            values[field] = require_text(payload, field)
        elif not partial:
            raise ValueError(f"Field '{field}' wajib diisi.")

    if "angkatan" in payload:
        values["angkatan"] = parse_positive_int(
            payload["angkatan"], "angkatan"
        )
    elif not partial:
        raise ValueError("Field 'angkatan' wajib diisi.")

    if partial and not values:
        raise ValueError("Tidak ada field yang dapat diperbarui.")

    return values


def _find_mahasiswa(request, mahasiswa_id):
    """Mengambil mahasiswa berdasarkan ID atau ``None``."""
    return request.dbsession.get(Mahasiswa, int(mahasiswa_id))


def _nim_is_used(request, nim, exclude_id=None):
    """Memeriksa apakah NIM sudah digunakan mahasiswa lain."""
    query = select(Mahasiswa).where(Mahasiswa.nim == nim)
    if exclude_id is not None:
        query = query.where(Mahasiswa.id != exclude_id)
    return request.dbsession.execute(query).scalar_one_or_none()


@view_config(route_name="mahasiswa_list", renderer="json")
def mahasiswa_list(request):
    """GET /api/mahasiswa - Menampilkan seluruh data mahasiswa."""
    items = request.dbsession.execute(
        select(Mahasiswa).order_by(Mahasiswa.id)
    ).scalars().all()

    return {
        "status": "success",
        "total": len(items),
        "data": [item.to_dict() for item in items],
    }


@view_config(route_name="mahasiswa_detail", renderer="json")
def mahasiswa_detail(request):
    """GET /api/mahasiswa/{id} - Menampilkan detail mahasiswa."""
    mahasiswa = _find_mahasiswa(request, request.matchdict["id"])
    if mahasiswa is None:
        return HTTPNotFound(
            json_body={
                "status": "error",
                "message": "Data mahasiswa tidak ditemukan.",
            }
        )

    return {
        "status": "success",
        "data": mahasiswa.to_dict(),
    }


@view_config(route_name="mahasiswa_create", renderer="json")
def mahasiswa_create(request):
    """POST /api/mahasiswa - Menambahkan data mahasiswa baru."""
    try:
        payload = get_json_object(request)
        values = _validate_payload(payload)
    except ValueError as error:
        return error_response(str(error), 400)

    if _nim_is_used(request, values["nim"]) is not None:
        return error_response("NIM sudah terdaftar.", 400)

    mahasiswa = Mahasiswa(**values)
    request.dbsession.add(mahasiswa)

    try:
        request.dbsession.flush()
    except IntegrityError:
        request.dbsession.rollback()
        return error_response("NIM sudah terdaftar.", 400)

    return success_response(
        {
            "status": "success",
            "message": "Data mahasiswa berhasil ditambahkan.",
            "data": mahasiswa.to_dict(),
        }
    )


@view_config(route_name="mahasiswa_update", renderer="json")
def mahasiswa_update(request):
    """PUT /api/mahasiswa/{id} - Memperbarui data mahasiswa."""
    mahasiswa = _find_mahasiswa(request, request.matchdict["id"])
    if mahasiswa is None:
        return HTTPNotFound(
            json_body={
                "status": "error",
                "message": "Data mahasiswa tidak ditemukan.",
            }
        )

    try:
        payload = get_json_object(request)
        values = _validate_payload(payload, partial=True)
    except ValueError as error:
        return error_response(str(error), 400)

    new_nim = values.get("nim", mahasiswa.nim)
    if _nim_is_used(request, new_nim, exclude_id=mahasiswa.id) is not None:
        return error_response("NIM sudah terdaftar.", 400)

    for field, value in values.items():
        setattr(mahasiswa, field, value)

    try:
        request.dbsession.flush()
    except IntegrityError:
        request.dbsession.rollback()
        return error_response("NIM sudah terdaftar.", 400)

    return {
        "status": "success",
        "message": "Data mahasiswa berhasil diperbarui.",
        "data": mahasiswa.to_dict(),
    }


@view_config(route_name="mahasiswa_delete", renderer="json")
def mahasiswa_delete(request):
    """DELETE /api/mahasiswa/{id} - Menghapus data mahasiswa."""
    mahasiswa = _find_mahasiswa(request, request.matchdict["id"])
    if mahasiswa is None:
        return HTTPNotFound(
            json_body={
                "status": "error",
                "message": "Data mahasiswa tidak ditemukan.",
            }
        )

    request.dbsession.delete(mahasiswa)
    request.dbsession.flush()

    return {
        "status": "success",
        "message": "Data mahasiswa berhasil dihapus.",
    }
