import heroPattern from '../assets/hero-pattern.svg'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export function Hero() {
  const reduced = usePrefersReducedMotion()

  return (
    <section id="top" className="hero section section--hero" aria-labelledby="hero-heading">
      <div className="hero__content reveal">
        <p className="eyebrow">Digital release craft</p>
        <h1 id="hero-heading">
          Ship the <span className="accent-word">final cut</span>
        </h1>
        <p className="lead">
          Tapout is a mindset and a method: shape every surface with intention, run tight
          checkpoints, and deliver experiences that feel finished—not rushed.
        </p>
        <div className="hero__actions">
          <a href="#how-it-works" className="btn btn--primary">
            See how it works
          </a>
          <a href="#features" className="btn btn--ghost">
            Explore capabilities
          </a>
        </div>
      </div>
      <figure
        className={`hero__visual reveal ${reduced ? '' : 'hero__visual--animate'}`}
        aria-hidden="true"
      >
        <img src={heroPattern} alt="" width={480} height={480} loading="eager" decoding="async" />
      </figure>
    </section>
  )
}