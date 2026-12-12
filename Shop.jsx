import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { Container, Row, Col, Breadcrumb, Offcanvas } from 'react-bootstrap'
import { BOOKS, GENRES, GENRE_ICONS, AUTHORS, FORMATS, inr, priceOf } from '../data/books.js'
import BookCard from '../components/BookCard.jsx'
import { useDebounce } from '../hooks.js'

const STEP = 9
export default function Shop() {
  const [sp, setSp] = useSearchParams()
  const q = sp.get('q') || '', genre = sp.get('genre') || 'All', author = sp.get('author') || '', maxP = +(sp.get('max') || 700)
  const [minRating, setMinRating] = useState(0), [sort, setSort] = useState('popular'), [view, setView] = useState('grid'), [inStock, setInStock] = useState(false)
  const [format, setFormat] = useState('Any'), [authorQ, setAuthorQ] = useState(''), [shown, setShown] = useState(STEP), [loading, setLoading] = useState(true), [fOpen, setFOpen] = useState(false)
  const set = (k, v) => { const n = new URLSearchParams(sp); v ? n.set(k, v) : n.delete(k); setSp(n, { replace: true }) }
  const key = useDebounce(JSON.stringify([q, genre, author, maxP, minRating, sort, inStock, format]), 120)
  useEffect(() => { setLoading(true); setShown(STEP); const t = setTimeout(() => setLoading(false), 400); return () => clearTimeout(t) }, [key])

  const list = useMemo(() => {
    const s = q.toLowerCase()
    const r = BOOKS.filter((b) => (genre === 'All' || b.genre === genre) && (!author || b.author === author) && priceOf(b) <= maxP && b.rating >= minRating && (!inStock || b.stock > 0) && (format === 'Any' || b.formats.includes(format)) && (b.title + b.author + b.genre).toLowerCase().includes(s))
    const by = { popular: (a, b) => b.rating - a.rating, low: (a, b) => priceOf(a) - priceOf(b), high: (a, b) => priceOf(b) - priceOf(a), new: (a, b) => b.year - a.year, az: (a, b) => a.title.localeCompare(b.title), sold: (a, b) => b.sold - a.sold }
    return r.sort(by[sort])
  }, [q, genre, author, maxP, minRating, sort, inStock, format])

  // infinite scroll: load more when the sentinel scrolls into view
  const sentinel = useRef(null)
  useEffect(() => {
    if (!sentinel.current) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShown((n) => n + STEP), { rootMargin: '200px' })
    io.observe(sentinel.current); return () => io.disconnect()
  }, [loading, list.length])

  const dirty = q || genre !== 'All' || author || maxP < 700 || minRating || inStock || format !== 'Any'
  const clear = () => { setSp({}); setMinRating(0); setInStock(false); setFormat('Any') }
  const authors = AUTHORS.filter((a) => a.name.toLowerCase().includes(authorQ.toLowerCase())).slice(0, 6)
  const Filters = (
    <>
      <h6 className="d-none d-lg-block"><i className="bi bi-funnel me-2" />Filters</h6>
      <label className="form-label fw-semibold">Category</label>
      <div className="d-grid gap-1 mb-3">{['All', ...GENRES].map((g) => <button key={g} className={`cat-link ${g === genre ? 'on' : ''}`} onClick={() => set('genre', g === 'All' ? '' : g)}><i className={`bi ${g === 'All' ? 'bi-collection' : GENRE_ICONS[g]}`} />{g}</button>)}</div>
      <label className="form-label fw-semibold">Author</label>
      <input className="form-control form-control-sm mb-2" placeholder="Search authors" value={authorQ} onChange={(e) => setAuthorQ(e.target.value)} aria-label="Search authors" />
      <div className="d-flex flex-wrap gap-1 mb-3">{authors.map((a) => <button key={a.name} className={`chip-sm ${author === a.name ? 'on' : ''}`} onClick={() => set('author', author === a.name ? '' : a.name)}>{a.name}</button>)}</div>
      <label className="form-label fw-semibold">Format</label>
      <div className="d-flex gap-2 mb-3 flex-wrap">{['Any', ...FORMATS].map((f) => <button key={f} className={`chip-sm ${format === f ? 'on' : ''}`} onClick={() => setFormat(f)}>{f}</button>)}</div>
      <label className="form-label fw-semibold">Max price: {inr(maxP)}</label><input type="range" className="form-range mb-3" min="200" max="700" step="10" value={maxP} onChange={(e) => set('max', +e.target.value >= 700 ? '' : e.target.value)} />
      <label className="form-label fw-semibold">Customer rating</label>
      <div className="d-grid gap-1 mb-3">{[[0, 'Any rating'], [4, '4★ & above'], [4.5, '4.5★ & above']].map(([v, l]) => <label key={v} className="form-check"><input type="radio" className="form-check-input" name="rt" checked={minRating === v} onChange={() => setMinRating(v)} /> <span className="form-check-label">{l}</span></label>)}</div>
      <label className="form-check form-switch mb-3"><input type="checkbox" className="form-check-input" checked={inStock} onChange={(e) => setInStock(e.target.checked)} /> <span className="form-check-label">In stock only</span></label>
      {dirty ? <button className="btn btn-ghost w-100" onClick={clear}><i className="bi bi-x-circle me-1" />Clear all</button> : null}
    </>
  )
  const vis = list.slice(0, shown)
  return (
    <Container className="py-4">
      <Breadcrumb><Breadcrumb.Item linkAs="span"><Link to="/">Home</Link></Breadcrumb.Item><Breadcrumb.Item active>Shop</Breadcrumb.Item></Breadcrumb>
      <div className="shop-banner"><i className="bi bi-book deco d1" /><i className="bi bi-feather deco d2" /><h1 className="page-title">{q ? `Results for “${q}”` : author || (genre === 'All' ? 'All books' : genre)}</h1><p>Hand-picked titles, real covers, delivered fast.</p></div>
      <Row className="g-4">
        <Col lg={3} className="d-none d-lg-block"><aside className="filter-card">{Filters}</aside></Col>
        <Col lg={9}>
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
            <div className="d-flex align-items-center gap-2"><button className="btn btn-ghost btn-sm d-lg-none" onClick={() => setFOpen(true)}><i className="bi bi-funnel me-1" />Filters{dirty ? ' •' : ''}</button><span className="text-body-secondary">{loading ? 'Searching the shelves…' : `${list.length} book${list.length === 1 ? '' : 's'} found`}</span></div>
            <div className="d-flex align-items-center gap-2">
              <div className="view-toggle"><button className={view === 'grid' ? 'on' : ''} onClick={() => setView('grid')} aria-label="Grid view"><i className="bi bi-grid-3x3-gap" /></button><button className={view === 'list' ? 'on' : ''} onClick={() => setView('list')} aria-label="List view"><i className="bi bi-list-ul" /></button></div>
              <select id="sort" aria-label="Sort by" className="form-select form-select-sm w-auto" value={sort} onChange={(e) => setSort(e.target.value)}><option value="popular">Top rated</option><option value="sold">Best selling</option><option value="new">Newest</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="az">Title A–Z</option></select></div>
          </div>
          {dirty && <div className="mb-3 d-flex gap-2 flex-wrap">{q && <span className="active-tag">“{q}” <button onClick={() => set('q', '')} aria-label="Remove search"><i className="bi bi-x" /></button></span>}{genre !== 'All' && <span className="active-tag">{genre} <button onClick={() => set('genre', '')} aria-label="Remove category"><i className="bi bi-x" /></button></span>}{author && <span className="active-tag">{author} <button onClick={() => set('author', '')} aria-label="Remove author"><i className="bi bi-x" /></button></span>}{maxP < 700 && <span className="active-tag">Under {inr(maxP)} <button onClick={() => set('max', '')} aria-label="Remove price"><i className="bi bi-x" /></button></span>}</div>}
          {loading ? <Row className="g-4">{Array.from({ length: 6 }, (_, i) => <Col key={i} xs={6} md={4}><div className="skeleton" /></Col>)}</Row>
            : vis.length ? <><Row className="g-4">{vis.map((b, i) => <Col key={b.id} xs={view === 'list' ? 12 : 6} md={view === 'list' ? 12 : 4}><BookCard book={b} index={i % STEP} view={view} /></Col>)}</Row>
              {shown < list.length ? <div ref={sentinel} className="text-center py-4"><button className="btn btn-ghost" onClick={() => setShown((n) => n + STEP)}>Load more books</button></div> : <p className="text-center text-body-secondary mt-4">You’ve reached the end of the shelf 📚</p>}</>
            : <div className="empty"><i className="bi bi-search empty-ico" /><p>No books match those filters. Try widening your search.</p><button className="btn btn-brand" onClick={clear}>Clear filters</button></div>}
        </Col>
      </Row>
      <Offcanvas show={fOpen} onHide={() => setFOpen(false)} placement="start" className="side-drawer"><Offcanvas.Header closeButton><Offcanvas.Title>Filters</Offcanvas.Title></Offcanvas.Header><div className="p-3 overflow-auto">{Filters}<button className="btn btn-brand w-100 mt-3" onClick={() => setFOpen(false)}>Show {list.length} books</button></div></Offcanvas>
    </Container>
  )
}
