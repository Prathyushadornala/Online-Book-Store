import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { respond } from '../ai/engine.js'
import { useStore } from '../context/StoreContext.jsx'
import { BOOKS, inr, priceOf } from '../data/books.js'
import { CoverImg } from './BookCover.jsx'

const HELLO = { from: 'bot', text: 'Hi! I’m Bloom AI ✨ Tell me what you feel like reading, your budget or a book you loved, and I’ll find the perfect match.', chips: ['Fantasy under ₹400', 'Short reads', 'Track my order', 'Show offers'] }

export default function AIAssistant() {
  const s = useStore(), nav = useNavigate()
  const [msgs, setMsgs] = useState([HELLO]), [text, setText] = useState(''), [typing, setTyping] = useState(false), [listening, setListening] = useState(false)
  const end = useRef(null)
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs, typing, s.ui.ai])
  const ctx = () => ({ user: s.user, orders: s.orders, cart: s.lines, total: s.total, pin: s.pin, wallet: s.wallet, tier: s.tier })

  const send = (q) => {
    const t = (q ?? text).trim(); if (!t || typing) return
    setText(''); setMsgs((m) => [...m, { from: 'user', text: t }]); setTyping(true)
    setTimeout(() => {
      const r = respond(t, ctx())
      if (r.add) { const b = BOOKS.find((x) => x.id === r.add); if (b) s.addToCart(b, null) }
      setTyping(false); setMsgs((m) => [...m, { from: 'bot', ...r }])
    }, 700 + Math.random() * 500)
  }
  const act = (a) => { if (a.go) { s.open('ai', false); nav(a.go) } else if (a.ui) { if (a.ui !== 'cart' && a.ui !== 'pin') s.open('ai', false); s.open(a.ui) } }
  const voice = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) return s.toast('Voice input is not supported in this browser', 'bi-mic-mute-fill')
    const r = new SR(); r.lang = 'en-IN'; r.onstart = () => setListening(true); r.onend = () => setListening(false)
    r.onresult = (e) => send(e.results[0][0].transcript); r.start()
  }
  return (
    <>
      <button className={`fab ai-fab ${s.ui.ai ? 'hide' : ''}`} onClick={() => s.open('ai')} aria-label="Open AI assistant"><i className="bi bi-stars" /><span>Ask AI</span></button>
      <div className={`ai-panel ${s.ui.ai ? 'open' : ''}`} role="dialog" aria-label="Bloom AI assistant" aria-hidden={!s.ui.ai}>
        <div className="ai-head"><span className="ai-avatar"><i className="bi bi-stars" /></span><div className="flex-grow-1"><b>Bloom AI</b><small className="d-block"><i className="live-dot" /> Online · book expert</small></div>
          <button onClick={() => setMsgs([HELLO])} aria-label="Clear chat" title="Clear"><i className="bi bi-arrow-counterclockwise" /></button><button onClick={() => s.open('ai', false)} aria-label="Close"><i className="bi bi-x-lg" /></button></div>
        <div className="ai-body">
          {msgs.map((m, i) => (
            <div key={i} className={`msg ${m.from}`}>
              <div className="bubble">{m.text.split('\n').map((l, k) => <span key={k}>{l}<br /></span>)}</div>
              {m.books?.map((id) => { const b = BOOKS.find((x) => x.id === id); return b && (
                <div key={id} className="ai-book"><div className="mini lg" onClick={() => { s.open('ai', false); nav(`/book/${b.id}`) }}><CoverImg book={b} /></div>
                  <div className="flex-grow-1"><b className="d-block lh-sm">{b.title}</b><small className="text-body-secondary">{b.author} · {b.rating}★</small><div className="fw-semibold">{inr(priceOf(b))}</div>
                    <div className="d-flex gap-2 mt-1"><button className="btn btn-brand btn-sm" disabled={!b.stock} onClick={(e) => s.addToCart(b, e.currentTarget)}>Add</button><button className="btn btn-ghost btn-sm" onClick={() => { s.open('ai', false); nav(`/book/${b.id}`) }}>View</button></div></div></div>) })}
              {m.actions && <div className="ai-chips">{m.actions.map((a) => <button key={a.label} className="chip-act" onClick={() => act(a)}>{a.label}</button>)}</div>}
              {m.chips && i === msgs.length - 1 && <div className="ai-chips">{m.chips.map((c) => <button key={c} onClick={() => send(c)}>{c}</button>)}</div>}
            </div>))}
          {typing && <div className="msg bot"><div className="bubble typing"><i /><i /><i /></div></div>}
          <div ref={end} />
        </div>
        <form className="ai-input" onSubmit={(e) => { e.preventDefault(); send() }}>
          <button type="button" className={listening ? 'mic on' : 'mic'} onClick={voice} aria-label="Speak"><i className="bi bi-mic-fill" /></button>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask for a book, coupon, order…" aria-label="Message" />
          <button className="send" aria-label="Send"><i className="bi bi-send-fill" /></button>
        </form>
      </div>
    </>
  )
}
