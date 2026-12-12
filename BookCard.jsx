import { memo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Modal } from 'react-bootstrap'
import BookCover from './BookCover.jsx'
import { useStore } from '../context/StoreContext.jsx'
import { inr, priceOf, mrpOf, offPct } from '../data/books.js'
import { reviewCount } from '../data/reviews.js'

function QuickView({ book, onHide }) {
  const navigate = useNavigate()
  const { addToCart, toggleWish, wish } = useStore()
  const [qty, setQty] = useState(1)

  const liked = wish.includes(book.id)
  const discount = offPct(book)
  const maxQty = Math.max(1, book.stock || 1)

  const handleAddToCart = (e) => {
    for (let i = 0; i < qty; i += 1) {
      addToCart(book, i === 0 ? e.currentTarget : null)
    }
  }

  const handleBuyNow = (e) => {
    for (let i = 0; i < qty; i += 1) {
      addToCart(book, i === 0 ? e.currentTarget : null)
    }
    onHide()
    navigate('/checkout')
  }

  return (
    <Modal show onHide={onHide} centered size="lg" contentClassName="qv bw-qv">
      <div className="bw-qv-close-wrap">
        <button type="button" className="bw-qv-close" onClick={onHide} aria-label="Close quick view">
          <i className="bi bi-x-lg" />
        </button>
      </div>
      <Modal.Body className="bw-qv-body">
        <div className="bw-qv-left">
          <div className="bw-qv-cover">
            <BookCover book={book} />
          </div>
          <Link to={`/book/${book.id}`} className="bw-qv-details-btn" onClick={onHide}>
            See full details <i className="bi bi-arrow-right" />
          </Link>
          <span className="bw-qv-subnote">Reviews &amp; full specifications</span>
        </div>

        <div className="bw-qv-right">
          <div className="bw-qv-head-row">
            <div>
              <h3 className="bw-qv-title">
                {book.title} <span>({book.genre})</span>
              </h3>
              <div className="bw-qv-rating">
                <i className="bi bi-star-fill" /> {book.rating}
              </div>
            </div>
            <button
              type="button"
              className={`bw-qv-wish ${liked ? 'liked' : ''}`}
              onClick={() => toggleWish(book)}
              aria-label="Toggle wishlist"
              title={liked ? 'Wishlisted' : 'Wishlist'}
            >
              <i className={`bi ${liked ? 'bi-heart-fill' : 'bi-heart'}`} />
            </button>
          </div>

          <div className="bw-qv-meta">
            <div><span>Author:</span> <strong>{book.author}</strong></div>
            <div><span>Category:</span> <strong>{book.genre}</strong></div>
            <div><span>Availability:</span> <strong>{book.stock > 0 ? `In Stock (${book.stock} available)` : 'Out of Stock'}</strong></div>
            <div><span>Delivery:</span> <strong>3–5 business days</strong></div>
          </div>

          <div className="bw-qv-price-row">
            <strong className="bw-qv-price">{inr(priceOf(book))}</strong>
            <s className="bw-qv-mrp">{inr(mrpOf(book))}</s>
            {discount > 0 && <span className="bw-qv-off">{discount}% off</span>}
          </div>

          <div className="bw-qv-cta-row">
            <div className="bw-qv-qty">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                -
              </button>
              <span>{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(maxQty, q + 1))}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              type="button"
              className="bw-qv-cart-btn"
              disabled={!book.stock}
              onClick={handleAddToCart}
            >
              Add To Cart
            </button>

            <button
              type="button"
              className="bw-qv-buy-btn"
              disabled={!book.stock}
              onClick={handleBuyNow}
            >
              Buy Now
            </button>
          </div>

          <div className="bw-qv-about">
            <div className="bw-qv-about-label">ABOUT THIS BOOK</div>
            <p>{book.desc}</p>
          </div>
        </div>
      </Modal.Body>
    </Modal>
  )
}

function BookCard({ book, index = 0, view = 'grid' }) {
  const navigate = useNavigate()
  const { addToCart, toggleWish, wish } = useStore()
  const [qv, setQv] = useState(false)

  const liked = wish.includes(book.id)
  const discount = offPct(book)
  const tag = book.stock === 0 ? 'Sold out' : book.stock < 6 ? `${book.stock} left` : book.badge || ''

  const handleBuyNow = (e) => {
    addToCart(book, e.currentTarget)
    navigate('/checkout')
  }

  return (
    <article
      className={`book-card myntra-clean ${view === 'list' ? 'is-list' : ''} ${book.stock === 0 ? 'soldout' : ''}`}
      style={{ animationDelay: `${Math.min(index, 8) * 50}ms` }}
    >
      <div className="bc-media">
        <Link to={`/book/${book.id}`} aria-label={`View ${book.title}`}>
          <BookCover book={book} />
        </Link>

        {tag && (
          <span className={`tag ${book.stock === 0 ? 'out' : book.stock < 6 ? 'low' : ''}`}>
            {tag}
          </span>
        )}

        <button
          type="button"
          className={`heart ${liked ? 'liked' : ''}`}
          onClick={() => toggleWish(book)}
          aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
          title={liked ? 'Wishlisted' : 'Wishlist'}
        >
          <i className={`bi ${liked ? 'bi-heart-fill' : 'bi-heart'}`} />
        </button>

        <div className="bc-rating-pill">
          <span>{book.rating}</span>
          <i className="bi bi-star-fill" />
          <span className="bc-rating-sep">|</span>
          <span>{reviewCount(book)}</span>
        </div>

        <button
          type="button"
          className="bc-quick-btn"
          onClick={() => setQv(true)}
          aria-label="Quick view"
        >
          Quick View
        </button>
      </div>

      <div className="bc-body">
        <div className="bc-brand">{book.author}</div>
        <Link to={`/book/${book.id}`}>
          <h3>{book.title}</h3>
        </Link>

        {view === 'list' && (
          <p className="small text-body-secondary d-none d-md-block bc-desc">{book.desc}</p>
        )}

        <div className="bc-price-line mt-auto">
          <strong className="price">{inr(priceOf(book))}</strong>
          <s className="bc-mrp">{inr(mrpOf(book))}</s>
          {discount > 0 && <span className="off-txt">({discount}% OFF)</span>}
        </div>

        <div className="bc-actions-row">
          <button
            type="button"
            className="btn btn-brand btn-sm bc-add-btn"
            disabled={!book.stock}
            onClick={(e) => addToCart(book, e.currentTarget)}
          >
            <i className="bi bi-bag-plus" />
            <span>{book.stock ? 'Add to Bag' : 'Sold out'}</span>
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm bc-buy-btn"
            disabled={!book.stock}
            onClick={handleBuyNow}
          >
            Buy Now
          </button>
        </div>
      </div>

      {qv && <QuickView book={book} onHide={() => setQv(false)} />}
    </article>
  )
}

export default memo(BookCard)