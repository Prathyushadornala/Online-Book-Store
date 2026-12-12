import { useState } from 'react'
import { Modal } from 'react-bootstrap'
import { useStore } from '../context/StoreContext.jsx'
export default function PinModal() {
  const s = useStore(), [v, setV] = useState(s.pin), [err, setErr] = useState('')
  const save = (e) => { e.preventDefault(); if (!/^\d{6}$/.test(v)) return setErr('Enter a valid 6-digit PIN code'); s.setPin(v); s.open('pin', false); s.toast(`Delivering to ${v}`, 'bi-geo-alt-fill') }
  return (
    <Modal show={s.ui.pin} onHide={() => s.open('pin', false)} centered size="sm">
      <Modal.Header closeButton><Modal.Title><i className="bi bi-geo-alt me-2" />Delivery location</Modal.Title></Modal.Header>
      <form onSubmit={save}><Modal.Body>
        <p className="text-body-secondary small">Enter your PIN code to see delivery dates on every book.</p>
        <input className={`form-control ${err ? 'is-invalid' : ''}`} value={v} inputMode="numeric" onChange={(e) => { setV(e.target.value.replace(/\D/g, '').slice(0, 6)); setErr('') }} placeholder="e.g. 500001" aria-label="PIN code" />
        <div className="invalid-feedback">{err}</div>
      </Modal.Body><Modal.Footer><button className="btn btn-brand w-100">Update</button></Modal.Footer></form>
    </Modal>
  )
}
