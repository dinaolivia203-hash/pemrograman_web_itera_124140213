"""Fungsi bantu untuk parsing request dan pembentukan response JSON."""

from webob import Response


def error_response(message, status=400):
    """Membuat response error JSON dengan status HTTP tertentu.

    Args:
        message: Pesan kesalahan yang dapat dibaca pengguna API.
        status: Kode status HTTP, default ``400``.

    Returns:
        webob.Response: Response JSON berisi ``status`` dan ``message``.
    """
    response = Response(status=status)
    response.json_body = {
        "status": "error",
        "message": message,
    }
    return response


def success_response(payload, status=200):
    """Membuat response sukses JSON dengan status HTTP tertentu.

    Args:
        payload: Dictionary yang akan dikirim sebagai body JSON.
        status: Kode status HTTP, default ``200``.

    Returns:
        webob.Response: Response JSON berisi data yang diminta.
    """
    response = Response(status=status)
    response.json_body = payload
    return response


def get_json_object(request):
    """Mengambil body request dan memastikan bentuknya objek JSON.

    Args:
        request: Objek request Pyramid.

    Returns:
        dict: Isi body request.

    Raises:
        ValueError: Jika body bukan JSON valid atau bukan objek.
    """
    try:
        payload = request.json_body
    except (TypeError, ValueError) as error:
        raise ValueError(
            "Body request harus berupa JSON yang valid."
        ) from error

    if not isinstance(payload, dict):
        raise ValueError("Body JSON harus berupa objek (key-value).")

    return payload


def require_text(payload, field):
    """Mengambil field teks wajib dari payload.

    Args:
        payload: Dictionary body request.
        field: Nama field yang divalidasi.

    Returns:
        str: Nilai teks yang sudah di-strip.

    Raises:
        ValueError: Jika field tidak ada, bukan teks, atau kosong.
    """
    if field not in payload:
        raise ValueError(f"Field '{field}' wajib diisi.")

    value = payload[field]
    if not isinstance(value, str):
        raise ValueError(f"Field '{field}' harus berupa teks.")

    value = value.strip()
    if not value:
        raise ValueError(f"Field '{field}' tidak boleh kosong.")

    return value


def parse_positive_int(value, field):
    """Mengubah dan memvalidasi nilai menjadi bilangan bulat positif.

    Nilai string berisi angka tetap diterima agar API mudah digunakan dari
    form HTML. Nilai nol, negatif, boolean, dan teks non-angka ditolak.

    Args:
        value: Nilai mentah dari body request.
        field: Nama field untuk pesan kesalahan.

    Returns:
        int: Bilangan bulat lebih besar dari nol.

    Raises:
        ValueError: Jika nilai tidak valid.
    """
    if isinstance(value, bool):
        raise ValueError(f"Field '{field}' harus berupa bilangan bulat.")

    if isinstance(value, str):
        value = value.strip()
        if not value.isdigit():
            raise ValueError(
                f"Field '{field}' harus berupa bilangan bulat positif."
            )
        value = int(value)

    if not isinstance(value, int):
        raise ValueError(f"Field '{field}' harus berupa bilangan bulat.")

    if value <= 0:
        raise ValueError(f"Field '{field}' harus lebih besar dari nol.")

    return value
