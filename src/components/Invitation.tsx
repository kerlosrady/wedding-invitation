import './Hero.css'

interface InvitationProps {
  text: string
}

export function Invitation({ text }: InvitationProps) {
  return (
    <section className="invitation section-reveal">
      <p className="invitation__text">{text}</p>
    </section>
  )
}
