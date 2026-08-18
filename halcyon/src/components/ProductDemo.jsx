import { useReveal } from '../hooks/useReveal'

const sessions = [
  { day: 'Mon', label: 'Editor, 2h 05m', color: 'var(--accent)' },
  { day: 'Tue', label: 'Terminal + editor, 3h 40m', color: 'var(--violet)' },
  { day: 'Wed', label: 'Scattered, 40m longest', color: 'var(--accent)' },
  { day: 'Thu', label: 'Docs review, 1h 15m', color: 'var(--violet)' },
  { day: 'Fri', label: 'Editor, 2h 50m', color: 'var(--accent)' },
]

export default function ProductDemo() {
  const [headRef, headVisible] = useReveal()
  const [dashRef, dashVisible] = useReveal()

  return (
    <section id="product">
      <div className="wrap">
        <div ref={headRef} className={`section-head reveal ${headVisible ? 'in' : ''}`}>
          <h2 className="display">Every session becomes a contour</h2>
          <p>
            No manual logging. Halcyon watches active windows and idle time in the background, then renders the shape of your day — not just a number, but where the focus actually sat.
          </p>
        </div>

        <div ref={dashRef} className={`dash reveal ${dashVisible ? 'in' : ''}`}>
          <div>
            <div className="dash-stat">
              <span className="val">4h 12m</span>
              <span className="lbl">Deepest single session this week — Tuesday, 9:40am</span>
            </div>
            <div className="dash-stat">
              <span className="val">6 sessions</span>
              <span className="lbl">Logged automatically, zero manual starts</span>
            </div>
            <div className="dash-stat">
              <span className="val">2 flat days</span>
              <span className="lbl">Mostly context-switching — shown, not hidden</span>
            </div>
          </div>
          <div>
            {sessions.map((s) => (
              <div className="session-row" key={s.day}>
                <span className="session-dot" style={{ background: s.color }}></span>
                {s.day} — {s.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}