import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Container } from 'react-bootstrap'
import { useStore } from '../context/StoreContext.jsx'
import { inr } from '../data/books.js'

const STEPS = [['bi-receipt', 'Order placed', 'We’ve received your order'], ['bi-box-seam', 'Packed', 'Your books are packed with care'], ['bi-truck', 'Shipped', 'Handed to our courier partner'], ['bi-bicycle', 'Out for delivery', 'Arriving today'], ['bi-house-heart', 'Delivered', 'Enjoy your reading!']]
const TICK = 10000 // demo: one step every 10 seconds so you can watch it progress live

export default function Track() {
  const { id } = useParams(), s = useStore(), nav = useNavigate()
  const [now, setNow] = useState(Date.now()), [q, setQ] = useState(id || '')
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t) }, [])
  const order = s.orders.find((o) => o.id.toLowerCase() === (id || '').toLowerCase())
  const stage = order ? Math.min(4, Math.floor((now - order.placedAt) / TICK)) : 0
  return (
    <Container className="py-4 track">
      <h1 className="page-title">Track your order</h1>
      <form className="track-form" onSubmit={(e) => { e.preventDefault(); q.trim() && nav(`/track/${q.trim()}`) }}><i className="bi bi-search" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Enter order ID (e.g. BLM1234567)" aria-label="Order ID" /><button className="btn btn-brand">Track</button></form>
      {!order && <div className="mt-4">{id && <p className="text-danger">No order found with ID “{id}”.</p>}
        {s.orders.length ? <><h6>Your recent orders</h6><div className="d-flex gap-2 flex-wrap">{s.orders.map((o) => <Link key={o.id} to={`/track/${o.id}`} className="chip-sm">{o.id} · {inr(o.total)}</Link>)}</div></> : <div className="empty"><i className="bi bi-truck empty-ico" /><p>You haven’t placed an order yet. Place one and come back to watch it move.</p><Link to="/shop" className="btn btn-brand">Browse books</Link></div>}</div>}
      {order && <div className="track-card">
        <div className="d-flex justify-content-between flex-wrap gap-2"><div><small className="text-body-secondary">Order</small><h3 className="mb-0">{order.id}</h3></div><div className="text-end"><small className="text-body-secondary">Placed {order.date}</small><div className="fw-bold">{inr(order.total)} · {order.payment}</div></div></div>
        <div className="tl">{STEPS.map(([ic, t, d], i) => (
          <div key={t} className={`tl-step ${i < stage ? 'done' : i === stage ? 'now' : ''}`}><span className="dot"><i className={`bi ${i < stage ? 'bi-check-lg' : ic}`} /></span><div><b>{t}</b><small className="d-block text-body-secondary">{d}</small></div></div>))}
          <div className="tl-line"><i style={{ height: `${(stage / 4) * 100}%` }} /></div></div>
        <p className="small text-body-secondary"><i className="bi bi-info-circle me-1" />Demo: the tracker moves one step every 10 seconds so you can watch it live.</p>
        <h6>Items</h6><ul className="mb-0">{order.items.map((i, k) => <li key={k}>{i.qty} × {i.title} <small className="text-body-secondary">({i.fmt})</small></li>)}</ul>
        {stage === 4 && <p className="mt-3 fw-bold text-success"><i className="bi bi-patch-check-fill" /> Delivered! Don’t forget to leave a review.</p>}
      </div>}
    </Container>
  )
}
