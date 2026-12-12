import { useEffect, useState } from 'react'
export default function Typewriter({ words }) {
  const [i, setI] = useState(0), [txt, setTxt] = useState(''), [del, setDel] = useState(false)
  useEffect(() => {
    const w = words[i], done = !del && txt === w, empty = del && txt === ''
    const t = setTimeout(() => {
      if (done) setDel(true)
      else if (empty) { setDel(false); setI((i + 1) % words.length) }
      else setTxt(del ? w.slice(0, txt.length - 1) : w.slice(0, txt.length + 1))
    }, done ? 1500 : empty ? 250 : del ? 40 : 85)
    return () => clearTimeout(t)
  }, [txt, del, i])
  return <span className="typed">{txt}<i className="caret" /></span>
}
