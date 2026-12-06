"""View controller CRUD untuk data mata kuliah."""

from pyramid.httpexceptions import HTTPNotFound
from pyramid.view import view_config
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError

from pyramid_mahasiswa.models.matakuliah import Matakuliah
from pyramid_mahasiswa.views.helpers import (
    error_response,
    get_json_object,
    parse_positive_int,
    require_text,
    success_response,
)

TEXT_FIELDS = ("kode_mk", "nama_mk")
INTEGER_FIELDS = ("sks", "semester")


def _validate_payload(payload, partial=False):
    """Memvalidasi payload mata kuliah dan mengembalikan nilai bersihnya.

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

    for field in INTEGER_FIELDS:
        if field in payload:
            values[field] = parse_positive_int(payload[field], field)
        elif not partial:
            raise ValueError(f"Field '{field}' wajib diisi.")

    if partial and not values:
        raise ValueError("Tidak ada field yang dapat diperbarui.")

    return values


def _find_matakuliah(request, matakuliah_id):
    """Mengambil mata kuliah berdasarkan ID atau ``None``."""
    return request.dbsession.get(Matakuliah, int(matakuliah_id))


def _kode_is_used(request, kode_mk, exclude_id=None):
    """Memeriksa apakah kode mata kuliah sudah digunakan data lain."""
    query = select(Matakuliah).where(Matakuliah.kode_mk == kode_mk)
    if exclude_id is not None:
        query = query.where(Matakuliah.id != exclude_id)
    return request.dbsession.execute(query).scalar_one_or_none()


@view_config(route_name="matakuliah_list", renderer="json")
def matakuliah_list(request):
    """GET /api/matakuliah - Menampilkan seluruh data mata kuliah."""
    items = request.dbsession.execute(
        select(Matakuliah).order_by(Matakuliah.id)
    ).scalars().all()

    return {
        "status": "success",
        "total": len(items),
        "data": [item.to_dict() for item in items],
    }


@view_config(route_name="matakuliah_detail", renderer="json")
def matakuliah_detail(request):
    """GET /api/matakuliah/{id} - Menampilkan detail mata kuliah."""
    matakuliah = _find_matakuliah(request, request.matchdict["id"])
    if matakuliah is None:
        return HTTPNotFound(
            json_body={
                "status": "error",
                "message": "Data mata kuliah tidak ditemukan.",
            }
        )

    return {
        "status": "success",
        "data": matakuliah.to_dict(),
    }


@view_config(route_name="matakuliah_create", renderer="json")
def matakuliah_create(request):
    """POST /api/matakuliah - Menambahkan data mata kuliah baru."""
    try:
        payload = get_json_object(request)
        values = _validate_payload(payload)
    except ValueError as error:
        return error_response(str(error), 400)

    if _kode_is_used(request, values["kode_mk"]) is not None:
        return error_response("Kode mata kuliah sudah terdaftar.", 400)

    matakuliah = Matakuliah(**values)
    request.dbsession.add(matakuliah)

    try:
        request.dbsession.flush()
    except IntegrityError:
        request.dbsession.rollback()
        return error_response("Kode mata kuliah sudah terdaftar.", 400)

    return success_response(
        {
            "status": "success",
            "message": "Data mata kuliah berhasil ditambahkan.",
            "data": matakuliah.to_dict(),
        }
    )


@view_config(route_name="matakuliah_update", renderer="json")
def matakuliah_update(request):
    """PUT /api/matakuliah/{id} - Memperbarui data mata kuliah."""
    matakuliah = _find_matakuliah(request, request.matchdict["id"])
    if matakuliah is None:
        return HTTPNotFound(
            json_body={
                "status": "error",
                "message": "Data mata kuliah tidak ditemukan.",
            }
        )

    try:
        payload = get_json_object(request)
        values = _validate_payload(payload, partial=True)
    except ValueError as error:
        return error_response(str(error), 400)

    new_kode = values.get("kode_mk", matakuliah.kode_mk)
    if (
        _kode_is_used(
            request, new_kode, exclude_id=matakuliah.id
        )
        is not None
    ):
        return error_response("Kode mata kuliah sudah terdaftar.", 400)

    for field, value in values.items():
        setattr(matakuliah, field, value)

    try:
        request.dbsession.flush()
    except IntegrityError:
        request.dbsession.rollback()
        return error_response("Kode mata kuliah sudah terdaftar.", 400)

    return {
        "status": "success",
        "message": "Data mata kuliah berhasil diperbarui.",
        "data": matakuliah.to_dict(),
    }


@view_config(route_name="matakuliah_delete", renderer="json")
def matakuliah_delete(request):
    """DELETE /api/matakuliah/{id} - Menghapus data mata kuliah."""
    matakuliah = _find_matakuliah(request, request.matchdict["id"])
    if matakuliah is None:
        return HTTPNotFound(
            json_body={
                "status": "error",
                "message": "Data mata kuliah tidak ditemukan.",
            }
        )

    request.dbsession.delete(matakuliah)
    request.dbsession.flush()

    return {
        "status": "success",
        "message": "Data mata kuliah berhasil dihapus.",
    }
