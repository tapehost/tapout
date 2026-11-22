export function About() {
  return (
    <section id="about" className="about section" aria-labelledby="about-heading">
      <div className="section-header reveal">
        <p className="eyebrow">About</p>
        <h2 id="about-heading">Precision without noise</h2>
      </div>
      <div className="about__grid">
        <p className="reveal about__text">
          Great launches share one trait: every detail was argued for. Tapout models that discipline
          for digital teams—where copy, layout, and motion either support the story or they do not
          ship.
        </p>
        <p className="reveal reveal--delay about__text">
          This site is a demonstration of that standard: fast to load, accessible by default, and
          designed to hold up on a phone at 375px or a wide desktop canvas. No filler. No borrowed
          credibility. Just a clear point of view.
        </p>
      </div>
    </section>
  )
}