import showcaseGrid from '../assets/showcase-grid.svg'

const panels = [
  { label: 'Typography scale', detail: 'Readable hierarchy at every breakpoint' },
  { label: 'Motion system', detail: 'Subtle entrance and hover, respects reduced motion' },
  { label: 'Surface rhythm', detail: 'Consistent padding and grid alignment' },
  { label: 'Accent discipline', detail: 'Color reserved for action and emphasis' },
]

export function Showcase() {
  return (
    <section id="showcase" className="showcase section" aria-labelledby="showcase-heading">
      <div className="showcase__layout">
        <div className="showcase__copy reveal">
          <p className="eyebrow">Showcase</p>
          <h2 id="showcase-heading">A system you can feel</h2>
          <p>
            Cohesion comes from repetition with purpose. Tapout’s layout language uses a restrained
            palette, sharp type, and deliberate negative space so content stays legible under
            pressure.
          </p>
          <ul className="showcase__list">
            {panels.map((panel) => (
              <li key={panel.label}>
                <strong>{panel.label}</strong>
                <span>{panel.detail}</span>
              </li>
            ))}
          </ul>
        </div>
        <figure className="showcase__figure reveal reveal--delay">
          <img
            src={showcaseGrid}
            alt=""
            width={600}
            height={400}
            loading="lazy"
            decoding="async"
          />
          <figcaption className="sr-only">Abstract layout grid illustration</figcaption>
        </figure>
      </div>
    </section>
  )
}