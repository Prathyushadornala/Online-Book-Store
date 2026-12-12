import { useEffect, useState } from 'react'
// Opening animation: a book opens, then the screen lifts away
export default function Preloader() {
  const [gone, setGone] = useState(false), [lift, setLift] = useState(false)
  useEffect(() => { const a = setTimeout(() => setLift(true), 1500), b = setTimeout(() => setGone(true), 2200); return () => { clearTimeout(a); clearTimeout(b) } }, [])
  if (gone) return null
  return (
    <div className={`preloader ${lift ? 'lift' : ''}`} aria-hidden="true">
      <div className="pl-book"><span className="pl-cover" /><span className="pl-page p1" /><span className="pl-page p2" /><span className="pl-page p3" /></div>
      <div className="pl-word">Book<em>bloom</em></div><div className="pl-bar"><i /></div>
    </div>
  )
}
