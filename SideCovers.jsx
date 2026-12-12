import { BOOKS } from '../data/books.js'
import { CoverImg } from './BookCover.jsx'
// Real book covers floating in the empty side margins of wide screens
export default function SideCovers({ ids }) {
  return (
    <div className="side-covers" aria-hidden="true">
      {ids.map((id, i) => { const b = BOOKS.find((x) => x.id === id); return b && <div key={id} className={`sc ${i % 2 ? 'r' : 'l'} s${i}`}><CoverImg book={b} /></div> })}
    </div>
  )
}
