import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Offcanvas } from 'react-bootstrap'
import { CoverImg } from './BookCover.jsx'
import { useStore, FREE_SHIP_AT, COUPON_LIST } from '../context/StoreContext.jsx'
import { inr } from '../data/books.js'

export default function CartDrawer() {
  const s = useStore(), nav = useNavigate(), [code, setCode] = useState('')
  const net = s.subtotal - s.discount, pct = Math.min(100, (net / FREE_SHIP_AT) * 100), left = FREE_SHIP_AT - net
  const visible = COUPON_LIST.filter((c) => !c.hidden || s.unlocked.includes(c.code))
  const go = (path) => { s.open('cart', false); nav(path) }
  return (
    <Offcanvas show={s.ui.cart} onHide={() => s.open('cart', false)} placement="end" className="side-drawer">
      <Offcanvas.Header closeButton><Offcanvas.Title><i className="bi bi-bag me-2" />Your cart <small className="text-body-secondary">({s.count})</small></Offcanvas.Title></Offcanvas.Header>
      {s.lines.length === 0 && s.savedLines.length === 0 ? (
        <div className="empty m-auto"><i className="bi bi-bag-x empty-ico" /><p>Your cart is empty. Find a book that keeps you up past midnight.</p><button className="btn btn-brand" onClick={() => go('/shop')}>Browse books</button></div>
      ) : (<>
        <div className="drawer-scroll">
          {s.lines.length > 0 && <div className="ship"><p className="mb-1 small">{s.shipping === 0 ? <b className="text-success"><i className="bi bi-stars" /> You unlocked free shipping</b> : <>Add <b>{inr(left)}</b> more for free shipping</>}</p><div className="bar"><i style={{ width: `${s.shipping === 0 ? 100 : pct}%` }} /></div></div>}
          <ul className="lines">
            {s.lines.map((l) => (
              <li key={l.key}>
                <div className="mini lg"><CoverImg book={l.book} /></div>
                <div className="flex-grow-1"><b className="d-block lh-sm">{l.book.title}</b><small className="text-body-secondary">{l.fmt} · {l.book.author}</small>
                  <div className="d-flex align-items-center gap-3"><div className="qty"><button onClick={() => s.setQty(l.key, l.qty - 1)} aria-label="Decrease">−</button><span>{l.qty}</span><button onClick={() => s.setQty(l.key, l.qty + 1)} aria-label="Increase">+</button></div>
                    <button className="link-btn small" onClick={() => s.saveForLater(l.key)}>Save for later</button></div></div>
                <div className="text-end d-flex flex-column justify-content-between"><b>{inr(l.qty * l.unit)}</b><button className="link-btn" onClick={() => s.setQty(l.key, 0)} aria-label="Remove"><i className="bi bi-trash3" /></button></div>
              </li>))}
          </ul>
          {s.savedLines.length > 0 && <div className="px-3 pb-3"><h6 className="mt-3"><i className="bi bi-bookmark-heart me-2" />Saved for later</h6>
            {s.savedLines.map((l) => <div key={l.key} className="saved-row"><div className="mini"><CoverImg book={l.book} /></div><span className="flex-grow-1 small fw-semibold">{l.book.title}</span><button className="btn btn-ghost btn-sm" onClick={() => s.moveToCart(l.key)}>Move to cart</button></div>)}</div>}
        </div>
        {s.lines.length > 0 && <div className="drawer-foot">
          <div className="coupon-chips">{visible.map((c) => <button key={c.code} className={s.coupon?.code === c.code ? 'on' : ''} onClick={() => s.applyCoupon(c.code)} title={c.desc}>{c.code}</button>)}</div>
          {s.coupon ? <p className={`fw-semibold mb-2 ${s.couponOk ? 'text-success' : 'text-warning'}`}><i className="bi bi-ticket-perforated me-1" />{s.coupon.code}: {s.couponOk ? s.coupon.label : `needs ₹${s.coupon.min} subtotal`} <button className="link-btn ms-1" onClick={() => s.setCoupon(null)}>remove</button></p> : (
            <div className="d-flex gap-2 mb-2"><input className="form-control" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Have a code?" aria-label="Coupon code" /><button className="btn btn-ghost" onClick={() => s.applyCoupon(code) && setCode('')}>Apply</button></div>)}
          <label className="form-check d-flex align-items-center gap-2 mb-1"><input type="checkbox" className="form-check-input mt-0" checked={s.gift} onChange={(e) => s.setGift(e.target.checked)} /><span className="small"><i className="bi bi-gift me-1" />Gift wrap this order (+₹29)</span></label>
          <label className="form-check d-flex align-items-center gap-2"><input type="checkbox" className="form-check-input mt-0" checked={s.redeem} onChange={(e) => s.setRedeem(e.target.checked)} /><span className="small"><i className="bi bi-coin me-1" />Use reward points ({s.wallet} pts)</span></label>
          <dl><div><dt>Subtotal</dt><dd>{inr(s.subtotal)}</dd></div>{s.discount > 0 && <div><dt>Discount</dt><dd className="text-success">−{inr(s.discount)}</dd></div>}{s.pointsOff > 0 && <div><dt>Points</dt><dd className="text-success">−{inr(s.pointsOff)}</dd></div>}
            {s.giftFee > 0 && <div><dt>Gift wrap</dt><dd>{inr(s.giftFee)}</dd></div>}<div><dt>Shipping</dt><dd>{s.shipping ? inr(s.shipping) : 'Free'}</dd></div><div className="tot"><dt>Total</dt><dd>{inr(s.total)}</dd></div></dl>
          <button className="btn btn-brand w-100 btn-lg" onClick={() => go('/checkout')}>Checkout <i className="bi bi-arrow-right ms-1" /></button>
          <p className="small text-center text-body-secondary mt-2 mb-0"><i className="bi bi-coin" /> You’ll earn {s.earn} points on this order</p>
        </div>}
      </>)}
    </Offcanvas>
  )
}
