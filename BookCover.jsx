import { useEffect, useState } from 'react'

const OL = 'https://covers.openlibrary.org'
const isbnUrl = (b) => `${OL}/b/isbn/${b.isbn}-L.jpg?default=false`
const KEY = 'ink3-cover-ids'
const ids = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} } })()
const pending = {}
// Look a cover up by title + author (used when the ISBN has no cover). Results are cached.
const lookup = (b) => {
  if (ids[b.id] !== undefined) return Promise.resolve(ids[b.id])
  return (pending[b.id] ||= fetch(`https://openlibrary.org/search.json?title=${encodeURIComponent(b.title)}&author=${encodeURIComponent(b.author.split('&')[0])}&limit=1&fields=cover_i`)
    .then((r) => r.json()).then((d) => d.docs?.[0]?.cover_i || 0).catch(() => 0)
    .then((c) => { ids[b.id] = c; try { localStorage.setItem(KEY, JSON.stringify(ids)) } catch { /* ignore */ } return c }))
}

// Real cover photo. Tries the ISBN first, then a title/author lookup, then a generated cover.
export function CoverImg({ book }) {
  const [src, setSrc] = useState(() => ids[book.id] ? `${OL}/b/id/${ids[book.id]}-L.jpg?default=false` : isbnUrl(book))
  const [stage, setStage] = useState(ids[book.id] ? 2 : 0) // 0 isbn, 1 searching, 2 lookup image, 3 failed
  useEffect(() => { const c = ids[book.id]; setSrc(c ? `${OL}/b/id/${c}-L.jpg?default=false` : isbnUrl(book)); setStage(c ? 2 : 0) }, [book.id])
  const fail = () => {
    if (stage === 0) { setStage(1); lookup(book).then((c) => { if (c) { setSrc(`${OL}/b/id/${c}-L.jpg?default=false`); setStage(2) } else setStage(3) }) }
    else setStage(3)
  }
  if (stage === 3 || stage === 1)
    return (
      <div className={`cover-fb ${stage === 1 ? 'loading' : ''}`} style={{ '--c1': book.c[0], '--c2': book.c[1] }}>
        <h4>{book.title}</h4><small>{book.author}</small>
      </div>
    )
  return <img className="cover-img" src={src} alt={`Cover of ${book.title}`} loading="lazy" onError={fail} onLoad={(e) => e.target.naturalWidth < 20 && fail()} />
}

// Cover with mouse-follow tilt and shine
export default function BookCover({ book, tilt = true, size = '' }) {
  const move = (e) => {
    if (!tilt) return
    const el = e.currentTarget, r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--ry', `${x * 22}deg`); el.style.setProperty('--rx', `${-y * 22}deg`)
    el.style.setProperty('--sx', `${(x + 0.5) * 100}%`); el.style.setProperty('--sy', `${(y + 0.5) * 100}%`)
  }
  const leave = (e) => { e.currentTarget.style.setProperty('--ry', '0deg'); e.currentTarget.style.setProperty('--rx', '0deg') }
  return (
    <div className={`cover ${size}`} onMouseMove={move} onMouseLeave={leave} style={{ '--c1': book.c[0], '--c2': book.c[1] }}>
      <div className="cover-in">
        <CoverImg book={book} />
        <span className="cover-spine" />
        <span className="cover-shine" />
      </div>
    </div>
  )
}
