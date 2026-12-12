export default function Stars({ value, onChange }) {
  return (
    <span className="stars" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" disabled={!onChange} onClick={() => onChange?.(n)}
          className={n <= Math.round(value) ? 'on' : ''} aria-label={`${n} star`}>★</button>
      ))}
    </span>
  )
}
