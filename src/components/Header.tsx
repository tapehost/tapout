import { useEffect, useId, useRef, useState } from 'react'
import { navLinks } from '../data/content'
import { Logo } from './Logo'

export function Header() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    const focusTimer = window.setTimeout(() => {
      panelRef.current?.querySelector<HTMLElement>('a, button')?.focus()
    }, 0)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.clearTimeout(focusTimer)
    }
  }, [open])

  const closeMenu = () => {
    setOpen(false)
    toggleRef.current?.focus()
  }

  const handleNavClick = () => closeMenu()

  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#top" className="brand" aria-label="Tapout, back to top">
          <Logo />
        </a>
        <nav className="nav-desktop" aria-label="Primary">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#contact" className="btn btn--small btn--primary header-cta">
          Start a conversation
        </a>
        <button
          ref={toggleRef}
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span className={`nav-toggle__bar ${open ? 'is-open' : ''}`} aria-hidden />
        </button>
      </div>
      <div
        ref={panelRef}
        id={menuId}
        className={`nav-mobile ${open ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!open}
        inert={open ? undefined : true}
      >
        <nav aria-label="Mobile primary">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={handleNavClick} tabIndex={open ? 0 : -1}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#contact"
          className="btn btn--primary"
          onClick={handleNavClick}
          tabIndex={open ? 0 : -1}
        >
          Start a conversation
        </a>
      </div>
      <button
        type="button"
        className={`nav-backdrop ${open ? 'is-visible' : ''}`}
        aria-hidden={!open}
        aria-label="Close menu"
        tabIndex={-1}
        onClick={closeMenu}
      />
    </header>
  )
}