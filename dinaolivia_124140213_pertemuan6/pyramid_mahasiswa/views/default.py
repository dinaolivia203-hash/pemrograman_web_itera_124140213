"""View default sebagai halaman informasi API."""

from pyramid.view import view_config


@view_config(route_name="home", renderer="json")
def home(request):
    """GET / - Menampilkan informasi singkat dan daftar endpoint API."""
    return {
        "application": "Pyramid RESTful API Manajemen Mahasiswa & Matakuliah",
        "version": "1.0.0",
        "author": "Dina Olivia (124140213)",
        "endpoints": {
            "mahasiswa": {
                "list": "GET /api/mahasiswa",
                "detail": "GET /api/mahasiswa/{id}",
                "create": "POST /api/mahasiswa",
                "update": "PUT /api/mahasiswa/{id}",
                "delete": "DELETE /api/mahasiswa/{id}",
            },
            "matakuliah": {
                "list": "GET /api/matakuliah",
                "detail": "GET /api/matakuliah/{id}",
                "create": "POST /api/matakuliah",
                "update": "PUT /api/matakuliah/{id}",
                "delete": "DELETE /api/matakuliah/{id}",
            },
        },
    }
