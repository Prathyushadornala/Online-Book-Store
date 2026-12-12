import { Modal } from 'react-bootstrap'
import { useStore } from '../context/StoreContext.jsx'
import { BOOKS, inr, priceOf } from '../data/books.js'
import { CoverImg } from './BookCover.jsx'

export default function CompareBar() {
  const s = useStore()
  const books = s.compare.map((id) => BOOKS.find((b) => b.id === id)).filter(Boolean)
  const rows = [['Price', (b) => inr(priceOf(b))], ['Rating', (b) => `${b.rating} ★`], ['Pages', (b) => b.pages], ['Published', (b) => b.year], ['Genre', (b) => b.genre], ['Publisher', (b) => b.publisher], ['Stock', (b) => (b.stock ? (b.stock < 6 ? `Only ${b.stock} left` : 'In stock') : 'Sold out')]]
  const best = (fn, hi) => { const v = books.map(fn); return hi ? Math.max(...v) : Math.min(...v) }
  return (
    <>
      {books.length > 0 && (
        <div className="compare-bar"><div className="d-flex gap-2 align-items-center">{books.map((b) => <div key={b.id} className="mini"><CoverImg book={b} /><button onClick={() => s.toggleCompare(b.id)} aria-label="Remove"><i className="bi bi-x" /></button></div>)}</div>
          <span className="small text-body-secondary d-none d-sm-inline">{books.length}/3 selected</span>
          <button className="btn btn-brand btn-sm" disabled={books.length < 2} onClick={() => s.open('compare')}>Compare {books.length < 2 ? '(pick 2+)' : ''}</button>
          <button className="link-btn" onClick={() => s.setCompare([])}>Clear</button></div>)}
      <Modal show={s.ui.compare} onHide={() => s.open('compare', false)} centered size="lg" scrollable>
        <Modal.Header closeButton><Modal.Title>Compare books</Modal.Title></Modal.Header>
        <Modal.Body><div className="table-responsive"><table className="table cmp align-middle"><thead><tr><th />{books.map((b) => <th key={b.id} className="text-center"><div className="mini lg mx-auto mb-2"><CoverImg book={b} /></div><small>{b.title}</small></th>)}</tr></thead>
          <tbody>{rows.map(([l, f]) => <tr key={l}><th>{l}</th>{books.map((b) => {
            const win = (l === 'Price' && priceOf(b) === best(priceOf, false)) || (l === 'Rating' && b.rating === best((x) => x.rating, true)) || (l === 'Pages' && false)
            return <td key={b.id} className={`text-center ${win && books.length > 1 ? 'win' : ''}`}>{f(b)}{win && books.length > 1 && <i className="bi bi-trophy-fill ms-1" />}</td>
          })}</tr>)}
            <tr><th /> {books.map((b) => <td key={b.id} className="text-center"><button className="btn btn-brand btn-sm" disabled={!b.stock} onClick={(e) => s.addToCart(b, e.currentTarget)}>Add to cart</button></td>)}</tr></tbody></table></div></Modal.Body>
      </Modal>
    </>
  )
}
