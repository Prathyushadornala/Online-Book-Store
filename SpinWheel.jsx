import { useState } from 'react'
import { Modal } from 'react-bootstrap'
import { useStore } from '../context/StoreContext.jsx'
import { useLocalStorage } from '../hooks.js'
import Confetti from './Confetti.jsx'

const SEG = [{ t: '10% OFF', code: 'BOOKS10' }, { t: 'Try again' }, { t: '15% OFF', code: 'SPIN15' }, { t: 'Free ship', code: 'FREESHIP' }, { t: '5% OFF', code: 'WELCOME5' }, { t: '20% OFF', code: 'READMORE20' }]
const COLORS = ['var(--d2)', 'var(--gold)', 'var(--pink)', 'var(--brand)', 'var(--d3)', '#f8b4c8']

// Gamified coupon wheel (Meesho/Myntra style). One spin per day.
export default function SpinWheel() {
  const s = useStore()
  const [rot, setRot] = useState(0), [busy, setBusy] = useState(false), [res, setRes] = useState(null)
  const [last, setLast] = useLocalStorage('ink2-spin', '')
  const today = new Date().toDateString(), used = last === today
  const spin = () => {
    if (busy || used) return
    const i = Math.floor(Math.random() * SEG.length)
    setBusy(true); setRes(null); setRot(360 * 6 - (i * 60 + 30))
    setTimeout(() => {
      setBusy(false); setLast(today); setRes(SEG[i])
      if (SEG[i].code) { s.unlockCoupon(SEG[i].code); s.toast(`You won ${SEG[i].t}! Applied to your cart.`, 'bi-gift-fill') }
    }, 4600)
  }
  const grad = `conic-gradient(${COLORS.map((c, i) => `${c} ${i * 60}deg ${(i + 1) * 60}deg`).join(',')})`
  return (
    <Modal show={s.ui.spin} onHide={() => s.open('spin', false)} centered contentClassName="spin-modal">
      <Modal.Header closeButton><Modal.Title><i className="bi bi-gift me-2" />Spin &amp; Win</Modal.Title></Modal.Header>
      <Modal.Body className="text-center">
        {res?.code && <Confetti />}
        <p className="text-body-secondary">Spin once a day for a surprise coupon.</p>
        <div className="wheel-wrap"><i className="wheel-pin bi bi-caret-down-fill" />
          <div className="wheel" style={{ background: grad, transform: `rotate(${rot}deg)` }}>
            {SEG.map((x, i) => <span key={i} className="wheel-label" style={{ transform: `rotate(${i * 60 + 30}deg) translateY(-96px)` }}>{x.t}</span>)}
          </div><div className="wheel-hub">GO</div></div>
        {res ? <p className="fw-bold fs-5 mt-3">{res.code ? <>🎉 You won <span className="text-brand">{res.t}</span>! Code <b>{res.code}</b> is applied.</> : 'So close! Try again tomorrow.'}</p>
          : <button className="btn btn-brand btn-lg mt-3" onClick={spin} disabled={busy || used}>{used ? 'Come back tomorrow' : busy ? 'Spinning…' : 'Spin the wheel'}</button>}
        {used && !res && <p className="small text-body-secondary mt-2">You’ve already spun today.</p>}
      </Modal.Body>
    </Modal>
  )
}
