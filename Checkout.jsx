import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Container, Row, Col, Form } from 'react-bootstrap'
import { useStore } from '../context/StoreContext.jsx'
import { inr } from '../data/books.js'
import Confetti from '../components/Confetti.jsx'

const RULES = {
  name: [(v) => v.trim().length > 1, 'Enter your full name'], email: [(v) => /^\S+@\S+\.\S+$/.test(v), 'Enter a valid email address'],
  phone: [(v) => /^[6-9]\d{9}$/.test(v), 'Enter a 10-digit Indian mobile number'], address: [(v) => v.trim().length > 5, 'Enter your street address'],
  pin: [(v) => /^\d{6}$/.test(v), 'PIN code must be 6 digits'], card: [(v) => v.replace(/\s/g, '').length === 16, 'Card number must be 16 digits'], upi: [(v) => /^[\w.-]+@\w+$/.test(v), 'Enter a valid UPI ID, e.g. name@upi'],
}
const METHODS = { card: ['bi-credit-card', 'Card'], upi: ['bi-phone', 'UPI'], cod: ['bi-cash-coin', 'Cash on delivery'] }

export default function Checkout() {
  const s = useStore()
  const [f, setF] = useState({ name: s.user?.name || '', email: s.user?.email || '', phone: '', address: '', pin: s.pin, card: '', upi: '' })
  const [method, setMethod] = useState('card'), [touched, setTouched] = useState({}), [placed, setPlaced] = useState(null)
  const keys = ['name', 'email', 'phone', 'address', 'pin', ...(method === 'card' ? ['card'] : method === 'upi' ? ['upi'] : [])]
  const bad = (k) => touched[k] && !RULES[k][0](f[k])
  const field = (k, label, col = 12, extra = {}) => (
    <Col md={col}><Form.Group><Form.Label>{label}</Form.Label>
      <Form.Control value={f[k]} isInvalid={bad(k)} isValid={touched[k] && !bad(k)} onChange={(e) => setF({ ...f, [k]: extra.fmt ? extra.fmt(e.target.value) : e.target.value })} onBlur={() => setTouched({ ...touched, [k]: true })} {...extra.attrs} />
      <Form.Control.Feedback type="invalid">{RULES[k][1]}</Form.Control.Feedback></Form.Group></Col>
  )
  const submit = (e) => {
    e.preventDefault(); setTouched(Object.fromEntries(keys.map((k) => [k, true])))
    if (keys.every((k) => RULES[k][0](f[k]))) setPlaced(s.placeOrder({ name: f.name, payment: METHODS[method][1], address: f.address, pin: f.pin }))
  }
  if (placed) return (
    <Container className="py-5 success"><Confetti />
      <div className="check"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24" /><path d="M14 27l8 8 16-17" /></svg></div>
      <h1 className="page-title">Thank you, {placed.name.split(' ')[0]}!</h1>
      <p className="lead text-body-secondary">Order <b>{placed.id}</b> for {inr(placed.total)} is confirmed. You earned <b>{placed.earned} reward points</b>.</p>
      <div className="d-flex gap-2 justify-content-center flex-wrap"><Link className="btn btn-brand btn-lg" to={`/track/${placed.id}`}><i className="bi bi-truck me-2" />Track order</Link><Link className="btn btn-ghost btn-lg" to="/shop">Keep browsing</Link></div></Container>)
  if (!s.lines.length) return <Container className="py-5 empty"><i className="bi bi-bag-x empty-ico" /><p>Your cart is empty.</p><Link className="btn btn-brand" to="/shop">Browse books</Link></Container>
  return (
    <Container className="py-4">
      <h1 className="page-title">Checkout</h1>
      <div className="steps"><span className="done"><i className="bi bi-bag-check" /> Cart</span><span className="on"><i className="bi bi-geo-alt" /> Details</span><span><i className="bi bi-check2-circle" /> Confirmation</span></div>
      <Row className="g-4">
        <Col lg={7}><Form noValidate onSubmit={submit} className="form-card">
          <h5 className="mb-3">Shipping details</h5>
          <Row className="g-3 mb-4">
            {field('name', 'Full name', 6, { attrs: { autoComplete: 'name' } })}{field('email', 'Email', 6, { attrs: { type: 'email' } })}
            {field('phone', 'Mobile number', 6, { fmt: (v) => v.replace(/\D/g, '').slice(0, 10), attrs: { inputMode: 'numeric' } })}{field('pin', 'PIN code', 6, { fmt: (v) => v.replace(/\D/g, '').slice(0, 6), attrs: { inputMode: 'numeric' } })}
            {field('address', 'Street address')}
          </Row>
          <h5 className="mb-3">Payment</h5>
          <div className="methods mb-3">{Object.entries(METHODS).map(([k, [ic, l]]) => <button type="button" key={k} className={method === k ? 'on' : ''} onClick={() => setMethod(k)}><i className={`bi ${ic}`} />{l}</button>)}</div>
          <Row className="g-3 mb-4">
            {method === 'card' && field('card', 'Card number (demo only, never sent anywhere)', 12, { fmt: (v) => v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim(), attrs: { inputMode: 'numeric', placeholder: '4242 4242 4242 4242' } })}
            {method === 'upi' && field('upi', 'UPI ID', 12, { attrs: { placeholder: 'name@upi' } })}
            {method === 'cod' && <Col><p className="text-body-secondary mb-0">Pay in cash when your books arrive.</p></Col>}
          </Row>
          <button className="btn btn-brand btn-lg w-100">Place order · {inr(s.total)}</button>
        </Form></Col>
        <Col lg={5}><aside className="summary"><h5>Order summary</h5>
          {s.lines.map((l) => <div key={l.key} className="sum-line"><span>{l.qty} × {l.book.title} <small className="text-body-secondary">({l.fmt})</small></span><b>{inr(l.qty * l.unit)}</b></div>)}
          <hr /><div className="sum-line"><span>Subtotal</span><b>{inr(s.subtotal)}</b></div>
          {s.discount > 0 && <div className="sum-line text-success"><span>Discount ({s.coupon.code})</span><b>−{inr(s.discount)}</b></div>}
          {s.pointsOff > 0 && <div className="sum-line text-success"><span>Reward points</span><b>−{inr(s.pointsOff)}</b></div>}
          {s.giftFee > 0 && <div className="sum-line"><span>Gift wrap</span><b>{inr(s.giftFee)}</b></div>}
          <div className="sum-line"><span>Shipping</span><b>{s.shipping ? inr(s.shipping) : 'Free'}</b></div>
          <div className="sum-line tot"><span>Total</span><b>{inr(s.total)}</b></div>
          <p className="small text-body-secondary mb-0 mt-2"><i className="bi bi-coin" /> You’ll earn {s.earn} points</p></aside></Col>
      </Row>
    </Container>
  )
}
