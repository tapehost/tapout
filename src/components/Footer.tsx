import { navLinks } from '../data/content'
import { Logo } from './Logo'

const CURRENT_YEAR = 2026

const socialLabels = ['GitHub', 'LinkedIn', 'Mastodon'] as const

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer__grid">
        <div className="footer__brand">
          <a href="#top" className="brand" aria-label="Tapout, back to top">
            <Logo />
          </a>
          <p className="footer__tagline">
            Ship polished digital releases with clarity and restraint.
          </p>
        </div>
        <nav className="footer__nav-block" aria-label="Footer">
          <p className="footer__label" id="footer-nav-label">
            On this page
          </p>
          <ul className="footer__nav" aria-labelledby="footer-nav-label">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="footer__connect">
          <p className="footer__label" id="footer-connect-label">
            Connect
          </p>
          <a
            className="footer__email"
            href="mailto:hello@tapout.example?subject=Tapout%20inquiry"
          >
            hello@tapout.example
          </a>
          <p className="footer__social-note" aria-labelledby="footer-connect-label">
            <span className="sr-only">Social profiles not linked on this demo: </span>
            {socialLabels.join(' · ')}
          </p>
        </div>
      </div>
      <p className="footer__copy">
        <small>© {CURRENT_YEAR} Tapout. Demo static site.</small>
      </p>
    </footer>
  )
}