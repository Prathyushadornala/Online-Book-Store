import { useEffect, useRef, useState } from 'react'
// Scroll-triggered entrance. variants: up | left | right | zoom
export default function Reveal({ children, variant = 'up', delay = 0, className = '' }) {
  const ref = useRef(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0, rootMargin: '0px 0px -8% 0px' })
    io.observe(ref.current); return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`reveal r-${variant} ${on ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}
