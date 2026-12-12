import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, useLocation, Link } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import FavDrawer from './components/FavDrawer.jsx'
import { AuthModal, OrdersModal } from './components/AccountModals.jsx'
import Toasts from './components/Toasts.jsx'
import Footer from './components/Footer.jsx'
import BackToTop from './components/BackToTop.jsx'
import Cursor from './components/Cursor.jsx'
import Preloader from './components/Preloader.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import AIAssistant from './components/AIAssistant.jsx'
import SpinWheel from './components/SpinWheel.jsx'
import PinModal from './components/PinModal.jsx'
import CompareBar from './components/CompareBar.jsx'
import SocialProof from './components/SocialProof.jsx'
import { useStore } from './context/StoreContext.jsx'
import Home from './pages/Home.jsx'

// Code splitting: heavier pages load on demand
const Shop = lazy(() => import('./pages/Shop.jsx'))
const BookPage = lazy(() => import('./pages/BookPage.jsx'))
const Checkout = lazy(() => import('./pages/Checkout.jsx'))
const Track = lazy(() => import('./pages/Track.jsx'))
const AdminDashboard = lazy(() => import('./pages/AdminDashboard.jsx'))

export default function App() {
  const loc = useLocation(), s = useStore()
  useEffect(() => { window.scrollTo({ top: 0 }) }, [loc.pathname])
  useEffect(() => {
    const bar = document.getElementById('progress')
    const on = () => { const h = document.documentElement; bar.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})` }
    window.addEventListener('scroll', on, { passive: true }); return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <>
      <Preloader />
      <a href="#main" className="skip-link">Skip to content</a>
      <div id="progress" className="progress-line" />
      <Navbar />
      <main id="main" key={loc.pathname} className="page">
        <ErrorBoundary>
          <Suspense fallback={<div className="container py-5"><div className="skeleton" /></div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/book/:id" element={<BookPage />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/track" element={<Track />} />
              <Route path="/track/:id" element={<Track />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="*" element={<div className="container empty py-5"><i className="bi bi-compass empty-ico" /><h2>Page not found</h2><Link className="btn btn-brand" to="/shop">Back to shop</Link></div>} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
      <CartDrawer /><FavDrawer /><AuthModal /><OrdersModal /><PinModal /><SpinWheel /><CompareBar />
      <button className="fab spin-fab" onClick={() => s.open('spin')} aria-label="Spin and win"><i className="bi bi-gift-fill" /></button>
      <SocialProof /><AIAssistant /><Toasts /><BackToTop /><Cursor />
    </>
  )
}