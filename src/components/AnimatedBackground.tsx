import './AnimatedBackground.css'

const ORBS = [
  { size: 320, top: '-8%', left: '-15%', color: 'rgba(196, 162, 101, 0.18)', duration: 22, delay: 0 },
  { size: 280, top: '40%', left: '75%', color: 'rgba(201, 169, 160, 0.14)', duration: 26, delay: -4 },
  { size: 240, top: '70%', left: '-10%', color: 'rgba(212, 184, 122, 0.12)', duration: 20, delay: -8 },
  { size: 200, top: '15%', left: '60%', color: 'rgba(232, 213, 207, 0.2)', duration: 24, delay: -12 },
]

const PARTICLES = 28

export function AnimatedBackground() {
  return (
    <div className="animated-bg" aria-hidden="true">
      <div className="animated-bg__gradient" />

      {ORBS.map((orb, i) => (
        <div
          key={i}
          className="animated-bg__orb"
          style={{
            width: orb.size,
            height: orb.size,
            top: orb.top,
            left: orb.left,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            animationDuration: `${orb.duration}s`,
            animationDelay: `${orb.delay}s`,
          }}
        />
      ))}

      <div className="animated-bg__shimmer" />

      {Array.from({ length: PARTICLES }, (_, i) => (
        <span
          key={i}
          className={`animated-bg__particle ${i % 3 === 0 ? 'animated-bg__particle--glow' : ''}`}
          style={{
            left: `${(i * 37 + 7) % 100}%`,
            animationDelay: `${(i * 0.55) % 10}s`,
            animationDuration: `${7 + (i % 6)}s`,
            opacity: 0.12 + (i % 5) * 0.06,
            width: `${1.5 + (i % 4) * 0.5}px`,
            height: `${1.5 + (i % 4) * 0.5}px`,
          }}
        />
      ))}

      {Array.from({ length: 6 }, (_, i) => (
        <span
          key={`spark-${i}`}
          className="animated-bg__spark"
          style={{
            left: `${15 + i * 14}%`,
            top: `${20 + (i % 3) * 25}%`,
            animationDelay: `${i * 1.8}s`,
            animationDuration: `${4 + (i % 3)}s`,
          }}
        />
      ))}
    </div>
  )
}
