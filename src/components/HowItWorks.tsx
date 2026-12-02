import { steps } from '../data/content'

export function HowItWorks() {
  return (
    <section id="how-it-works" className="steps section" aria-labelledby="steps-heading">
      <div className="section-header reveal">
        <p className="eyebrow">How it works</p>
        <h2 id="steps-heading">A few gates to go-live</h2>
      </div>
      <ol className="steps__list">
        {steps.map((item, index) => (
          <li key={item.step} className={`step-card reveal reveal--delay-${index % 4}`}>
            <span className="step-card__num" aria-hidden="true">
              {item.step}
            </span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}