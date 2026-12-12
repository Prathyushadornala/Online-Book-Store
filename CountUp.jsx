import { useEffect, useRef, useState } from 'react'
export default function CountUp({ to, suffix = '', duration = 1600 }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const s = performance.now()
      const tick = (t) => { const p = Math.min(1, (t - s) / duration); setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(tick) }
      requestAnimationFrame(tick)
    })
    io.observe(ref.current); return () => io.disconnect()
  }, [])
  return <span ref={ref}>{n.toLocaleString('en-IN')}{suffix}</span>
}
