import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Modal } from 'react-bootstrap'
import { useStore } from '../context/StoreContext.jsx'
import { inr } from '../data/books.js'

const ADMIN_EMAILS = ['admin@bookbloom.com']
const CUSTOMERS_STORAGE_KEY = 'bookbloom_logged_customers'

function recordCustomerLogin(userObj) {
  if (userObj.role === 'admin') return
  try {
    const existing = JSON.parse(localStorage.getItem(CUSTOMERS_STORAGE_KEY) || '[]')
    const now = new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short'
    })
    const idx = existing.findIndex((c) => c.email === userObj.email)
    if (idx >= 0) {
      existing[idx] = {
        ...existing[idx],
        name: userObj.name || existing[idx].name,
        lastLogin: now,
        loginCount: (existing[idx].loginCount || 1) + 1
      }
    } else {
      existing.unshift({
        name: userObj.name,
        email: userObj.email,
        phone: userObj.phone || '+91 98765 43210',
        city: userObj.city || 'Hyderabad',
        lastLogin: now,
        loginCount: 1
      })
    }
    localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify(existing))
  } catch {
    // ignore storage quota errors
  }
}

export function openAuthModal() {
  window.dispatchEvent(new CustomEvent('bookbloom:open-auth'))
}

export function AuthModal() {
  const store = useStore()
  const navigate = useNavigate()

  const contextOpen = Boolean(store?.ui?.auth || store?.modal === 'auth' || store?.authOpen)
  const [eventOpen, setEventOpen] = useState(false)
  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [hidePassword, setHidePassword] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const onOpen = () => {
      setError('')
      setEventOpen(true)
    }
    window.addEventListener('bookbloom:open-auth', onOpen)
    return () => window.removeEventListener('bookbloom:open-auth', onOpen)
  }, [])

  const isOpen = contextOpen || eventOpen

  const closeModal = () => {
    setError('')
    setEventOpen(false)
    if (typeof store?.close === 'function') {
      store.close()
    }
    if (typeof store?.open === 'function') {
      store.open('auth', false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const cleanEmail = email.trim().toLowerCase()
    if (!cleanEmail || !password.trim()) {
      setError('Please enter both your email and password.')
      return
    }

    const isAdmin =
      ADMIN_EMAILS.includes(cleanEmail) || cleanEmail.endsWith('@admin.bookbloom.com')

    const userObj = {
      name:
        mode === 'signup' && name.trim()
          ? name.trim()
          : isAdmin
          ? 'Bookbloom Admin'
          : cleanEmail.split('@')[0],
      email: cleanEmail,
      role: isAdmin ? 'admin' : 'user'
    }

    if (typeof store?.signIn === 'function') {
      store.signIn(userObj)
    } else if (typeof store?.login === 'function') {
      store.login(userObj)
    } else if (typeof store?.setUser === 'function') {
      store.setUser(userObj)
    }

    localStorage.setItem('bookbloom_user', JSON.stringify(userObj))
    window.dispatchEvent(new CustomEvent('bookbloom:user-updated', { detail: userObj }))
    recordCustomerLogin(userObj)

    closeModal()
    if (isAdmin) {
      navigate('/admin')
    }
  }

  return (
    <Modal
      show={isOpen}
      onHide={closeModal}
      centered
      backdrop="static"
      contentClassName="wb-auth-modal"
    >
      <div className="wb-auth-card">
        <button
          type="button"
          className="wb-auth-close"
          onClick={closeModal}
          aria-label="Close"
        >
          <i className="bi bi-x-lg" />
        </button>

        <h2 className="wb-auth-title">
          {mode === 'login' ? 'Welcome back' : 'Create account'}
        </h2>
        <p className="wb-auth-sub">
          {mode === 'login'
            ? 'Sign in with your customer or admin account.'
            : 'Create a customer account to start shopping.'}
        </p>

        {error && <div className="wb-auth-error">{error}</div>}

        <form onSubmit={handleSubmit} className="wb-auth-form">
          {mode === 'signup' && (
            <div className="wb-auth-field">
              <label htmlFor="wb-auth-name">Full name</label>
              <input
                id="wb-auth-name"
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}

          <div className="wb-auth-field">
            <label htmlFor="wb-auth-email">Email</label>
            <input
              id="wb-auth-email"
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="wb-auth-field">
            <label htmlFor="wb-auth-pass">Password</label>
            <div className="wb-auth-pass-group">
              <input
                id="wb-auth-pass"
                type={hidePassword ? 'password' : 'text'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="wb-auth-toggle"
                onClick={() => setHidePassword((prev) => !prev)}
              >
                {hidePassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <button type="submit" className="wb-auth-submit">
            {mode === 'login' ? 'Log in' : 'Create account'}
          </button>
        </form>

        <p className="wb-auth-footer">
          {mode === 'login' ? (
            <>
              New here?{' '}
              <button
                type="button"
                className="wb-auth-link"
                onClick={() => {
                  setMode('signup')
                  setError('')
                }}
              >
                Create an account
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button
                type="button"
                className="wb-auth-link"
                onClick={() => {
                  setMode('login')
                  setError('')
                }}
              >
                Log in
              </button>
            </>
          )}
        </p>
      </div>
    </Modal>
  )
}

export function OrdersModal() {
  const store = useStore()
  const isOpen = Boolean(store?.ui?.orders || store?.modal === 'orders')
  const orders = Array.isArray(store?.orders) ? store.orders : []

  const closeModal = () => {
    if (typeof store?.close === 'function') store.close()
    if (typeof store?.open === 'function') store.open('orders', false)
  }

  return (
    <Modal show={isOpen} onHide={closeModal} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Your Orders</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {orders.length === 0 ? (
          <p className="text-body-secondary mb-0">No orders placed yet.</p>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Date</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o, i) => (
                  <tr key={o.id || i}>
                    <td className="fw-bold">{o.id || `ORD-${9100 + i}`}</td>
                    <td>{o.date || 'Today'}</td>
                    <td>{inr(o.total || 0)}</td>
                    <td>
                      <span className="badge bg-success">{o.status || 'Processing'}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Modal.Body>
    </Modal>
  )
}