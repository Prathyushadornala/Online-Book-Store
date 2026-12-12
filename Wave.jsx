export default function Wave({ flip = false, className = '' }) {
  return (
    <svg className={`wave ${flip ? 'flip' : ''} ${className}`} viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 38C200 88 420 -6 720 38S1230 84 1440 30V80H0Z" fill="currentColor" />
    </svg>
  )
}
