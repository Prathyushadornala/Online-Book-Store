import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Container, Row, Col, Carousel, Accordion } from 'react-bootstrap'
import { BOOKS, GENRES, GENRE_ICONS, AUTHORS, FLASH, inr, priceOf, mrpOf } from '../data/books.js'
import { useStore } from '../context/StoreContext.jsx'
import { useCountdown } from '../hooks.js'
import BookCard from '../components/BookCard.jsx'
import BookCover, { CoverImg } from '../components/BookCover.jsx'
import Rail from '../components/Rail.jsx'
import Reveal from '../components/Reveal.jsx'
import CountUp from '../components/CountUp.jsx'
import Typewriter from '../components/Typewriter.jsx'
import FloatingLetters from '../components/FloatingLetters.jsx'
import Wave from '../components/Wave.jsx'
import SpinBadge from '../components/SpinBadge.jsx'
import Shelf from '../components/Shelf.jsx'
import SideCovers from '../components/SideCovers.jsx'
import CoverWall from '../components/CoverWall.jsx'

function Hero() {
  const [rot, setRot] = useState({ x: -10, y: -26 })
  const onMove = (e) => {
    const el = e.currentTarget, r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`); el.style.setProperty('--my', `${e.clientY - r.top}px`)
    setRot({ y: ((e.clientX - r.left) / r.width - 0.5) * 80 - 20, x: -((e.clientY - r.top) / r.height - 0.5) * 40 })
  }
  const feat = BOOKS[0], par = (k) => ({ translate: `${rot.y * k}px ${rot.x * k * 1.4}px` })
  return (
    <section className="hero" onMouseMove={onMove}>
      <div className="spot" /><FloatingLetters />
      <Container><Row className="align-items-center g-4">
        <Col lg={6}>
          <span className="pill-note"><i className="live-dot" />{BOOKS.length} books in stock now</span>
          <h1 className="hero-title">Your next <span className="grad-text"><Typewriter words={['favourite book', 'late-night read', 'big idea', 'obsession']} /></span> is waiting.</h1>
          <p className="lead text-body-secondary my-4">Bestsellers and timeless classics at honest prices, delivered in two days.</p>
          <div className="d-flex gap-3 flex-wrap mb-4"><Link className="btn btn-brand btn-lg" to="/shop">Shop now <i className="bi bi-arrow-right ms-1" /></Link><Link className="btn btn-ghost btn-lg" to="/shop?genre=Classics">Explore classics</Link></div>
          <div className="hero-stats">
            <div><b><CountUp to={12} suffix="K+" /></b><span>Happy readers</span></div>
            <div><b><CountUp to={48} suffix="h" /></b><span>Fast delivery</span></div>
            <div><b><CountUp to={7} suffix="-day" /></b><span>Easy returns</span></div>
          </div>
        </Col>
        <Col lg={6}>
          <div className="stage">
            <div className="orbit o1" style={par(0.25)}><BookCover book={BOOKS[2]} tilt={false} size="xs" /></div>
            <div className="orbit o2" style={par(-0.35)}><BookCover book={BOOKS[28]} tilt={false} size="xs" /></div>
            <div className="orbit o3" style={par(0.45)}><BookCover book={BOOKS[6]} tilt={false} size="xs" /></div>
            <div className="book3d" style={{ transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`, '--c1': feat.c[0], '--c2': feat.c[1] }}>
              <div className="face front"><CoverImg book={feat} /></div><div className="face back" /><div className="face spine-f" /><div className="face pages-r" /><div className="face pages-t" /><div className="face pages-b" />
            </div>
            <div className="shadow" /><SpinBadge />
            <div className="float-card fc1"><i className="bi bi-star-fill text-warning" /> 4.8 rated</div>
            <div className="float-card fc2"><i className="bi bi-truck" /> Free shipping</div>
          </div>
        </Col>
      </Row></Container>
      <Wave className="hero-wave" />
    </section>
  )
}

const FEATURES = [['bi-truck', 'Free shipping', 'On orders over ₹999'], ['bi-shield-check', 'Secure payment', 'Protected checkout'], ['bi-arrow-repeat', 'Easy returns', '7-day window'], ['bi-coin', 'Earn rewards', '1 point per ₹10']]

function QuickCats() {
  return (
    <section className="quick-cats container"><div className="qc-track">{GENRES.map((g, i) => (
      <Link key={g} to={`/shop?genre=${encodeURIComponent(g)}`} className="qc" style={{ '--i': i }}><span><i className={`bi ${GENRE_ICONS[g]}`} /></span><b>{g}</b></Link>))}</div></section>
  )
}

function Offers() {
  const s = useStore()
  const list = [['WELCOME5', '5% off', 'On your first order', 'bi-balloon-heart'], ['BOOKS10', '10% off', 'On any order', 'bi-tags'], ['READMORE20', '20% off', 'Above ₹799', 'bi-lightning-charge'], ['SPIN', 'Spin & Win', 'Daily surprise coupon', 'bi-gift']]
  const copy = (code) => { navigator.clipboard?.writeText(code); s.toast(`Copied ${code}`, 'bi-clipboard-check-fill') }
  return (
    <section className="container py-4"><Row className="g-3">{list.map(([code, t, d, ic], i) => (
      <Col key={code} xs={12} md={6} lg={3}><Reveal delay={i * 80} variant="up"><div className="offer"><i className={`bi ${ic}`} /><div className="flex-grow-1"><b>{t}</b><small className="d-block text-body-secondary">{d}</small></div>
        {code === 'SPIN' ? <button className="btn btn-brand btn-sm" onClick={() => s.open('spin')}>Spin</button> : <button className="code-btn" onClick={() => copy(code)} title="Copy code">{code}<i className="bi bi-copy" /></button>}</div></Reveal></Col>))}</Row></section>
  )
}

function FlashSale() {
  const { h, m, s } = useCountdown()
  const items = BOOKS.filter((b) => FLASH[b.id])
  return (
    <section className="container py-4"><Reveal variant="zoom"><div className="flash">
      <div className="flash-head"><div><span className="pill-note"><i className="bi bi-lightning-charge-fill" /> Flash sale</span><h2 className="mt-2 mb-0">Today only. Up to 20% off</h2></div>
        <div className="count">{[[h, 'hrs'], [m, 'min'], [s, 'sec']].map(([v, l]) => <div key={l}><b>{v}</b><span>{l}</span></div>)}</div></div>
      <Row className="g-3 mt-1">{items.map((b) => { const pct = Math.round((b.sold / (b.sold + b.stock * 12)) * 100); return (
        <Col key={b.id} xs={12} md={6} lg={3}><Link to={`/book/${b.id}`} className="flash-item"><div className="mini lg"><CoverImg book={b} /></div>
          <div className="flex-grow-1"><b className="d-block lh-sm">{b.title}</b><div><strong>{inr(priceOf(b))}</strong> <s className="small">{inr(mrpOf(b))}</s></div>
            <div className="stock-bar"><i style={{ width: `${pct}%` }} /></div><small>{pct}% claimed</small></div></Link></Col>) })}</Row>
    </div></Reveal></section>
  )
}

const MOODS = [['Adventurous', 'bi-compass', ['Fantasy', 'Sci-Fi']], ['Curious', 'bi-lightbulb', ['History', 'Business']], ['Cozy', 'bi-cup-hot', ['Classics', 'Fiction', 'Romance']], ['Motivated', 'bi-rocket-takeoff', ['Self-Help', 'Business']], ['On edge', 'bi-eye', ['Thriller']], ['Young at heart', 'bi-stars', ['Young Adult']]]
function Matchmaker() {
  const [m, setM] = useState(0)
  const picks = BOOKS.filter((b) => MOODS[m][2].includes(b.genre) && b.stock).sort((a, b) => b.rating - a.rating).slice(0, 4)
  return (
    <section className="py-section pattern"><SideCovers ids={[4, 28, 36, 59]} />
      <Container>
        <Reveal><div className="text-center mb-4"><span className="scribble">psst… not sure what to read?</span><h2>How are you feeling today?</h2></div></Reveal>
        <div className="moods">{MOODS.map(([n, ic], i) => <button key={n} className={i === m ? 'on' : ''} onClick={() => setM(i)}><i className={`bi ${ic}`} />{n}</button>)}</div>
        <Row className="g-4" key={m}>{picks.map((b, i) => <Col key={b.id} xs={6} lg={3}><BookCard book={b} index={i} /></Col>)}</Row>
      </Container>
    </section>
  )
}

const COMBOS = [['The growth trio', 'Habits, focus and purpose', [1, 14, 19]], ['Epic fantasy night', 'Wizards, hobbits and heroes', [3, 4, 24]], ['Edge-of-seat thrillers', 'Read these with the lights on', [27, 26, 31]]]
function Combos() {
  const s = useStore()
  return (
    <section className="container py-section"><Reveal><div className="sec-head"><div><h2><i className="bi bi-collection me-2 text-brand" />Combo offers</h2><p className="text-body-secondary mb-0 mt-2">Bundle three books, then use code READMORE20 on the cart.</p></div></div></Reveal>
      <Row className="g-4">{COMBOS.map(([t, d, ids], i) => { const bs = ids.map((id) => BOOKS.find((b) => b.id === id)), tot = bs.reduce((a, b) => a + priceOf(b), 0); return (
        <Col key={t} md={4}><Reveal delay={i * 100} variant="up"><div className="combo"><div className="combo-stack">{bs.map((b, k) => <div key={b.id} style={{ '--k': k }}><CoverImg book={b} /></div>)}</div>
          <h3>{t}</h3><p className="text-body-secondary small">{d}</p><div className="d-flex justify-content-between align-items-center"><div><strong className="price">{inr(tot)}</strong><small className="d-block text-body-secondary">3 books</small></div><button className="btn btn-brand" onClick={() => s.addMany(ids)}>Add combo</button></div></div></Reveal></Col>) })}</Row></section>
  )
}

function Authors() {
  return (
    <section className="py-section alt"><Container><Reveal><div className="sec-head"><div><h2><i className="bi bi-person-hearts me-2 text-brand" />Authors we love</h2></div></div></Reveal>
      <div className="authors">{AUTHORS.slice(0, 10).map((a, i) => (
        <Link key={a.name} to={`/shop?author=${encodeURIComponent(a.name)}`} className="author" style={{ '--c1': a.books[0].c[0], '--c2': a.books[0].c[1], '--i': i }}><span className="av">{a.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}</span><b>{a.name}</b><small>{a.avg.toFixed(1)} ★ avg</small></Link>))}</div></Container></section>
  )
}

function Budget() {
  const tiles = [[250, 'Under ₹250', 'Pocket-friendly picks'], [300, 'Under ₹300', 'Great gifts'], [400, 'Under ₹400', 'Best sellers'], [500, 'Under ₹500', 'Premium reads']]
  return (
    <section className="container py-section"><Reveal><div className="sec-head"><div><h2><i className="bi bi-piggy-bank me-2 text-brand" />Shop by budget</h2></div></div></Reveal>
      <Row className="g-3">{tiles.map(([n, t, d], i) => <Col key={n} xs={6} lg={3}><Reveal delay={i * 80} variant="zoom"><Link to={`/shop?max=${n}`} className="budget"><b>{t}</b><small>{d}</small><i className="bi bi-arrow-right-circle" /></Link></Reveal></Col>)}</Row></section>
  )
}

function Club() {
  const s = useStore(), next = s.tier === 'Bronze' ? 500 : s.tier === 'Silver' ? 1500 : 3000, pct = Math.min(100, (s.wallet / next) * 100), C = 2 * Math.PI * 52
  return (
    <section className="container py-section"><Reveal variant="zoom"><div className="club">
      <div className="club-ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" className="bg" /><circle cx="60" cy="60" r="52" className="fg" strokeDasharray={C} strokeDashoffset={C * (1 - pct / 100)} /></svg><div><b>{s.wallet}</b><small>points</small></div></div>
      <div className="flex-grow-1"><span className="pill-note"><i className="bi bi-award-fill" /> {s.tier} member</span><h2 className="mt-2">Bloom Club rewards</h2><p className="mb-2 text-body-secondary">Earn 1 point for every ₹10 you spend. Redeem points at checkout for up to 30% off. {next - s.wallet > 0 && <>Only <b>{next - s.wallet}</b> points to the next tier.</>}</p>
        <div className="d-flex gap-2 flex-wrap">{!s.user && <button className="btn btn-brand" onClick={() => s.open('auth')}>Join &amp; get 50 bonus points</button>}<Link to="/shop" className="btn btn-ghost">Start earning</Link></div></div></div></Reveal></section>
  )
}

const REVIEWS = [['Priya S.', 'Hyderabad', 'Arrived in two days, wrapped beautifully. The covers look exactly like the photos.'], ['Rahul M.', 'Bengaluru', 'Great prices and a quick checkout. The AI assistant found me a great thriller in seconds.'], ['Ayesha K.', 'Mumbai', 'The mood picker found me a perfect cosy read. Loved the spin-the-wheel coupon too.']]
const FAQ = [['How long does delivery take?', 'Most orders arrive within 2 to 4 working days. Orders over ₹999 ship free.'], ['Can I return a book?', 'Yes. You have 7 days from delivery to return a book in its original condition.'], ['How do coupon codes work?', 'Open your cart and tap a code chip or type one in. Spin & Win gives bonus codes every day.'], ['How do reward points work?', 'Earn 1 point per ₹10. Redeem them at checkout for up to 30% off your order.']]

export default function Home() {
  const s = useStore()
  const top = useMemo(() => [...BOOKS].sort((a, b) => b.rating - a.rating).slice(0, 10), [])
  const fresh = useMemo(() => [...BOOKS].sort((a, b) => b.year - a.year).slice(0, 10), [])
  const forYou = useMemo(() => {
    const g = BOOKS.filter((b) => s.wish.includes(b.id) || s.viewed.includes(b.id)).map((b) => b.genre)
    const pool = g.length ? BOOKS.filter((b) => g.includes(b.genre) && !s.wish.includes(b.id)) : BOOKS.filter((b) => b.rating >= 4.5)
    return pool.slice(0, 10)
  }, [s.wish, s.viewed])
  const seen = s.viewed.map((id) => BOOKS.find((b) => b.id === id)).filter(Boolean)
  const [email, setEmail] = useState(''), [done, setDone] = useState(false)
  return (
    <>
      <Hero />
      <section className="features"><Container><Row className="g-3">
        {FEATURES.map(([ic, t, d], i) => <Col key={t} xs={6} lg={3}><Reveal delay={i * 90} variant="zoom"><div className="feature"><i className={`bi ${ic}`} /><div><b>{t}</b><small>{d}</small></div></div></Reveal></Col>)}
      </Row></Container></section>
      <QuickCats /><Offers /><FlashSale />
      <Rail title="Bestsellers" sub="Most loved by our readers" to="/shop" books={top} icon="bi-trophy" side={[3, 9, 29]} />
      <section className="shelf-sec">
        <Wave flip className="sec-wave top" /><div className="lamp" />
        <Container>
          <Reveal><div className="text-center text-white mb-5"><span className="scribble gold">pull a book off the shelf</span><h2>Shop by category</h2><p className="opacity-75">Ten shelves, hand-sorted. Hover a spine and tap it to browse.</p></div></Reveal>
          <Reveal variant="zoom"><Shelf /></Reveal>
        </Container>
        <Wave className="sec-wave bottom" />
      </section>
      <Rail title="New & noteworthy" sub="Recent releases worth your time" to="/shop" books={fresh} icon="bi-stars" side={[62, 14, 23]} />
      <Matchmaker />
      <Combos />
      <Rail title="Recommended for you" sub={s.wish.length || s.viewed.length ? 'Based on what you viewed and saved' : 'Top picks to start with'} books={forYou} icon="bi-magic" side={[1, 22, 55]} />
      {seen.length > 0 && <Rail title="Recently viewed" books={seen} icon="bi-clock-history" />}
      <Authors /><Budget /><CoverWall /><Club />
      <section className="py-section pattern"><Container><Row className="g-5 align-items-center">
        <Col lg={5}><Reveal variant="left"><span className="scribble">kind words</span><h2 className="mb-3">Loved by readers across India</h2><p className="text-body-secondary">Sample reviews for this demo store.</p></Reveal></Col>
        <Col lg={7}><Reveal variant="right"><Carousel indicators controls={false} interval={4500} className="testi">
          {REVIEWS.map(([n, c, t]) => <Carousel.Item key={n}><div className="testi-card"><div className="stars-row">★★★★★</div><p>{t}</p><div className="d-flex align-items-center gap-3"><span className="avatar lg">{n[0]}</span><div><b>{n}</b><small className="d-block text-body-secondary">{c}</small></div></div></div></Carousel.Item>)}
        </Carousel></Reveal></Col>
      </Row></Container></section>
      <section className="stats-band"><Container><Row className="text-center g-4">
        {[[12, 'K+', 'Happy readers'], [BOOKS.length, '', 'Handpicked titles'], [98, '%', 'On-time delivery'], [4, '.8★', 'Average rating']].map(([n, x, l], i) => <Col key={l} xs={6} md={3}><Reveal variant="zoom" delay={i * 100}><b><CountUp to={n} suffix={x} /></b><span>{l}</span></Reveal></Col>)}
      </Row></Container></section>
      <section className="py-section alt"><Container><Row className="justify-content-center"><Col lg={8}>
        <Reveal><h2 className="text-center mb-4">Frequently asked questions</h2>
          <Accordion flush className="faq">{FAQ.map(([q, a], i) => <Accordion.Item key={q} eventKey={String(i)}><Accordion.Header>{q}</Accordion.Header><Accordion.Body>{a}</Accordion.Body></Accordion.Item>)}</Accordion></Reveal>
      </Col></Row></Container></section>
      <section className="py-section"><Container><Reveal variant="zoom"><div className="news">
        <h2>Get one great read, every Friday</h2><p className="opacity-75">Join the list and receive a welcome code.</p>
        {done ? <p className="fw-bold fs-5"><i className="bi bi-check-circle-fill me-2" />You’re in! Use code WELCOME5 at checkout.</p> : (
          <form onSubmit={(e) => { e.preventDefault(); email && setDone(true) }} className="news-form"><input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" aria-label="Email" /><button className="btn btn-dark fw-bold">Subscribe</button></form>)}
      </div></Reveal></Container></section>
    </>
  )
}
