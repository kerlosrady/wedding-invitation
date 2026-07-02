import './FloralDivider.css'

export function FloralDivider() {
  return (
    <div className="floral-divider section-reveal" aria-hidden="true">
      <span className="floral-divider__line" />
      <svg className="floral-divider__icon" viewBox="0 0 48 48" fill="none">
        <path
          d="M24 4 C24 4 16 14 16 22 C16 26 19 28 24 24 C29 28 32 26 32 22 C32 14 24 4 24 4Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="currentColor"
          fillOpacity="0.08"
        />
        <path
          d="M24 44 C24 44 10 34 10 24 C10 18 14 16 24 22 C34 16 38 18 38 24 C38 34 24 44 24 44Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="currentColor"
          fillOpacity="0.06"
        />
      </svg>
      <span className="floral-divider__line" />
    </div>
  )
}
