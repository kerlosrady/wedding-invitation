import { showLanguageSwitcher, navigateToArabic } from '../utils/routing'
import './LanguageSwitcher.css'

export function LanguageSwitcher() {
  if (!showLanguageSwitcher()) return null

  return (
    <div className="lang-switcher" role="group" aria-label="Language">
      <span className="lang-switcher__btn lang-switcher__btn--active" aria-current="true">
        EN
      </span>
      <span className="lang-switcher__divider" aria-hidden="true" />
      <button
        type="button"
        className="lang-switcher__btn"
        onClick={navigateToArabic}
      >
        عربي
      </button>
    </div>
  )
}
