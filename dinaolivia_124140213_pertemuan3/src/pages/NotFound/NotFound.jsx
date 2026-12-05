import { Link } from 'react-router-dom'
import Icon from '../../components/Icon/Icon'
import './NotFound.css'

export default function NotFound() {
  return (
    <section className="container not-found">
      <div className="not-found__mark" aria-hidden="true">
        <span>404</span>
        <Icon name="book" size={40} />
      </div>
      <p className="eyebrow">Halaman tidak ditemukan</p>
      <h1>Sepertinya halaman ini tidak ada di rak.</h1>
      <p>
        Alamat yang kamu buka mungkin salah ketik, sudah dipindahkan, atau memang belum tersedia.
      </p>
      <Link className="button button--primary" to="/">
        <Icon name="arrowLeft" size={17} />
        Kembali ke rak buku
      </Link>
    </section>
  )
}
