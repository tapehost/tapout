import { useId, useState } from 'react'
import { faqItems } from '../data/content'

export function FAQ() {
  const baseId = useId()
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null)

  return (
    <section id="faq" className="faq section section--band" aria-labelledby="faq-heading">
      <div className="section-header reveal">
        <p className="eyebrow">FAQ</p>
        <h2 id="faq-heading">Common questions</h2>
      </div>
      <div className="faq__list">
        {faqItems.map((item) => {
          const isOpen = openId === item.id
          const triggerId = `${baseId}-${item.id}-trigger`
          const panelId = `${baseId}-${item.id}-panel`

          return (
            <article key={item.id} className="faq-item reveal">
              <h3 className="faq-item__heading">
                <button
                  id={triggerId}
                  type="button"
                  className="faq-item__trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <span>{item.question}</span>
                  <span className="faq-item__icon" aria-hidden="true" />
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className="faq-item__panel"
                hidden={!isOpen}
              >
                <p>{item.answer}</p>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}