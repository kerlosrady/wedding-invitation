import { useState, useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'
import './Countdown.css'

interface CountdownProps {
  targetDate: string
}

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function getTimeLeft(target: string): TimeLeft {
  const diff = Math.max(0, new Date(target).getTime() - Date.now())
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function pad(n: number) {
  return String(n).padStart(2, '0')
}

export function Countdown({ targetDate }: CountdownProps) {
  const { t } = useLanguage()
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft(targetDate))

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft(targetDate))
    }, 1000)
    return () => clearInterval(interval)
  }, [targetDate])

  const units = [
    { value: timeLeft.days, label: t.countdownUnits.days },
    { value: timeLeft.hours, label: t.countdownUnits.hours },
    { value: timeLeft.minutes, label: t.countdownUnits.minutes },
    { value: timeLeft.seconds, label: t.countdownUnits.seconds },
  ]

  return (
    <section className="countdown section-reveal">
      <h2 className="countdown__title">{t.countdownTitle}</h2>
      <div className="countdown__grid">
        {units.map(({ value, label }) => (
          <div key={label} className="countdown__unit">
            <span className="countdown__number">{pad(value)}</span>
            <span className="countdown__label">{label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
