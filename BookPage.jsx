import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Container, Row, Col, Tabs, Tab, Breadcrumb } from 'react-bootstrap'
import { BOOKS, FORMATS, inr, priceOf, mrpOf, offPct } from '../data/books.js'
import { sampleReviews, histogram, reviewCount } from '../data/reviews.js'
import { useStore } from '../context/StoreContext.jsx'
import BookCover, { CoverImg } from '../components/BookCover.jsx'
import Rail from '../components/Rail.jsx'
import Stars from '../components/Stars.jsx'

function Reviews({ book }) {
  const s = useStore()
  const [f, setF] = useState({ name: s.user?.name || '', rating: 5, title: '', text: '' }), [star, setStar] = useState(0), [sort, setSort] = useState('helpful')
  const hist = histogram(book), total = hist.reduce((a, b) => a + b, 0) + (s.reviews[book.id]?.length || 0)
  const all = useMemo(() => [...(s.reviews[book.id] || []), ...sampleReviews(book)].filter((r) => !star || r.rating === star).sort((a, b) => sort === 'helpful' ? (b.helpful + (s.helpful[b.id] ? 1 : 0)) - (a.helpful + (s.helpful[a.id] ? 1 : 0)) : sort === 'high' ? b.rating - a.rating : a.rating - b.rating), [s.reviews, s.helpful, book, star, sort])
  return (
    <div className="pt-3">
      <Row className="g-4">
        <Col md={4}><div className="rv-score"><b>{book.rating}</b><Stars value={book.rating} /><small className="text-body-secondary d-block">{total} ratings</small></div></Col>
        <Col md={8}><div className="hist">{hist.map((c, i) => <button key={i} className={star === 5 - i ? 'on' : ''} onClick={() => setStar(star === 5 - i ? 0 : 5 - i)}><span>{5 - i}★</span><div className="bar"><i style={{ width: `${(c / total) * 100}%` }} /></div><small>{c}</small></button>)}</div></Col>
      </Row>
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 my-3"><h5 className="mb-0">Customer reviews {star ? `(${star}★)` : ''}</h5>
        <select className="form-select form-select-sm w-auto" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort reviews"><option value="helpful">Most helpful</option><option value="high">Highest rated</option><option value="low">Lowest rated</option></select></div>
      {all.map((r) => (
        <div key={r.id} className="rev"><div className="d-flex align-items-center gap-2 flex-wrap"><span className="avatar">{r.name[0]}</span><b>{r.name}</b>{r.verified && <small className="text-success"><i className="bi bi-patch-check-fill" /> Verified purchase</small>}<small className="text-body-secondary ms-auto">{r.city} · {r.date}</small></div>
          <div className="mt-2"><Stars value={r.rating} /> <b className="ms-1">{r.title}</b></div><p className="mb-2">{r.text}</p>
          <button className={`helpful ${s.helpful[r.id] ? 'on' : ''}`} onClick={() => s.markHelpful(r.id)}><i className="bi bi-hand-thumbs-up" /> Helpful ({r.helpful + (s.helpful[r.id] ? 1 : 0)})</button></div>))}
      {all.length === 0 && <p className="text-body-secondary">No reviews with that rating yet.</p>}
      <form className="review" onSubmit={(e) => { e.preventDefault(); s.addReview(book.id, f); setF({ ...f, title: '', text: '' }); s.toast('Thanks for your review!', 'bi-chat-heart-fill') }}>
        <h6>Write a review</h6><input className="form-control" required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="Your name" aria-label="Your name" />
        <Stars value={f.rating} onChange={(n) => setF({ ...f, rating: n })} /><input className="form-control" required value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} placeholder="Headline" aria-label="Headline" />
        <textarea className="form-control" required rows="3" value={f.text} onChange={(e) => setF({ ...f, text: e.target.value })} placeholder="What did you think?" aria-label="Review" /><button className="btn btn-brand align-self-start">Post review</button></form>
    </div>
  )
}

function QA({ book }) {
  const s = useStore(), [q, setQ] = useState(''), list = s.qa[book.id] || []
  return (
    <div className="pt-3"><form className="d-flex gap-2 mb-3" onSubmit={(e) => { e.preventDefault(); if (q.trim()) { s.addQuestion(book.id, q.trim()); setQ('') } }}><input className="form-control" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask a question about this book" aria-label="Question" /><button className="btn btn-brand">Ask</button></form>
      {[...list, { q: 'Is this a genuine, original copy?', a: 'Yes. Every book is sourced directly from publishers and distributors.', date: '' }, { q: 'Can I return it if I don’t like it?', a: 'Absolutely. Returns are accepted within 7 days of delivery.', date: '' }].map((x, i) => <div key={i} className="qa"><b><i className="bi bi-question-circle me-2" />{x.q}</b><p className="mb-0 text-body-secondary"><i className="bi bi-chat-left-text me-2" />{x.a}</p></div>)}</div>
  )
}

export default function BookPage() {
  const { id } = useParams(), nav = useNavigate()
  const book = BOOKS.find((b) => b.id === +id)
  const s = useStore()
  const [fmt, setFmt] = useState('Paperback'), [qty, setQty] = useState(1), [pin, setPin] = useState(s.pin), [eta, setEta] = useState(null), [view, setView] = useState('cover'), [live, setLive] = useState(12), [sticky, setSticky] = useState(false), [notify, setNotify] = useState(''), [fbt, setFbt] = useState([])
  const cta = useRef(null)
  useEffect(() => { if (book) { s.pushViewed(book.id); setFmt('Paperback'); setQty(1); setEta(null); setView('cover'); setFbt([]) } }, [id])
  useEffect(() => { const t = setInterval(() => setLive((v) => Math.max(5, Math.min(40, v + Math.floor(Math.random() * 5) - 2))), 3500); return () => clearInterval(t) }, [])
  useEffect(() => { if (!cta.current) return; const io = new IntersectionObserver(([e]) => setSticky(!e.isIntersecting && e.boundingClientRect.top < 0)); io.observe(cta.current); return () => io.disconnect() }, [id])
  if (!book) return <Container className="empty py-5"><h2>Book not found</h2><Link className="btn btn-brand" to="/shop">Back to shop</Link></Container>
  const price = priceOf(book, fmt), related = BOOKS.filter((b) => b.genre === book.genre && b.id !== book.id), more = BOOKS.filter((b) => b.author === book.author && b.id !== book.id)
  const bundle = [book, ...related.slice(0, 2)], picked = bundle.filter((b, i) => i === 0 || fbt.includes(b.id)), bundleTotal = picked.reduce((a, b) => a + priceOf(b), 0)
  const check = (e) => { e.preventDefault(); if (/^\d{6}$/.test(pin)) { s.setPin(pin); const d = new Date(Date.now() + (2 + (+pin % 3)) * 864e5); setEta(`Delivery by ${d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}`) } else setEta('Enter a valid 6-digit PIN code') }
  const share = (w) => { const url = location.href; if (w === 'wa') window.open(`https://wa.me/?text=${encodeURIComponent(`${book.title} on Bookbloom ${url}`)}`, '_blank'); else { navigator.clipboard?.writeText(url); s.toast('Link copied', 'bi-clipboard-check-fill') } }
  const low = book.stock > 0 && book.stock < 6
  return (
    <Container className="py-4">
      <Breadcrumb><Breadcrumb.Item linkAs="span"><Link to="/">Home</Link></Breadcrumb.Item><Breadcrumb.Item linkAs="span"><Link to={`/shop?genre=${book.genre}`}>{book.genre}</Link></Breadcrumb.Item><Breadcrumb.Item active>{book.title}</Breadcrumb.Item></Breadcrumb>
      <Row className="g-5">
        <Col md={5} lg={4}><div className="gallery">
          {view === 'cover' ? <div className="detail-cover"><BookCover book={book} size="lg" /></div>
            : <div className="stage3d"><div className="book3d auto" style={{ '--c1': book.c[0], '--c2': book.c[1] }}><div className="face front"><CoverImg book={book} /></div><div className="face back" /><div className="face spine-f" /><div className="face pages-r" /><div className="face pages-t" /><div className="face pages-b" /></div></div>}
          <div className="view-toggle mx-auto mt-3"><button className={view === 'cover' ? 'on' : ''} onClick={() => setView('cover')}><i className="bi bi-image me-1" />Cover</button><button className={view === '3d' ? 'on' : ''} onClick={() => setView('3d')}><i className="bi bi-badge-3d me-1" />3D view</button></div>
        </div></Col>
        <Col md={7} lg={8}>
          <div className="d-flex gap-2 flex-wrap mb-2"><span className="pill-note">{book.genre}</span>{book.badge && <span className="pill-note alt">{book.badge}</span>}<span className="live-viewers"><i className="live-dot" />{live} people viewing</span></div>
          <h1 className="page-title mb-1">{book.title}</h1>
          <p className="lead text-body-secondary mb-2">by <Link to={`/shop?author=${encodeURIComponent(book.author)}`}>{book.author}</Link></p>
          <div className="d-flex align-items-center gap-2 mb-3 flex-wrap"><span className="rate-chip lg">{book.rating} <i className="bi bi-star-fill" /></span><span className="text-body-secondary">{reviewCount(book)} ratings · {book.sold.toLocaleString('en-IN')} sold</span></div>
          <p className="price-lg">{inr(price)} <s>{inr(mrpOf(book, fmt))}</s> <span className="badge text-bg-success ms-2">{offPct(book, fmt)}% off</span></p>
          <div className="mb-3"><small className="fw-semibold d-block mb-1">Format</small><div className="d-flex gap-2">{FORMATS.map((f) => <button key={f} className={`fmt ${fmt === f ? 'on' : ''}`} onClick={() => setFmt(f)}>{f}<b>{inr(priceOf(book, f))}</b></button>)}</div></div>
          {book.stock === 0 ? <div className="soldbox"><b><i className="bi bi-exclamation-circle me-1" />Currently out of stock</b><form className="d-flex gap-2 mt-2" onSubmit={(e) => { e.preventDefault(); notify && (s.toast("We'll email you when it's back", 'bi-bell-fill'), setNotify('')) }}><input type="email" required className="form-control" value={notify} onChange={(e) => setNotify(e.target.value)} placeholder="Your email" aria-label="Email for restock alert" /><button className="btn btn-brand"><i className="bi bi-bell me-1" />Notify me</button></form></div> : (<>
            {low && <p className="text-danger fw-semibold mb-2"><i className="bi bi-fire" /> Hurry! Only {book.stock} left in stock</p>}
            <div ref={cta} className="d-flex gap-3 flex-wrap align-items-center mb-3">
              <div className="qty lg"><button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease">−</button><span>{qty}</span><button onClick={() => setQty(Math.min(10, qty + 1))} aria-label="Increase">+</button></div>
              <button className="btn btn-brand btn-lg" onClick={(e) => s.addToCart(book, e.currentTarget, qty, fmt)}><i className="bi bi-bag-plus me-2" />Add to cart</button>
              <button className="btn btn-dark btn-lg rounded-pill" onClick={() => { s.addToCart(book, null, qty, fmt); nav('/checkout') }}><i className="bi bi-lightning-charge-fill me-1" />Buy now</button>
              <button className="btn btn-ghost btn-lg" onClick={() => s.toggleWish(book)} aria-label="Favourite"><i className={`bi ${s.wish.includes(book.id) ? 'bi-heart-fill text-danger' : 'bi-heart'}`} /></button>
            </div></>)}
          <div className="offers-box"><b><i className="bi bi-tags me-2" />Available offers</b>
            <ul><li><i className="bi bi-ticket-perforated" /> Use <b>BOOKS10</b> for 10% off, <b>READMORE20</b> for 20% above ₹799</li><li><i className="bi bi-credit-card" /> 5% cashback on UPI payments (demo)</li><li><i className="bi bi-coin" /> Earn <b>{Math.floor(price / 10)}</b> reward points on this book</li></ul></div>
          <form onSubmit={check} className="pin-check"><i className="bi bi-geo-alt" /><input value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="Enter PIN code" aria-label="PIN code" /><button className="btn btn-ghost btn-sm">Check</button>{eta && <span key={eta} className="eta">{eta}</span>}</form>
          <div className="assure">{[['bi-patch-check', 'Genuine copy'], ['bi-arrow-repeat', '7-day returns'], ['bi-shield-lock', 'Secure payment'], ['bi-truck', 'Fast delivery']].map(([i, t]) => <span key={t}><i className={`bi ${i}`} />{t}</span>)}</div>
          <div className="share"><small className="text-body-secondary">Share:</small><button onClick={() => share('copy')} aria-label="Copy link"><i className="bi bi-link-45deg" /></button><button onClick={() => share('wa')} aria-label="Share on WhatsApp"><i className="bi bi-whatsapp" /></button></div>
        </Col>
      </Row>
      {bundle.length > 1 && <div className="fbt"><h5>Frequently bought together</h5><div className="d-flex align-items-center gap-3 flex-wrap">
        {bundle.map((b, i) => <div key={b.id} className="d-flex align-items-center gap-3">{i > 0 && <i className="bi bi-plus-lg" />}<label className="fbt-item"><input type="checkbox" className="form-check-input" checked={i === 0 || fbt.includes(b.id)} disabled={i === 0} onChange={() => setFbt((x) => x.includes(b.id) ? x.filter((y) => y !== b.id) : [...x, b.id])} /><div className="mini lg"><CoverImg book={b} /></div><span className="small fw-semibold">{b.title}<br /><span className="text-body-secondary">{inr(priceOf(b))}</span></span></label></div>)}
        <div className="ms-auto text-end"><div className="fw-bold fs-5">{inr(bundleTotal)}</div><button className="btn btn-brand btn-sm" onClick={() => s.addMany(picked.map((b) => b.id))}>Add {picked.length} to cart</button></div></div></div>}
      <Tabs defaultActiveKey="d" className="mt-5 detail-tabs">
        <Tab eventKey="d" title="Description"><p className="pt-3 desc">{book.desc} A reader favourite that sits comfortably on any shelf.</p></Tab>
        <Tab eventKey="i" title="Details"><table className="table w-auto mt-3"><tbody>{[['Author', book.author], ['Publisher', book.publisher], ['Genre', book.genre], ['Pages', book.pages], ['First published', book.year], ['Language', 'English'], ['ISBN', book.isbn]].map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody></table></Tab>
        <Tab eventKey="r" title={`Reviews (${reviewCount(book) + (s.reviews[book.id]?.length || 0)})`}><Reviews book={book} /></Tab>
        <Tab eventKey="q" title="Q&A"><QA book={book} /></Tab>
      </Tabs>
      <Rail title={`More like ${book.title}`} books={related.slice(0, 10)} icon="bi-collection" />
      {more.length > 0 && <Rail title={`More by ${book.author}`} books={more} icon="bi-person-lines-fill" />}
      <div className={`sticky-buy ${sticky && book.stock ? 'show' : ''}`}><div className="mini"><CoverImg book={book} /></div><div className="flex-grow-1"><b className="d-block lh-sm text-truncate">{book.title}</b><span className="fw-semibold">{inr(price)}</span></div><button className="btn btn-brand" onClick={(e) => s.addToCart(book, e.currentTarget, qty, fmt)}>Add to cart</button></div>
    </Container>
  )
}
