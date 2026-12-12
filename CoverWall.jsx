import { Link } from 'react-router-dom'
import { BOOKS } from '../data/books.js'
import { CoverImg } from './BookCover.jsx'
import Reveal from './Reveal.jsx'
// Two endless rows of real covers scrolling in opposite directions
export default function CoverWall() {
  const rows = [BOOKS.filter((_, i) => i % 2 === 0).slice(0, 30), BOOKS.filter((_, i) => i % 2 === 1).slice(0, 30)]
  return (
    <section className="wall">
      <Reveal><div className="text-center mb-4 container"><span className="scribble">a wall of stories</span><h2>{BOOKS.length} books to fall for</h2></div></Reveal>
      {rows.map((r, k) => (
        <div key={k} className={`wall-row ${k ? 'rev' : ''}`}><div className="wall-track">{[...r, ...r].map((b, i) => <Link key={i} to={`/book/${b.id}`} className="wall-item" aria-label={b.title}><CoverImg book={b} /></Link>)}</div></div>))}
    </section>
  )
}
