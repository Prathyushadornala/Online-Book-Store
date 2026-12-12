import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Navbar, Nav, Container, NavDropdown, Dropdown } from 'react-bootstrap'
import { useStore } from '../context/StoreContext.jsx'
import { GENRES, GENRE_ICONS, AUTHORS, BOOKS } from '../data/books.js'
import SearchBox from './SearchBox.jsx'
import { CoverImg } from './BookCover.jsx'
import { openAuthModal } from './AccountModals.jsx'

const PALETTES = [
  { id: 'sunset', name: 'Sunset', a: '#43103a', b: '#ffb703' },
  { id: 'midnight', name: 'Midnight', a: '#161a4a', b: '#ffd166' },
  { id: 'ocean', name: 'Ocean', a: '#05445e', b: '#ff7e5f' },
  { id: 'forest', name: 'Forest', a: '#0e3b34', b: '#f4b942' }
]
const MSGS = [
  'Free shipping on orders over ₹999',
  'Use code BOOKS10 for 10% off',
  'Flash sale: up to 20% off, ends tonight',
  'Spin & Win a coupon every day'
]

function TopBar({ s }) {
  const [i, setI] = useState(0)
  const [hide, setHide] = useState(false)

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % MSGS.length), 3500)
    return () => clearInterval(t)
  }, [])

  if (hide) return null

  return (
    <div className="announce">
      <Container className="d-flex align-items-center justify-content-between gap-3">
        <button className="announce-link" onClick={() => s.open('pin')}>
          <i className="bi bi-geo-alt me-1" />
          Deliver to <b>{s.pin}</b>
        </button>
        <span key={i} className="announce-msg">
          <i className="bi bi-megaphone me-2" />
          {MSGS[i]}
        </span>
        <span className="d-none d-lg-flex gap-3 align-items-center">
          <Link className="announce-link" to="/track">
            <i className="bi bi-truck me-1" />
            Track order
          </Link>
          <button
            className="announce-x"
            onClick={() => setHide(true)}
            aria-label="Dismiss"
          >
            <i className="bi bi-x-lg" />
          </button>
        </span>
      </Container>
    </div>
  )
}

export default function AppNavbar() {
  const s = useStore()
  const [open, setOpen] = useState(false)
  const [stuck, setStuck] = useState(false)

  useEffect(() => {
    const f = () => setStuck(window.scrollY > 10)
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])

  const close = () => setOpen(false)
  const feat = BOOKS[28]

  return (
    <>
      <TopBar s={s} />
      <Navbar
        expand="lg"
        sticky="top"
        expanded={open}
        onToggle={setOpen}
        className={`app-nav ${stuck ? 'stuck' : ''}`}
      >
        <Container>
          <Navbar.Brand as={Link} to="/" className="logo me-lg-4">
            <span className="logo-mark">B</span>ook<em>bloom</em>
          </Navbar.Brand>
          <div className="nav-actions order-lg-3 ms-auto d-flex align-items-center gap-1">
            <Dropdown align="end">
              <Dropdown.Toggle
                as="button"
                className="icon-btn no-caret"
                aria-label="Change look"
                title="Change look"
              >
                <i className="bi bi-palette" />
              </Dropdown.Toggle>
              <Dropdown.Menu className="palette-menu">
                <div className="px-3 pt-1 pb-1 small text-body-secondary">Choose a look</div>
                {PALETTES.map((p) => (
                  <Dropdown.Item key={p.id} onClick={() => s.setPalette(p.id)}>
                    <span
                      className="swatch"
                      style={{ background: `linear-gradient(135deg,${p.a} 50%,${p.b} 50%)` }}
                    />
                    {p.name}
                    {s.palette === p.id && <i className="bi bi-check2 ms-auto" />}
                  </Dropdown.Item>
                ))}
                <Dropdown.Divider />
                <Dropdown.Item onClick={() => s.setFx(!s.fx)}>
                  <i className="bi bi-cursor me-0" />
                  Mouse effects
                  <span className={`ms-auto badge ${s.fx ? 'text-bg-success' : 'text-bg-secondary'}`}>
                    {s.fx ? 'On' : 'Off'}
                  </span>
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>

            <button
              className="icon-btn"
              onClick={() => s.setTheme(s.theme === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle dark mode"
              title="Toggle theme"
            >
              <i
                key={s.theme}
                className={`bi spin-in ${s.theme === 'dark' ? 'bi-moon-stars-fill' : 'bi-sun-fill'}`}
              />
            </button>

            <button
              className="icon-btn"
              onClick={() => s.open('fav')}
              aria-label="Open favourites"
              title="Favourites"
            >
              <i className="bi bi-heart" />
              {s.wish.length > 0 && (
                <b key={s.wish.length} className="badge-dot pop">
                  {s.wish.length}
                </b>
              )}
            </button>

            <button
              id="cart-btn"
              className="icon-btn"
              onClick={() => s.open('cart')}
              aria-label="Open cart"
              title="Cart"
            >
              <i className="bi bi-bag" />
              {s.count > 0 && (
                <b key={s.count} className="badge-dot pop">
                  {s.count}
                </b>
              )}
            </button>

            <Dropdown align="end">
              <Dropdown.Toggle
                as="button"
                className="icon-btn no-caret"
                aria-label="Account"
                title="Account"
              >
                {s.user ? (
                  <span className="avatar">{s.user.name[0].toUpperCase()}</span>
                ) : (
                  <i className="bi bi-person" />
                )}
              </Dropdown.Toggle>
              <Dropdown.Menu className="account-menu">
                {s.user && (
                  <div className="px-3 py-2">
                    <b>{s.user.name}</b>
                    <small className="d-block text-body-secondary">{s.user.email}</small>
                  </div>
                )}
                <div className="club-pill">
                  <i className="bi bi-coin" />
                  <div>
                    <b>{s.wallet} points</b>
                    <small className="d-block">{s.tier} member</small>
                  </div>
                </div>
                <Dropdown.Divider />
                {!s.user && (
                  <Dropdown.Item
                    onClick={() => {
                      s.open?.('auth')
                      openAuthModal('user')
                    }}
                  >
                    <i className="bi bi-box-arrow-in-right me-2" />
                    Sign in / Register
                  </Dropdown.Item>
                )}
                {s.user?.role === 'admin' && (
                  <Dropdown.Item as={Link} to="/admin">
                    <i className="bi bi-speedometer2 me-2" />
                    Admin Dashboard
                  </Dropdown.Item>
                )}
                <Dropdown.Item onClick={() => s.open('orders')}>
                  <i className="bi bi-box-seam me-2" />
                  My orders
                  {s.orders.length > 0 && (
                    <span className="ms-2 badge text-bg-secondary">{s.orders.length}</span>
                  )}
                </Dropdown.Item>
                <Dropdown.Item as={Link} to="/track">
                  <i className="bi bi-truck me-2" />
                  Track order
                </Dropdown.Item>
                <Dropdown.Item onClick={() => s.open('spin')}>
                  <i className="bi bi-gift me-2" />
                  Spin &amp; Win
                </Dropdown.Item>
                {s.user && (
                  <>
                    <Dropdown.Divider />
                    <Dropdown.Item onClick={s.signOut}>
                      <i className="bi bi-box-arrow-right me-2" />
                      Sign out
                    </Dropdown.Item>
                  </>
                )}
              </Dropdown.Menu>
            </Dropdown>
          </div>

          <Navbar.Toggle aria-controls="main-nav" className="order-lg-4 ms-2" />
          <Navbar.Collapse id="main-nav" className="order-lg-2">
            <Nav
              className="me-lg-3"
              onClick={(e) => e.target.closest('a:not(.dropdown-toggle)') && close()}
            >
              <Nav.Link as={NavLink} to="/" end>
                Home
              </Nav.Link>
              <Nav.Link as={NavLink} to="/shop">
                Shop
              </Nav.Link>
              <NavDropdown
                title={
                  <>
                    <i className="bi bi-grid-3x3-gap me-1" />
                    Categories
                  </>
                }
                id="cat-dd"
                className="mega"
              >
                <div className="mega-grid">
                  <div>
                    <h6>Genres</h6>
                    <div className="mega-cols">
                      {GENRES.map((g) => (
                        <NavDropdown.Item
                          key={g}
                          as={Link}
                          to={`/shop?genre=${encodeURIComponent(g)}`}
                        >
                          <i className={`bi ${GENRE_ICONS[g]}`} />
                          {g}
                        </NavDropdown.Item>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h6>Top authors</h6>
                    {AUTHORS.slice(0, 6).map((a) => (
                      <NavDropdown.Item
                        key={a.name}
                        as={Link}
                        to={`/shop?author=${encodeURIComponent(a.name)}`}
                      >
                        <i className="bi bi-person-circle" />
                        {a.name}
                      </NavDropdown.Item>
                    ))}
                  </div>
                  <Link to={`/book/${feat.id}`} className="mega-feat">
                    <div className="mini lg">
                      <CoverImg book={feat} />
                    </div>
                    <div>
                      <small>Featured</small>
                      <b className="d-block lh-sm">{feat.title}</b>
                      <small>{feat.rating} ★</small>
                    </div>
                  </Link>
                </div>
                <NavDropdown.Item as={Link} to="/shop" className="all">
                  Browse all {BOOKS.length} books <i className="bi bi-arrow-right" />
                </NavDropdown.Item>
              </NavDropdown>
              <Nav.Link as={Link} to="/shop?max=300">
                <span className="hot">Deals</span>
              </Nav.Link>
            </Nav>
            <SearchBox onDone={close} />
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  )
}