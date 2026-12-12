export default function SpinBadge() {
  return (
    <div className="spin-badge" aria-hidden="true">
      <svg viewBox="0 0 120 120"><defs><path id="circ" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
        <text><textPath href="#circ" textLength="282">READ MORE • DREAM MORE • LIVE MORE • </textPath></text></svg>
      <i className="bi bi-book-half" />
    </div>
  )
}
