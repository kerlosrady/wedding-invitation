import { weddingConfig } from '../config/wedding'
import { useLanguage } from '../context/LanguageContext'
import { usePhotoSrc } from '../hooks/usePhotoSrc'
import './PhotoGallery.css'

interface Photo {
  src: string
  alt: string
}

interface PhotoGalleryProps {
  photos: readonly Photo[]
}

export function PhotoGallery({ photos }: PhotoGalleryProps) {
  const { t } = useLanguage()

  return (
    <section className="gallery section-reveal">
      <h2 className="gallery__title">{t.galleryTitle}</h2>
      <div className="gallery__grid">
        {photos.map((photo, index) => (
          <GalleryCard key={photo.src} photo={photo} index={index} />
        ))}
      </div>
    </section>
  )
}

function GalleryCard({ photo, index }: { photo: Photo; index: number }) {
  const fallback = weddingConfig.photoFallbacks[index] ?? photo.src
  const { src, onError } = usePhotoSrc(photo.src, fallback)

  return (
    <figure
      className={`gallery__card gallery__card--${index + 1}`}
      style={{ animationDelay: `${index * 0.15}s` }}
    >
      <div className="gallery__card-inner">
        <img
          src={src}
          alt={photo.alt}
          className="gallery__image"
          loading="lazy"
          onError={onError}
        />
        <div className="gallery__card-glow" aria-hidden="true" />
      </div>
    </figure>
  )
}
