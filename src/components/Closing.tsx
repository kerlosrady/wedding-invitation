import { useLanguage } from '../context/LanguageContext'
import './Closing.css'

interface ClosingProps {
  groomName: string
  brideName: string
  text: string
}

export function Closing({ groomName, brideName, text }: ClosingProps) {
  const { t } = useLanguage()

  return (
    <section className="closing section-reveal">
      <div className="closing__ornament" aria-hidden="true">
        <svg viewBox="0 0 120 40" className="closing__floral" fill="none">
          <path
            d="M10 20 Q30 5 50 20 Q70 35 90 20 Q100 12 110 20"
            stroke="currentColor"
            strokeWidth="0.8"
          />
          <circle cx="50" cy="20" r="3" fill="currentColor" opacity="0.6" />
          <circle cx="30" cy="14" r="2" fill="currentColor" opacity="0.4" />
          <circle cx="70" cy="26" r="2" fill="currentColor" opacity="0.4" />
        </svg>
      </div>

      <p className="closing__message">{text}</p>

      <p className="closing__signature">
        {t.withLove}
        <br />
        <span className="closing__names">
          {groomName} &amp; {brideName}
        </span>
      </p>

      <footer className="closing__footer">
        <span className="closing__heart" aria-hidden="true">&#9825;</span>
      </footer>
    </section>
  )
}
