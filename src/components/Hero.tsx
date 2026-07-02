import { useState, useEffect, useCallback } from 'react'
import { usePhotoSrc } from '../hooks/usePhotoSrc'
import { useLanguage } from '../context/LanguageContext'
import { weddingConfig } from '../config/wedding'
import './Hero.css'

interface Photo {
  src: string
  alt: string
}

interface HeroProps {
  groomName: string
  brideName: string
  photos: readonly Photo[]
}

export function Hero({ groomName, brideName, photos }: HeroProps) {
  const { t } = useLanguage()
  const [activeIndex, setActiveIndex] = useState(0)
  const [loaded, setLoaded] = useState(false)

  const advance = useCallback(() => {
    setActiveIndex((i) => (i + 1) % photos.length)
  }, [photos.length])

  useEffect(() => {
    const timer = setInterval(advance, 5000)
    return () => clearInterval(timer)
  }, [advance])

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <section className={`hero ${loaded ? 'hero--visible' : ''}`}>
      <div className="hero__glow" aria-hidden="true" />

      <div className="hero__photo-frame">
        <div className="hero__photo-ring" aria-hidden="true" />
        {photos.map((photo, index) => (
          <HeroSlide key={photo.src} photo={photo} index={index} isActive={index === activeIndex} />
        ))}
        <div className="hero__dots" role="tablist" aria-label={t.carouselLabel}>
          {photos.map((_, index) => (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={t.photoLabel(index + 1)}
              className={`hero__dot ${index === activeIndex ? 'hero__dot--active' : ''}`}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>

      <p className="hero__prelude">{t.heroPrelude}</p>

      <h1 className="hero__names">
        <span className="hero__name">{groomName}</span>
        <span className="hero__ampersand" aria-hidden="true">&</span>
        <span className="hero__name">{brideName}</span>
      </h1>

      <div className="hero__ornament" aria-hidden="true">
        <span className="hero__line" />
        <span className="hero__diamond">&#9830;</span>
        <span className="hero__line" />
      </div>
    </section>
  )
}

function HeroSlide({
  photo,
  index,
  isActive,
}: {
  photo: Photo
  index: number
  isActive: boolean
}) {
  const fallback = weddingConfig.photoFallbacks[index] ?? photo.src
  const { src, onError } = usePhotoSrc(photo.src, fallback)

  return (
    <div className={`hero__slide ${isActive ? 'hero__slide--active' : ''}`}>
      <img
        src={src}
        alt={photo.alt}
        className="hero__photo"
        loading={index === 0 ? 'eager' : 'lazy'}
        onError={onError}
      />
      <div className="hero__photo-overlay" aria-hidden="true" />
    </div>
  )
}
