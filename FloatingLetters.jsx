import { useEffect, useRef } from 'react'
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ¶§&✦'.split('')
// Golden letters drifting upward like dust in a library
export default function FloatingLetters() {
  const ref = useRef(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const cv = ref.current, ctx = cv.getContext('2d')
    let w, h, raf, n = 0, gold = '#f4b942'
    const resize = () => { w = cv.width = cv.offsetWidth; h = cv.height = cv.offsetHeight }
    resize(); addEventListener('resize', resize)
    const ps = Array.from({ length: 38 }, () => ({ x: Math.random() * w, y: Math.random() * h, s: 14 + Math.random() * 34, v: 0.15 + Math.random() * 0.45, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.01, g: GLYPHS[(Math.random() * GLYPHS.length) | 0], a: 0.05 + Math.random() * 0.14 }))
    const loop = () => {
      if (n++ % 90 === 0) gold = getComputedStyle(document.documentElement).getPropertyValue('--gold').trim() || gold
      ctx.clearRect(0, 0, w, h)
      ps.forEach((p) => {
        p.y -= p.v; p.r += p.vr
        if (p.y < -60) { p.y = h + 40; p.x = Math.random() * w }
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = p.a; ctx.fillStyle = gold
        ctx.font = `700 ${p.s}px Fraunces, serif`; ctx.fillText(p.g, 0, 0); ctx.restore()
      })
      raf = requestAnimationFrame(loop)
    }
    loop(); return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={ref} className="letters" aria-hidden="true" />
}
