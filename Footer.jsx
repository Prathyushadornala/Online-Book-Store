import { Link } from 'react-router-dom'
import { Container, Row, Col } from 'react-bootstrap'
import { useStore } from '../context/StoreContext.jsx'
export default function Footer() {
  const s = useStore()
  return (
    <footer className="site-footer">
      <Container>
        <Row className="trust g-3 mb-5">{[['bi-truck', 'Free shipping', 'Over ₹999'], ['bi-patch-check', '100% genuine', 'Original books'], ['bi-arrow-repeat', '7-day returns', 'No questions'], ['bi-shield-lock', 'Secure checkout', 'Demo payments']].map(([i, t, d]) => <Col xs={6} md={3} key={t}><div className="d-flex gap-3 align-items-center"><i className={`bi ${i}`} /><div><b className="d-block">{t}</b><small>{d}</small></div></div></Col>)}</Row>
        <Row className="g-4">
          <Col lg={4}><div className="logo mb-2"><span className="logo-mark">B</span>ook<em>bloom</em></div>
            <p className="text-body-secondary">An independent bookstore for slow evenings and fast page-turners. Real books, honest prices.</p>
            <div className="socials"><a href="#!" aria-label="Instagram"><i className="bi bi-instagram" /></a><a href="#!" aria-label="Twitter"><i className="bi bi-twitter-x" /></a><a href="#!" aria-label="Facebook"><i className="bi bi-facebook" /></a><a href="#!" aria-label="YouTube"><i className="bi bi-youtube" /></a></div></Col>
          <Col xs={6} lg={2}><h6>Shop</h6><Link to="/shop">All books</Link><Link to="/shop?genre=Fantasy">Fantasy</Link><Link to="/shop?genre=Sci-Fi">Sci-Fi</Link><Link to="/shop?genre=Self-Help">Self-Help</Link><Link to="/shop?genre=Young%20Adult">Young Adult</Link></Col>
          <Col xs={6} lg={2}><h6>Help</h6><Link to="/track">Track order</Link><span role="button" onClick={() => s.open('spin')}>Spin &amp; Win</span><span>7-day returns</span></Col>
          <Col lg={4}><h6>We accept</h6><div className="pay"><i className="bi bi-credit-card-2-front" /><i className="bi bi-phone" /><i className="bi bi-bank" /><i className="bi bi-cash-coin" /></div>
            <h6 className="mt-4">Get the app</h6><div className="d-flex gap-2"><span className="store-btn"><i className="bi bi-apple" /> App Store</span><span className="store-btn"><i className="bi bi-google-play" /> Google Play</span></div></Col>
        </Row>
        <p className="copy">© {new Date().getFullYear()} Bookbloom Demo project: no real orders are placed. Covers courtesy of Open Library.</p>
      </Container>
    </footer>
  )
}
