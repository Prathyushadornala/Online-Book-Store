import { useEffect, useRef } from 'react'
export default function Confetti() {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext('2d')
    const resize = () => { cv.width = innerWidth; cv.height = innerHeight }; resize()
    const cols = ['#ffb703', '#fb5607', '#8338ec', '#3a86ff', '#06d6a0', '#ff006e']
    const ps = Array.from({ length: 160 }, () => ({ x: innerWidth / 2, y: innerHeight * 0.4, vx: (Math.random() - 0.5) * 16, vy: -Math.random() * 16 - 4, s: Math.random() * 8 + 4, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, c: cols[(Math.random() * cols.length) | 0] }))
    let raf, t = 0
    const loop = () => {
      ctx.clearRect(0, 0, cv.width, cv.height); t++
      ps.forEach((p) => { p.vy += 0.35; p.x += p.vx; p.y += p.vy; p.r += p.vr; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore() })
      if (t < 220) raf = requestAnimationFrame(loop)
    }
    loop(); return () => cancelAnimationFrame(raf)
  }, [])
  return <canvas ref={ref} className="confetti" />
}
