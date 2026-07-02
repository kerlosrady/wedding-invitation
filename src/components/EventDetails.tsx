import { useLanguage } from '../context/LanguageContext'
import './EventDetails.css'

interface EventDetailsProps {
  mapsUrl: string
}

export function EventDetails({ mapsUrl }: EventDetailsProps) {
  const { t } = useLanguage()

  return (
    <section className="details section-reveal">
      <h2 className="details__title">{t.detailsTitle}</h2>

      <div className="details__card">
        <div className="details__row">
          <span className="details__icon" aria-hidden="true">&#10047;</span>
          <div>
            <p className="details__label">{t.dateLabel}</p>
            <p className="details__value">{t.date}</p>
          </div>
        </div>

        <div className="details__divider" aria-hidden="true" />

        <div className="details__row">
          <span className="details__icon" aria-hidden="true">&#9201;</span>
          <div>
            <p className="details__label">{t.timeLabel}</p>
            <p className="details__value">{t.time}</p>
          </div>
        </div>

        <div className="details__divider" aria-hidden="true" />

        <div className="details__row">
          <span className="details__icon" aria-hidden="true">&#9962;</span>
          <div>
            <p className="details__label">{t.locationLabel}</p>
            <p className="details__value">{t.location}</p>
            <p className="details__address">{t.address}</p>
          </div>
        </div>
      </div>

      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="details__map-btn"
      >
        <span className="details__map-btn-icon" aria-hidden="true">&#9873;</span>
        {t.openLocation}
      </a>
    </section>
  )
}
