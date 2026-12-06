"""Konfigurasi URL dispatch untuk seluruh endpoint aplikasi."""

RECORD_ID = r"{id:\d+}"


def includeme(config):
    """Mendaftarkan route aplikasi ke Configurator Pyramid.

    Setiap operasi CRUD memiliki route sendiri dengan predikat
    ``request_method`` agar method HTTP yang tidak sesuai tidak masuk ke
    view yang salah.
    """
    config.add_route("home", "/")

    # ------------------------------------------------------------------
    # Endpoint Mahasiswa
    # ------------------------------------------------------------------
    config.add_route(
        "mahasiswa_list",
        "/api/mahasiswa",
        request_method="GET",
    )
    config.add_route(
        "mahasiswa_create",
        "/api/mahasiswa",
        request_method="POST",
    )
    config.add_route(
        "mahasiswa_detail",
        "/api/mahasiswa/" + RECORD_ID,
        request_method="GET",
    )
    config.add_route(
        "mahasiswa_update",
        "/api/mahasiswa/" + RECORD_ID,
        request_method="PUT",
    )
    config.add_route(
        "mahasiswa_delete",
        "/api/mahasiswa/" + RECORD_ID,
        request_method="DELETE",
    )

    # ------------------------------------------------------------------
    # Endpoint Matakuliah
    # ------------------------------------------------------------------
    config.add_route(
        "matakuliah_list",
        "/api/matakuliah",
        request_method="GET",
    )
    config.add_route(
        "matakuliah_create",
        "/api/matakuliah",
        request_method="POST",
    )
    config.add_route(
        "matakuliah_detail",
        "/api/matakuliah/" + RECORD_ID,
        request_method="GET",
    )
    config.add_route(
        "matakuliah_update",
        "/api/matakuliah/" + RECORD_ID,
        request_method="PUT",
    )
    config.add_route(
        "matakuliah_delete",
        "/api/matakuliah/" + RECORD_ID,
        request_method="DELETE",
    )
