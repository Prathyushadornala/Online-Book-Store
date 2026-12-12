import { useEffect, useState } from 'react'
// Custom hooks used across the app
export function useLocalStorage(key, init) {
  const [v, setV] = useState(() => { try { const s = localStorage.getItem(key); return s === null ? init : JSON.parse(s) } catch { return init } })
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)) } catch { /* storage full or blocked */ } }, [key, v])
  return [v, setV]
}
export function useDebounce(value, ms = 250) {
  const [d, setD] = useState(value)
  useEffect(() => { const t = setTimeout(() => setD(value), ms); return () => clearTimeout(t) }, [value, ms])
  return d
}
// ms remaining until local midnight, ticking every second
export function useCountdown() {
  const left = () => { const d = new Date(); d.setHours(24, 0, 0, 0); return d - Date.now() }
  const [t, setT] = useState(left)
  useEffect(() => { const id = setInterval(() => setT(left()), 1000); return () => clearInterval(id) }, [])
  const p = (n) => String(Math.floor(n)).padStart(2, '0')
  return { h: p(t / 3600000), m: p((t / 60000) % 60), s: p((t / 1000) % 60) }
}
export function useMediaQuery(q) {
  const [m, setM] = useState(() => matchMedia(q).matches)
  useEffect(() => { const mq = matchMedia(q), f = () => setM(mq.matches); mq.addEventListener('change', f); return () => mq.removeEventListener('change', f) }, [q])
  return m
}
