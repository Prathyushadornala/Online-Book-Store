import { useRef } from 'react'
import { Link } from 'react-router-dom'
import BookCard from './BookCard.jsx'
import Reveal from './Reveal.jsx'
import SideCovers from './SideCovers.jsx'

// Horizontal "shelf" of books with scroll-snap and arrow buttons (like Bookswagon / Myntra rails)
export default function Rail({ title, sub, to, books, icon, side }) {
  const ref = useRef(null)
  const go = (d) => ref.current.scrollBy({ left: d * ref.current.clientWidth * 0.8, behavior: 'smooth' })
  if (!books.length) return null
  return (
    <section className="rail container">
      {side && <SideCovers ids={side} />}
      <Reveal><div className="sec-head"><div><h2>{icon && <i className={`bi ${icon} me-2 text-brand`} />}{title}</h2>{sub && <p className="text-body-secondary mb-0 mt-2">{sub}</p>}</div>
        <div className="d-flex align-items-center gap-3">{to && <Link to={to}>View all <i className="bi bi-arrow-right" /></Link>}
          <div className="rail-btns d-none d-md-flex"><button onClick={() => go(-1)} aria-label="Scroll left"><i className="bi bi-chevron-left" /></button><button onClick={() => go(1)} aria-label="Scroll right"><i className="bi bi-chevron-right" /></button></div></div></div></Reveal>
      <div className="rail-track" ref={ref}>{books.map((b, i) => <div key={b.id} className="rail-item"><BookCard book={b} index={i} /></div>)}</div>
    </section>
  )
}
