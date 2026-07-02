import { weddingConfig } from './config/wedding'
import { useLanguage } from './context/LanguageContext'
import { AnimatedBackground } from './components/AnimatedBackground'
import { LanguageSwitcher } from './components/LanguageSwitcher'
import { Hero } from './components/Hero'
import { BibleQuote } from './components/BibleQuote'
import { Invitation } from './components/Invitation'
import { Countdown } from './components/Countdown'
import { PhotoGallery } from './components/PhotoGallery'
import { EventDetails } from './components/EventDetails'
import { Closing } from './components/Closing'
import { FloralDivider } from './components/FloralDivider'

export default function App() {
  const { t } = useLanguage()

  const photos = weddingConfig.photos.map((photo, i) => ({
    ...photo,
    alt: t.photoAlts[i],
  }))

  return (
    <div className="app">
      <AnimatedBackground />
      <LanguageSwitcher />
      <main>
        <Hero
          groomName={weddingConfig.groomName}
          brideName={weddingConfig.brideName}
          photos={photos}
        />
        <BibleQuote />
        <FloralDivider />
        <Invitation text={t.invitationLine} />
        <Countdown targetDate={weddingConfig.countdownTarget} />
        <PhotoGallery photos={photos} />
        <EventDetails mapsUrl={weddingConfig.mapsUrl} />
        <Closing
          groomName={weddingConfig.groomName}
          brideName={weddingConfig.brideName}
          text={t.closingLine}
        />
      </main>
    </div>
  )
}
