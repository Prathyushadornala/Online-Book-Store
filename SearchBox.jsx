import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BOOKS, inr, priceOf } from '../data/books.js'
import { CoverImg } from './BookCover.jsx'

const readRecent = () => { try { return JSON.parse(localStorage.getItem('ink-recent')) || [] } catch { return [] } }

// Live search with suggestions, keyboard navigation and recent searches
export default function SearchBox({ onDone }) {
  const nav = useNavigate(), ref = useRef(null)
  const [q, setQ] = useState(''), [open, setOpen] = useState(false), [idx, setIdx] = useState(-1), [recent, setRecent] = useState(readRecent)
  const res = useMemo(() => q.trim() ? BOOKS.filter((b) => (b.title + b.author + b.genre).toLowerCase().includes(q.trim().toLowerCase())).slice(0, 5) : [], [q])
  useEffect(() => {
    const k = (e) => { if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) { e.preventDefault(); ref.current?.focus() } }
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [])
  const go = (text) => {
    const t = text.trim(); if (!t) return
    const r = [t, ...recent.filter((x) => x !== t)].slice(0, 5); setRecent(r); localStorage.setItem('ink-recent', JSON.stringify(r))
    setOpen(false); setQ(''); nav(`/shop?q=${encodeURIComponent(t)}`); onDone?.()
  }
  const voice = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) return
    const r = new SR(); r.lang = 'en-IN'; r.onresult = (e) => go(e.results[0][0].transcript); r.start()
  }
  const key = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setIdx((i) => Math.min(i + 1, res.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setIdx((i) => Math.max(i - 1, -1)) }
    else if (e.key === 'Escape') { setOpen(false); ref.current.blur() }
    else if (e.key === 'Enter') { e.preventDefault(); if (idx >= 0 && res[idx]) { nav(`/book/${res[idx].id}`); setOpen(false); setQ(''); onDone?.() } else go(q) }
  }
  return (
    <div className="search-box position-relative flex-grow-1">
      <i className="bi bi-search" />
      <input ref={ref} value={q} onChange={(e) => { setQ(e.target.value); setIdx(-1); setOpen(true) }} onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)} onKeyDown={key} placeholder="Search books, authors, genres" aria-label="Search books" autoComplete="off" />
      <button type="button" className="mic-btn" onClick={voice} aria-label="Voice search" title="Voice search"><i className="bi bi-mic" /></button>
      {open && (
        <div className="suggest" onMouseDown={(e) => e.preventDefault()}>
          {q.trim() ? (res.length ? res.map((b, i) => (
            <Link key={b.id} to={`/book/${b.id}`} className={`sg-item ${i === idx ? 'active' : ''}`} onClick={() => { setOpen(false); setQ(''); onDone?.() }}>
              <span className="mini"><CoverImg book={b} /></span>
              <span className="flex-grow-1"><b>{b.title}</b><small className="d-block text-body-secondary">{b.author}</small></span><span className="fw-semibold">{inr(priceOf(b))}</span>
            </Link>)) : <p className="p-3 m-0 text-body-secondary">No matches. Try a different title or author.</p>)
          : recent.length ? <div className="p-3"><small className="text-body-secondary d-block mb-2">Recent searches</small>{recent.map((r) => <button key={r} className="chip-sm" onClick={() => go(r)}><i className="bi bi-clock-history" /> {r}</button>)}</div>
          : <p className="p-3 m-0 text-body-secondary">Start typing to see suggestions.</p>}
        </div>
      )}
    </div>
  )
}
