import { useNavigate } from 'react-router-dom'
import { Offcanvas } from 'react-bootstrap'
import { CoverImg } from './BookCover.jsx'
import { useStore } from '../context/StoreContext.jsx'
import { BOOKS, inr, priceOf } from '../data/books.js'

// Favourites live in a side drawer (like the cart), not on a separate page
export default function FavDrawer() {
  const s = useStore(), nav = useNavigate()
  const books = BOOKS.filter((b) => s.wish.includes(b.id))
  return (
    <Offcanvas show={s.ui.fav} onHide={() => s.open('fav', false)} placement="end" className="side-drawer">
      <Offcanvas.Header closeButton><Offcanvas.Title><i className="bi bi-heart-fill text-danger me-2" />Favourites <small className="text-body-secondary">({books.length})</small></Offcanvas.Title></Offcanvas.Header>
      {books.length === 0 ? (
        <div className="empty m-auto"><i className="bi bi-heart empty-ico" /><p>Tap the heart on any book to save it here for later.</p><button className="btn btn-brand" onClick={() => { s.open('fav', false); nav('/shop') }}>Find books</button></div>
      ) : (<>
        <ul className="lines">
          {books.map((b) => (
            <li key={b.id}>
              <div className="mini lg" role="button" onClick={() => { s.open('fav', false); nav(`/book/${b.id}`) }}><CoverImg book={b} /></div>
              <div className="flex-grow-1"><b className="d-block lh-sm">{b.title}</b><small className="text-body-secondary">{b.author}</small><div className="fw-semibold mt-1">{inr(priceOf(b))}</div>
                <button className="btn btn-brand btn-sm mt-2" disabled={!b.stock} onClick={(e) => s.addToCart(b, e.currentTarget)}><i className="bi bi-bag-plus me-1" />{b.stock ? 'Add to cart' : 'Sold out'}</button></div>
              <button className="link-btn align-self-start" onClick={() => s.toggleWish(b)} aria-label="Remove"><i className="bi bi-x-lg" /></button>
            </li>))}
        </ul>
        <div className="drawer-foot"><button className="btn btn-brand w-100 btn-lg" onClick={s.moveAllToCart}><i className="bi bi-bag-plus me-2" />Add all to cart</button></div></>)}
    </Offcanvas>
  )
}
