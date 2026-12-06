'use client'

import { useState, type ReactNode } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Design', href: '/design' },
  { label: 'PR & culture', href: '/pr-culture' },
  { label: 'Contact', href: '/contact' },
]

function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <a className="wordmark brand-icon-link" href="/" aria-label="Humbar home" onClick={() => setOpen(false)}>
        <img className="brand-icon-image" src="/images/humbar-mark.png" alt="Humbar anchor, orbit and lighthouse symbols" />
      </a>
      <span className="header-note">Independent creative studio<br />Mumbai · Everywhere</span>
      <nav id="site-navigation" className={`desktop-nav${open ? ' is-open' : ''}`} aria-label="Main navigation" aria-hidden={!open}>
        {navItems.map((item) => (
          <a key={item.href} href={item.href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>{item.label}</a>
        ))}
        <a className="nav-contact" href="/contact" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>Let&apos;s talk <ArrowUpRight aria-hidden="true" /></a>
      </nav>
      <button className="menu-toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-top"><span>Have a good one in mind?</span><a href="/contact">Let&apos;s make<br /><em>it matter.</em><ArrowUpRight aria-hidden="true" /></a></div>
      <div className="footer-bottom"><a className="footer-brand-icon" href="/" aria-label="Humbar home"><img src="/images/humbar-mark.png" alt="Humbar anchor, orbit and lighthouse symbols" /></a><span>Independent by nature. Together by design.</span><a href="/contact">hello@humbar.com <ArrowUpRight aria-hidden="true" /></a><span>© Humbar Studio 2025</span></div>
    </footer>
  )
}

export function SiteShell({ children }: { children: ReactNode }) {
  return <main><Header />{children}<Footer /></main>
}
