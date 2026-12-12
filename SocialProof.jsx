import { useEffect, useState } from 'react'
import { BOOKS } from '../data/books.js'
import { CoverImg } from './BookCover.jsx'
const WHO = ['Priya from Pune', 'Rahul from Bengaluru', 'Ayesha from Mumbai', 'Karthik from Chennai', 'Sneha from Hyderabad', 'Arjun from Delhi']
// "Someone just bought…" notifications (demo data)
export default function SocialProof() {
  const [n, setN] = useState(null), [off, setOff] = useState(false)
  useEffect(() => {
    if (off) return
    const show = () => { const b = BOOKS[Math.floor(Math.random() * BOOKS.length)]; setN({ b, who: WHO[Math.floor(Math.random() * WHO.length)], k: Date.now() }); setTimeout(() => setN(null), 5000) }
    const first = setTimeout(show, 12000), id = setInterval(show, 30000)
    return () => { clearTimeout(first); clearInterval(id) }
  }, [off])
  if (!n) return null
  return (
    <div key={n.k} className="proof"><div className="mini"><CoverImg book={n.b} /></div>
      <div><small className="text-body-secondary">{n.who} bought</small><b className="d-block lh-sm">{n.b.title}</b><small className="text-success"><i className="bi bi-patch-check-fill" /> verified purchase</small></div>
      <button onClick={() => { setN(null); setOff(true) }} aria-label="Hide notifications"><i className="bi bi-x" /></button></div>
  )
}
