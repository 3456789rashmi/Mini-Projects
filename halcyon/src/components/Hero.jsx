import ContourMap from './ContourMap'

export default function Hero() {
  return (
    <section className="hero">
      <div>
        <div className="eyebrow">Focus tracking, mapped</div>
        <h1 className="display">See your focus<br />like terrain.</h1>
        <p className="sub">
          Halcyon turns your work sessions into a living contour map — so you can see exactly when you go deep, and build the days that get you there.
        </p>
        <div className="cta-row">
          <a href="#" className="btn-primary">Start mapping your focus</a>
          <a href="#product" className="btn-ghost">See how it works</a>
        </div>
      </div>
      <ContourMap />
    </section>
  )
}