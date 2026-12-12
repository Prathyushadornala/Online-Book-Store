import { Link } from 'react-router-dom'
import { BOOKS, GENRES, GENRE_ICONS } from '../data/books.js'

const COLORS = ['#e63946', '#f4b942', '#2a9d8f', '#3a86ff', '#8338ec', '#ff6b4a', '#06a77d', '#c9184a', '#4361ee', '#f77f00']
const HEIGHTS = [250, 290, 262, 305, 272, 295, 256, 282, 268, 298]

// Genres as real book spines on a wooden shelf. Hover to pull one out.
export default function Shelf() {
  return (
    <div className="shelf">
      {GENRES.map((g, i) => {
        const n = BOOKS.filter((b) => b.genre === g).length
        return (
          <Link key={g} to={`/shop?genre=${encodeURIComponent(g)}`} className="spine" data-count={`${n} book${n > 1 ? 's' : ''}`}
            style={{ '--h': `${HEIGHTS[i]}px`, '--sc': COLORS[i], '--i': i }} aria-label={`${g}, ${n} books`}>
            <i className={`bi ${GENRE_ICONS[g]}`} /><span className="spine-title">{g}</span><b className="spine-mark" /><small className="spine-count">{n} book{n > 1 ? 's' : ''}</small>
          </Link>
        )
      })}
      <div className="board" />
    </div>
  )
}
