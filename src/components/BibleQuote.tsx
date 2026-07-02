import { useLanguage } from '../context/LanguageContext'
import './BibleQuote.css'

export function BibleQuote() {
  const { t } = useLanguage()

  return (
    <section className="bible-quote section-reveal" aria-label="Scripture">
      <div className="bible-quote__frame">
        <span className="bible-quote__mark bible-quote__mark--open" aria-hidden="true">
          &#8220;
        </span>
        <blockquote className="bible-quote__text">{t.bibleQuote}</blockquote>
        <cite className="bible-quote__ref">{t.bibleReference}</cite>
        <span className="bible-quote__mark bible-quote__mark--close" aria-hidden="true">
          &#8221;
        </span>
        <div className="bible-quote__glow" aria-hidden="true" />
      </div>
    </section>
  )
}
