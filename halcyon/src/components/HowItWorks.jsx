import { useReveal } from '../hooks/useReveal'

const steps = [
  { tag: 'Track', title: 'Runs in the background', text: 'One install starts it. Halcyon watches idle time and app switches, not keystrokes — no invasive monitoring.' },
  { tag: 'See', title: 'The shape of your week', text: 'The contour map shows where focus pooled and where it drained, at a glance, without digging through logs.' },
  { tag: 'Build', title: 'From what\'s actually true', text: 'No invented streaks or badges. Just a clear, honest record of your own week that you can act on.' },
]

export default function HowItWorks() {
  const [headRef, headVisible] = useReveal()
  const [stepsRef, stepsVisible] = useReveal()

  return (
    <section>
      <div className="wrap">
        <div ref={headRef} className={`section-head reveal ${headVisible ? 'in' : ''}`}>
          <h2 className="display">How it works</h2>
          <p>Three quiet parts. No streak-shaming, no fake gamification.</p>
        </div>

        <div ref={stepsRef} className={`steps reveal ${stepsVisible ? 'in' : ''}`}>
          {steps.map((s) => (
            <div className="step" key={s.tag}>
              <div className="tag">{s.tag}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}