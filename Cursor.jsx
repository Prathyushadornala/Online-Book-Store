import { useEffect, useRef } from 'react'
import { useStore } from '../context/StoreContext.jsx'

export default function Cursor() {
  const { fx } = useStore()
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!fx || !fine || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    document.body.classList.add('has-cursor')

    const D = dot.current
    const R = ring.current
    let x = -100, y = -100, rx = -100, ry = -100, raf, shown = false

    const move = (e) => {
      x = e.clientX
      y = e.clientY
      if (!shown) {
        shown = true
        rx = x
        ry = y
        D.classList.add('on')
        R.classList.add('on')
      }

      const t = e.target
      if (!(t instanceof Element)) return

      // Hide custom cursor over form inputs
      if (t.closest('input,textarea,select')) {
        D.classList.add('off')
        R.classList.add('off')
        return
      }
      D.classList.remove('off')
      R.classList.remove('off')

      // Check for book cover / spine / clickable elements
      const label = t.closest('.bc-media a') ? 'View' : t.closest('.spine') ? 'Open' : ''
      if (R.dataset.label !== label) {
        R.dataset.label = label
        R.textContent = label
      }
      R.classList.toggle('is-action', !!label)
      D.classList.toggle('is-action', !!label)

      const isClickable = !label && !!t.closest('a,button,[role=button],label,.accordion-button,.dropdown-item')
      R.classList.toggle('is-hover', isClickable)
      D.classList.toggle('is-hover', isClickable)

      // Keep the spotlight glow on cards working
      const card = t.closest('.book-card,.feature,.testi-card')
      if (card) {
        const b = card.getBoundingClientRect()
        card.style.setProperty('--cx', `${x - b.left}px`)
        card.style.setProperty('--cy', `${y - b.top}px`)
      }
    }

    const down = () => R.classList.add('is-down')
    const up = () => R.classList.remove('is-down')
    const leave = () => {
      shown = false
      D.classList.remove('on')
      R.classList.remove('on')
    }

    const loop = () => {
      // Smooth spring lag for the outer ring
      rx += (x - rx) * 0.18
      ry += (y - ry) * 0.18
      D.style.transform = `translate3d(${x}px, ${y}px, 0)`
      R.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      raf = requestAnimationFrame(loop)
    }
    loop()

    addEventListener('mousemove', move, { passive: true })
    addEventListener('mousedown', down)
    addEventListener('mouseup', up)
    document.documentElement.addEventListener('mouseleave', leave)

    return () => {
      cancelAnimationFrame(raf)
      document.body.classList.remove('has-cursor')
      removeEventListener('mousemove', move)
      removeEventListener('mousedown', down)
      removeEventListener('mouseup', up)
      document.documentElement.removeEventListener('mouseleave', leave)
    }
  }, [fx])

  return (
    <>
      <div ref={dot} className="cur-dot" aria-hidden="true" />
      <div ref={ring} className="cur-ring" aria-hidden="true" />
    </>
  )
}