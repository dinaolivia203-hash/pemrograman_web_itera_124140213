import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import Icon from '../Icon/Icon'
import { useBooks } from '../../context/useBookContext'
import './Layout.css'

const navLinks = [
  { to: '/', label: 'Rak Saya', icon: 'home', end: true },
  { to: '/stats', label: 'Statistik', icon: 'chart' },
]

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { storageError } = useBooks()
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Lewati ke konten utama
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <Link
            aria-label="Rak Buku, kembali ke beranda"
            className="brand"
            onClick={closeMenu}
            to="/"
          >
            <span className="brand-mark" aria-hidden="true">
              <Icon name="book" size={23} />
            </span>
            <span className="brand-copy">
              <strong>Rak Buku</strong>
              <small>Pustaka pribadi</small>
            </span>
          </Link>

          <button
            aria-controls="main-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="nav-toggle"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
            type="button"
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
          </button>

          <nav
            aria-label="Navigasi utama"
            className={`main-nav ${menuOpen ? 'is-open' : ''}`}
            id="main-navigation"
          >
            {navLinks.map((link) => (
              <NavLink
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
                end={link.end}
                key={link.to}
                onClick={closeMenu}
                to={link.to}
              >
                <Icon name={link.icon} size={18} />
                {link.label}
              </NavLink>
            ))}
            <NavLink
              className={({ isActive }) => `nav-link nav-link--cta ${isActive ? 'is-active' : ''}`}
              onClick={closeMenu}
              to="/books/new"
            >
              <Icon name="plus" size={18} />
              Tambah Buku
            </NavLink>
          </nav>
        </div>
      </header>

      {storageError && (
        <div className="storage-warning" role="alert">
          <Icon name="warning" size={18} />
          Data tidak dapat disimpan ke localStorage. Periksa pengaturan penyimpanan browser.
        </div>
      )}

      <main className="main-content" id="main-content">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <Icon name="book" size={18} />
            <span>Rak Buku</span>
          </div>
          <p>Rawat koleksi, catat bacaan, dan susun daftar buruan berikutnya.</p>
          <p className="footer-meta">Dina Olivia · 124140213 · Pertemuan 3</p>
        </div>
      </footer>
    </div>
  )
}
