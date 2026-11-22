import { features } from '../data/content'
import { FeatureIcon } from './FeatureIcon'

export function Features() {
  return (
    <section id="features" className="features section" aria-labelledby="features-heading">
      <div className="section-header reveal">
        <p className="eyebrow">Capabilities</p>
        <h2 id="features-heading">Built for the last mile</h2>
        <p className="section-intro">
          The hard part of a release is not the first draft—it is everything between “almost” and
          live.
        </p>
      </div>
      <ul className="feature-grid">
        {features.map((feature, index) => (
          <li
            key={feature.title}
            className={`feature-card reveal ${index % 2 === 1 ? 'reveal--delay' : ''}`}
          >
            <div className="feature-card__icon">
              <FeatureIcon name={feature.icon} />
            </div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}