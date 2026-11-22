export function Contact() {
  return (
    <section id="contact" className="contact section section--end" aria-labelledby="contact-heading">
      <div className="contact__card reveal">
        <p className="eyebrow">Contact</p>
        <h2 id="contact-heading">Ready when you are</h2>
        <p>
          Tapout is a demonstration site. For questions about this project or Savvie deployment
          testing, send a note—we will respond when we can.
        </p>
        <a
          href="mailto:hello@tapout.example?subject=Tapout%20inquiry"
          className="btn btn--primary"
        >
          Email hello@tapout.example
        </a>
        <p className="contact__note">
          <small>Demo mailbox only—opens your email client.</small>
        </p>
      </div>
    </section>
  )
}