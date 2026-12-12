import { useEffect, useMemo, useState } from 'react'
import { Navigate, Link, useNavigate } from 'react-router-dom'
import * as BooksModule from '../data/books.js'
import { inr } from '../data/books.js'
import { useStore } from '../context/StoreContext.jsx'

const CUSTOMERS_STORAGE_KEY = 'bookbloom_logged_customers'
const STOCK_STORAGE_KEY = 'bookbloom_admin_inventory'
const ORDERS_STORAGE_KEY = 'bookbloom_admin_orders'

const SEED_ORDERS = [
  {
    id: 'ORD-9041',
    customerName: 'Ananya Sharma',
    customerEmail: 'ananya.sharma@gmail.com',
    phone: '+91 98490 11234',
    city: 'Hyderabad',
    items: ['Atomic Habits', 'The Psychology of Money'],
    total: 848,
    status: 'Delivered',
    date: '2026-12-10',
    cancelReason: ''
  },
  {
    id: 'ORD-9042',
    customerName: 'Rohan Verma',
    customerEmail: 'rohan.verma@gmail.com',
    phone: '+91 91234 55678',
    city: 'Vijayawada',
    items: ["Harry Potter and the Sorcerer's Stone"],
    total: 399,
    status: 'Cancelled',
    date: '2026-12-11',
    cancelReason: 'Ordered wrong edition by mistake'
  },
  {
    id: 'ORD-9043',
    customerName: 'Priya Nair',
    customerEmail: 'priya.nair@gmail.com',
    phone: '+91 99887 77665',
    city: 'Bengaluru',
    items: ['Project Hail Mary', '1984'],
    total: 688,
    status: 'Processing',
    date: '2026-12-12',
    cancelReason: ''
  }
]

const SEED_CUSTOMERS = [
  {
    name: 'Ananya Sharma',
    email: 'ananya.sharma@gmail.com',
    phone: '+91 98490 11234',
    city: 'Hyderabad',
    lastLogin: '11 Dec 2026, 08:15 pm',
    loginCount: 4
  },
  {
    name: 'Rohan Verma',
    email: 'rohan.verma@gmail.com',
    phone: '+91 91234 55678',
    city: 'Vijayawada',
    lastLogin: '11 Dec 2026, 10:40 pm',
    loginCount: 2
  },
  {
    name: 'Priya Nair',
    email: 'priya.nair@gmail.com',
    phone: '+91 99887 77665',
    city: 'Bengaluru',
    lastLogin: '12 Dec 2026, 12:05 am',
    loginCount: 5
  }
]

function getInitialBooks() {
  const rawList = Array.isArray(BooksModule.BOOKS)
    ? BooksModule.BOOKS
    : Array.isArray(BooksModule.books)
    ? BooksModule.books
    : Array.isArray(BooksModule.default)
    ? BooksModule.default
    : []

  return rawList.map((b, idx) => ({
    id: b.id ?? `book-${idx + 1}`,
    title: b.title || `Book ${idx + 1}`,
    author: b.author || 'Unknown Author',
    genre: b.genre || 'General',
    price: Number(b.price ?? 299),
    stock: Number(b.stock ?? 10)
  }))
}

export default function AdminDashboard() {
  const store = useStore()
  const navigate = useNavigate()

  const savedUser = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem('bookbloom_user') || 'null')
    } catch {
      return null
    }
  }, [])

  const user = store?.user || savedUser
  const storeOrders = Array.isArray(store?.orders) ? store.orders : []

  const [tab, setTab] = useState('orders')
  const [orderFilter, setOrderFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [stockSearch, setStockSearch] = useState('')
  const [stockFilter, setStockFilter] = useState('All')
  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
    genre: 'Fiction',
    price: 299,
    stock: 10
  })

  const [managedOrders, setManagedOrders] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY) || 'null')
      if (Array.isArray(saved) && saved.length > 0) return saved
    } catch {
      // fallback
    }
    const mappedLive = storeOrders.map((o, idx) => ({
      id: o.id || `ORD-${9100 + idx}`,
      customerName: o.name || o.customer?.name || 'Store Customer',
      customerEmail: o.customer?.email || 'customer@bookbloom.com',
      phone: o.customer?.phone || '+91 90000 00000',
      city: o.city || o.customer?.city || 'India',
      items: Array.isArray(o.items) ? o.items.map((i) => i.title || i.name) : ['Book Order'],
      total: Number(o.total || 0),
      status: o.status || 'Processing',
      date: o.date || new Date().toISOString().slice(0, 10),
      cancelReason: o.cancelReason || ''
    }))
    return [...mappedLive, ...SEED_ORDERS]
  })

  const [inventory, setInventory] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STOCK_STORAGE_KEY) || 'null')
      if (Array.isArray(saved) && saved.length > 0) return saved
    } catch {
      // fallback
    }
    return getInitialBooks()
  })

  const [loggedCustomers] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(CUSTOMERS_STORAGE_KEY) || '[]')
      const merged = [...saved]
      SEED_CUSTOMERS.forEach((sc) => {
        if (!merged.some((m) => m.email === sc.email)) merged.push(sc)
      })
      return merged
    } catch {
      return SEED_CUSTOMERS
    }
  })

  useEffect(() => {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(managedOrders))
  }, [managedOrders])

  useEffect(() => {
    localStorage.setItem(STOCK_STORAGE_KEY, JSON.stringify(inventory))
  }, [inventory])

  if (!user || user.role !== 'admin') {
    return <Navigate to="/" replace />
  }

  const handleLogout = () => {
    if (typeof store?.signOut === 'function') {
      store.signOut()
    } else if (typeof store?.logout === 'function') {
      store.logout()
    } else if (typeof store?.setUser === 'function') {
      store.setUser(null)
    }
    localStorage.removeItem('bookbloom_user')
    navigate('/')
  }

  const updateOrderStatus = (orderId, nextStatus) => {
    setManagedOrders((prev) =>
      prev.map((ord) =>
        ord.id === orderId
          ? {
              ...ord,
              status: nextStatus,
              cancelReason:
                nextStatus === 'Cancelled' && !ord.cancelReason
                  ? 'Cancelled by Admin'
                  : nextStatus !== 'Cancelled'
                  ? ''
                  : ord.cancelReason
            }
          : ord
      )
    )
  }

  const adjustStock = (bookId, delta) => {
    setInventory((prev) =>
      prev.map((item) =>
        item.id === bookId
          ? { ...item, stock: Math.max(0, Number(item.stock) + delta) }
          : item
      )
    )
  }

  const setExactStock = (bookId, value) => {
    const parsed = Math.max(0, parseInt(value, 10) || 0)
    setInventory((prev) =>
      prev.map((item) => (item.id === bookId ? { ...item, stock: parsed } : item))
    )
  }

  const handleAddBook = (e) => {
    e.preventDefault()
    if (!newBook.title.trim() || !newBook.author.trim()) return
    const created = {
      id: `custom-${Date.now()}`,
      title: newBook.title.trim(),
      author: newBook.author.trim(),
      genre: newBook.genre,
      price: Math.max(1, Number(newBook.price) || 199),
      stock: Math.max(0, Number(newBook.stock) || 0)
    }
    setInventory((prev) => [created, ...prev])
    setNewBook({ title: '', author: '', genre: 'Fiction', price: 299, stock: 10 })
  }

  const stats = useMemo(() => {
    const activeOrders = managedOrders.filter((o) => o.status !== 'Cancelled')
    const cancelledOrders = managedOrders.filter((o) => o.status === 'Cancelled')
    const revenue = activeOrders.reduce((sum, o) => sum + o.total, 0)
    const lowStockCount = inventory.filter((b) => b.stock < 6).length
    return {
      totalOrders: managedOrders.length,
      cancelledCount: cancelledOrders.length,
      revenue,
      customerCount: loggedCustomers.length,
      lowStockCount
    }
  }, [managedOrders, inventory, loggedCustomers])

  const customerRows = useMemo(() => {
    return loggedCustomers.map((cust) => {
      const custOrders = managedOrders.filter((o) => o.customerEmail === cust.email)
      const cancellations = custOrders.filter((o) => o.status === 'Cancelled').length
      const spent = custOrders
        .filter((o) => o.status !== 'Cancelled')
        .reduce((sum, o) => sum + o.total, 0)
      return {
        ...cust,
        orderCount: custOrders.length,
        cancellations,
        spent
      }
    })
  }, [loggedCustomers, managedOrders])

  const filteredOrders = managedOrders.filter((o) => {
    const matchesTab =
      orderFilter === 'All' ||
      (orderFilter === 'Cancelled' && o.status === 'Cancelled') ||
      (orderFilter === 'Active' && o.status !== 'Cancelled')
    const q = search.trim().toLowerCase()
    const matchesQuery =
      !q ||
      o.id.toLowerCase().includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      o.customerEmail.toLowerCase().includes(q)
    return matchesTab && matchesQuery
  })

  const filteredStock = inventory.filter((b) => {
    const matchesStatus =
      stockFilter === 'All' ||
      (stockFilter === 'Low' && b.stock > 0 && b.stock < 6) ||
      (stockFilter === 'Out' && b.stock === 0)
    const q = stockSearch.trim().toLowerCase()
    const matchesQuery =
      !q ||
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.genre.toLowerCase().includes(q)
    return matchesStatus && matchesQuery
  })

  return (
    <div className="page py-4">
      <div className="container">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
          <div>
            <span className="pill-note mb-2">Admin Control Panel</span>
            <h1 className="page-title mb-0">Bookbloom Operations</h1>
            <small className="text-body-secondary">Signed in as {user.email}</small>
          </div>
          <div className="d-flex gap-2">
            <Link to="/shop" className="btn btn-ghost">View Storefront</Link>
            <button type="button" className="btn btn-brand" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>

        <div className="row g-3 mb-4">
          <div className="col-6 col-md-4 col-lg">
            <div className="form-card h-100">
              <small className="text-body-secondary d-block">Net Revenue</small>
              <h3 className="mb-0 mt-1">{inr(stats.revenue)}</h3>
            </div>
          </div>
          <div className="col-6 col-md-4 col-lg">
            <div className="form-card h-100">
              <small className="text-body-secondary d-block">Total Orders</small>
              <h3 className="mb-0 mt-1">{stats.totalOrders}</h3>
            </div>
          </div>
          <div className="col-6 col-md-4 col-lg">
            <div className="form-card h-100">
              <small className="text-body-secondary d-block">Cancellations</small>
              <h3 className="mb-0 mt-1 text-danger">{stats.cancelledCount}</h3>
            </div>
          </div>
          <div className="col-6 col-md-6 col-lg">
            <div className="form-card h-100">
              <small className="text-body-secondary d-block">Logged-in Customers</small>
              <h3 className="mb-0 mt-1">{stats.customerCount}</h3>
            </div>
          </div>
          <div className="col-12 col-md-6 col-lg">
            <div className="form-card h-100">
              <small className="text-body-secondary d-block">Low / Out of Stock</small>
              <h3 className="mb-0 mt-1 text-warning">{stats.lowStockCount}</h3>
            </div>
          </div>
        </div>

        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <div className="nav nav-pills book-tabs">
            <button
              type="button"
              className={`nav-link ${tab === 'orders' ? 'active' : ''}`}
              onClick={() => setTab('orders')}
            >
              Orders &amp; Cancellations ({managedOrders.length})
            </button>
            <button
              type="button"
              className={`nav-link ${tab === 'customers' ? 'active' : ''}`}
              onClick={() => setTab('customers')}
            >
              Logged-in Customers ({customerRows.length})
            </button>
            <button
              type="button"
              className={`nav-link ${tab === 'inventory' ? 'active' : ''}`}
              onClick={() => setTab('inventory')}
            >
              Stock Management ({inventory.length})
            </button>
          </div>

          {tab === 'orders' && (
            <div className="d-flex gap-2 flex-wrap">
              <select
                className="form-select form-select-sm"
                style={{ width: 'auto' }}
                value={orderFilter}
                onChange={(e) => setOrderFilter(e.target.value)}
              >
                <option value="All">All Orders</option>
                <option value="Active">Active Orders</option>
                <option value="Cancelled">Cancelled Only</option>
              </select>
              <input
                type="search"
                className="form-control form-control-sm"
                placeholder="Search order ID or customer..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          )}

          {tab === 'inventory' && (
            <div className="d-flex gap-2 flex-wrap">
              <select
                className="form-select form-select-sm"
                style={{ width: 'auto' }}
                value={stockFilter}
                onChange={(e) => setStockFilter(e.target.value)}
              >
                <option value="All">All Books</option>
                <option value="Low">Low Stock (&lt; 6)</option>
                <option value="Out">Out of Stock (0)</option>
              </select>
              <input
                type="search"
                className="form-control form-control-sm"
                placeholder="Search title, author, genre..."
                value={stockSearch}
                onChange={(e) => setStockSearch(e.target.value)}
              />
            </div>
          )}
        </div>

        {tab === 'orders' && (
          <div className="form-card table-responsive">
            <table className="table align-middle mb-0">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Books Ordered</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Cancellation Reason</th>
                  <th>Update Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((o) => (
                  <tr key={o.id}>
                    <td className="fw-bold">
                      {o.id}
                      <div className="small text-body-secondary">{o.date}</div>
                    </td>
                    <td>
                      <div className="fw-semibold">{o.customerName}</div>
                      <small className="text-body-secondary">{o.customerEmail}</small>
                    </td>
                    <td><small>{o.items.join(', ')}</small></td>
                    <td className="fw-bold">{inr(o.total)}</td>
                    <td>
                      <span
                        className={`badge ${
                          o.status === 'Cancelled'
                            ? 'bg-danger'
                            : o.status === 'Delivered'
                            ? 'bg-success'
                            : 'bg-warning text-dark'
                        }`}
                      >
                        {o.status}
                      </span>
                    </td>
                    <td>
                      <small className="text-body-secondary">{o.cancelReason || '—'}</small>
                    </td>
                    <td>
                      <select
                        className="form-select form-select-sm"
                        value={o.status}
                        onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                      >
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'customers' && (
          <div className="form-card table-responsive">
            <table className="table align-middle mb-0">
              <thead>
                <tr>
                  <th>Customer Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>City</th>
                  <th>Last Login</th>
                  <th>Logins</th>
                  <th>Orders</th>
                  <th>Cancellations</th>
                  <th>Total Spent</th>
                </tr>
              </thead>
              <tbody>
                {customerRows.map((c) => (
                  <tr key={c.email}>
                    <td className="fw-semibold">{c.name}</td>
                    <td>{c.email}</td>
                    <td>{c.phone}</td>
                    <td>{c.city}</td>
                    <td><small className="text-body-secondary">{c.lastLogin}</small></td>
                    <td>{c.loginCount}</td>
                    <td>{c.orderCount}</td>
                    <td className={c.cancellations > 0 ? 'text-danger fw-bold' : ''}>
                      {c.cancellations}
                    </td>
                    <td className="fw-bold">{inr(c.spent)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'inventory' && (
          <>
            <form onSubmit={handleAddBook} className="form-card mb-3">
              <div className="fw-bold small text-uppercase text-body-secondary mb-2">
                Add New Book to Inventory
              </div>
              <div className="row g-2 align-items-end">
                <div className="col-md-3">
                  <label className="form-label small mb-1">Book Title</label>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="e.g. Deep Work"
                    value={newBook.title}
                    onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-3">
                  <label className="form-label small mb-1">Author</label>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="e.g. Cal Newport"
                    value={newBook.author}
                    onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-2">
                  <label className="form-label small mb-1">Genre</label>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    value={newBook.genre}
                    onChange={(e) => setNewBook({ ...newBook, genre: e.target.value })}
                  />
                </div>
                <div className="col-6 col-md-1">
                  <label className="form-label small mb-1">Price (₹)</label>
                  <input
                    type="number"
                    min="1"
                    className="form-control form-control-sm"
                    value={newBook.price}
                    onChange={(e) => setNewBook({ ...newBook, price: e.target.value })}
                  />
                </div>
                <div className="col-6 col-md-1">
                  <label className="form-label small mb-1">Stock</label>
                  <input
                    type="number"
                    min="0"
                    className="form-control form-control-sm"
                    value={newBook.stock}
                    onChange={(e) => setNewBook({ ...newBook, stock: e.target.value })}
                  />
                </div>
                <div className="col-md-2">
                  <button type="submit" className="btn btn-brand btn-sm w-100">
                    + Add Book
                  </button>
                </div>
              </div>
            </form>

            <div className="form-card table-responsive">
              <table className="table align-middle mb-0">
                <thead>
                  <tr>
                    <th>Book Title</th>
                    <th>Author</th>
                    <th>Genre</th>
                    <th>Price</th>
                    <th>Stock Status</th>
                    <th>Add / Remove Stock</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStock.map((b) => (
                    <tr key={b.id}>
                      <td className="fw-semibold">{b.title}</td>
                      <td>{b.author}</td>
                      <td>{b.genre}</td>
                      <td>{inr(b.price)}</td>
                      <td>
                        <span
                          className={`badge ${
                            b.stock === 0
                              ? 'bg-danger'
                              : b.stock < 6
                              ? 'bg-warning text-dark'
                              : 'bg-success'
                          }`}
                        >
                          {b.stock === 0 ? 'Out of stock' : `${b.stock} in stock`}
                        </span>
                      </td>
                      <td>
                        <div className="d-inline-flex align-items-center gap-1">
                          <button
                            type="button"
                            className="btn btn-outline-danger btn-sm px-2 py-0"
                            disabled={b.stock === 0}
                            onClick={() => adjustStock(b.id, -1)}
                            title="Remove 1 stock"
                          >
                            -1
                          </button>
                          <input
                            type="number"
                            min="0"
                            className="form-control form-control-sm text-center"
                            style={{ width: 64 }}
                            value={b.stock}
                            onChange={(e) => setExactStock(b.id, e.target.value)}
                          />
                          <button
                            type="button"
                            className="btn btn-outline-success btn-sm px-2 py-0"
                            onClick={() => adjustStock(b.id, 1)}
                            title="Add 1 stock"
                          >
                            +1
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline-success btn-sm px-2 py-0"
                            onClick={() => adjustStock(b.id, 5)}
                            title="Add 5 stock"
                          >
                            +5
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  )
}