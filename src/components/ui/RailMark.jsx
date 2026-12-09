export function RailMark({ className = '' }) {
  return (
    <svg className={className} aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.15">
      <circle cx="12" cy="12" r="10.5" />
      <path d="M9 5.5v13m6-13v13M6.5 8h11m-11 4h11m-11 4h11" />
    </svg>
  )
}
