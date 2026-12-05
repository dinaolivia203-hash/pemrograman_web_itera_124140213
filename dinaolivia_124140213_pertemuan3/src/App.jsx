import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import BookProvider from './context/BookContext'
import BookFormPage from './pages/BookFormPage/BookFormPage'
import Home from './pages/Home/Home'
import NotFound from './pages/NotFound/NotFound'
import Stats from './pages/Stats/Stats'
import './App.css'

function ScrollToTop() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  return null
}

export default function App() {
  return (
    <BookProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="stats" element={<Stats />} />
            <Route path="books/new" element={<BookFormPage />} />
            <Route path="books/:bookId/edit" element={<BookFormPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </BookProvider>
  )
}
